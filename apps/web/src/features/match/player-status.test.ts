import type { MatchQuestionView, MatchView, ObstacleView, WarmupView } from '@olympia/shared';
import { describe, expect, it } from 'vitest';
import { playerStatus } from './player-status';

const player = (seat: number, displayName: string, eliminated = false) => ({
  seat,
  displayName,
  kind: 'guest' as const,
  score: 0,
  roundScores: [],
  connection: 'online' as const,
  disconnectedAt: null,
  eliminated,
});

function question(overrides: Partial<MatchQuestionView> = {}): MatchQuestionView {
  return {
    ref: '0.1',
    phase: 'answering',
    content: 'Câu hỏi',
    answerType: 'mcq',
    options: ['1', '2'],
    media: null,
    points: { correct: 10, wrong: 5 },
    correctAnswer: null,
    explanation: null,
    answeringSeat: 1,
    answers: [],
    ...overrides,
  };
}

const warmup = (overrides: Partial<WarmupView> = {}): WarmupView => ({
  type: 'warmup',
  part: 'individual',
  answerMode: 'device',
  turnSeat: 1,
  questionNo: 1,
  questionTotal: 2,
  question: question(),
  buzz: null,
  history: [],
  reserves: 0,
  ...overrides,
});

const view = (round: MatchView['round'], overrides: Partial<MatchView> = {}): MatchView => ({
  matchId: 'm',
  roomId: 'r',
  version: 1,
  audience: 'player',
  mySeat: 1,
  mode: 'auto',
  status: 'running',
  endReason: null,
  pause: null,
  rounds: [],
  roundIndex: 0,
  roundFinished: false,
  nextStep: 'finish',
  awaitingHost: false,
  tiebreakWinner: null,
  soundEffects: true,
  players: [player(1, 'Minh Anh'), player(2, 'Bảo Ngọc')],
  timer: null,
  round,
  log: [],
  serverTime: 0,
  ...overrides,
});

describe('playerStatus', () => {
  it('đến lượt mình, đã gửi, và lượt người khác', () => {
    expect(playerStatus(view(warmup()))).toEqual({
      tone: 'go',
      text: 'Đến lượt bạn – chọn đáp án!',
    });
    const answers: MatchQuestionView['answers'] = [
      {
        seat: 1,
        state: 'answered',
        answer: { type: 'mcq', index: 0 },
        elapsedMs: 1,
        suggested: null,
      },
    ];
    expect(playerStatus(view(warmup({ question: question({ answers }) }))).tone).toBe('wait');
    expect(
      playerStatus(view(warmup({ turnSeat: 2, question: question({ answeringSeat: 2 }) }))),
    ).toEqual({ tone: 'wait', text: 'Bảo Ngọc đang trả lời' });
  });

  it('kết quả: đúng có điểm cộng; sai chỉ nêu điểm trừ khi thật sự bị trừ', () => {
    const revealed = (state: 'correct' | 'wrong', points?: number) =>
      question({
        phase: 'revealed',
        answers: [
          {
            seat: 1,
            state,
            answer: { type: 'mcq', index: 0 },
            elapsedMs: 1,
            suggested: null,
            ...(points === undefined ? {} : { points }),
          },
        ],
      });
    expect(playerStatus(view(warmup({ question: revealed('correct', 10) })))).toEqual({
      tone: 'good',
      text: 'Chính xác! +10 điểm',
    });
    expect(playerStatus(view(warmup({ question: revealed('wrong') }))).text).toBe('Chưa đúng');
    expect(playerStatus(view(warmup({ part: 'shared', question: revealed('wrong') }))).text).toBe(
      'Chưa đúng · −5 điểm',
    );
    expect(playerStatus(view(warmup({ question: revealed('wrong', -10) }))).text).toBe(
      'Chưa đúng · −10 điểm',
    );
  });

  it('chuông mở, và người đã bị loại không được gọi thao tác', () => {
    const buzzing = warmup({
      part: 'shared',
      turnSeat: null,
      question: question({ phase: 'buzzing', answeringSeat: null }),
      buzz: { open: true, winnerSeat: null, attemptedSeats: [] },
    });
    expect(playerStatus(view(buzzing)).tone).toBe('go');
    expect(playerStatus(view(buzzing, { players: [player(1, 'Minh Anh', true)] })).tone).toBe(
      'wait',
    );
  });

  it('chướng ngại vật: lượt chọn hàng và người đoán sai', () => {
    const obstacle: ObstacleView = {
      type: 'obstacle',
      phase: 'choosing',
      turnSeat: 1,
      rowSelection: 'player',
      rows: [],
      pieces: [],
      image: null,
      keyword: { ref: 'k', letters: 5, answer: null, solvedBy: null, revealed: false, points: 80 },
      question: null,
      currentRow: null,
      guesses: [],
      outSeats: [],
    };
    expect(playerStatus(view(obstacle)).text).toBe('Đến lượt bạn – bấm chọn một hàng!');
    expect(playerStatus(view({ ...obstacle, outSeats: [1] })).tone).toBe('wait');
  });
});
