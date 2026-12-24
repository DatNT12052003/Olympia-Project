import type {
  AccelerationView,
  FinishView,
  MatchQuestionView,
  MatchView,
  ObstacleView,
  TiebreakView,
  WarmupView,
} from '@olympia/shared';
import { playerName } from './match-format';

/**
 * Câu trạng thái duy nhất ở đầu màn người chơi (DL-056): cho biết ngay "mình phải làm gì lúc này".
 * `go`: tới lượt mình thao tác; `wait`: chờ; `good`/`bad`: kết quả câu của mình; `info`: thông tin.
 */
export interface PlayerStatus {
  tone: 'go' | 'wait' | 'good' | 'bad' | 'info';
  text: string;
}

export const FINAL_PHASES = ['revealed', 'skipped', 'voided'];

const go = (text: string): PlayerStatus => ({ tone: 'go', text });
const wait = (text: string): PlayerStatus => ({ tone: 'wait', text });
const info = (text: string): PlayerStatus => ({ tone: 'info', text });

/** Kết quả câu vừa công bố đối với mình. */
function resultStatus(
  question: MatchQuestionView,
  mySeat: number,
  wrongPenalty = false,
): PlayerStatus {
  if (question.phase === 'skipped') return info('Câu này được bỏ qua.');
  if (question.phase === 'voided') return info('Câu này đã bị hủy.');
  const mine = question.answers.find((a) => a.seat === mySeat);
  if (mine?.state === 'correct') {
    const points = mine.points ?? question.points.correct;
    return { tone: 'good', text: `Chính xác!${points > 0 ? ` +${points} điểm` : ''}` };
  }
  if (mine?.state === 'wrong') {
    const lost = mine.points
      ? Math.abs(mine.points)
      : wrongPenalty && mine.points == null
        ? question.points.wrong
        : 0;
    return { tone: 'bad', text: `Chưa đúng${lost > 0 ? ` · −${lost} điểm` : ''}` };
  }
  return info('Đã công bố đáp án.');
}

/** Câu do một người trả lời, và người đó là mình. */
function myTurnStatus(question: MatchQuestionView, mySeat: number, verbal: boolean): PlayerStatus {
  if (question.phase === 'showing') return info('Lượt của bạn – chuẩn bị!');
  if (verbal) return go('Đến lượt bạn – hãy nói to câu trả lời!');
  if (question.answers.find((a) => a.seat === mySeat)?.answer) {
    return wait('Đã gửi đáp án · chờ Host chấm');
  }
  if (question.phase === 'judging') return wait('Hết giờ · chờ Host chấm');
  return go(
    question.answerType === 'short_answer'
      ? 'Đến lượt bạn – nhập đáp án!'
      : 'Đến lượt bạn – chọn đáp án!',
  );
}

function warmupStatus(view: MatchView, round: WarmupView, mySeat: number): PlayerStatus {
  const question = round.question;
  if (!question) return wait('Chờ câu hỏi tiếp theo…');
  if (FINAL_PHASES.includes(question.phase)) {
    return resultStatus(question, mySeat, round.part === 'shared');
  }
  if (question.phase === 'buzzing') {
    return round.buzz?.attemptedSeats.includes(mySeat)
      ? wait('Bạn đã trả lời câu này. Chờ người chơi khác…')
      : go('Chuông đã mở – bấm thật nhanh!');
  }
  if (question.answeringSeat === mySeat) {
    return myTurnStatus(question, mySeat, round.answerMode === 'verbal');
  }
  const owner = round.part === 'individual' ? round.turnSeat : question.answeringSeat;
  if (owner === null) return wait('Đọc kỹ câu hỏi, chuông sắp mở…');
  if (owner === mySeat) return info('Lượt của bạn – chuẩn bị!');
  return wait(`${playerName(view, owner)} đang trả lời`);
}

function tiebreakStatus(view: MatchView, round: TiebreakView, mySeat: number): PlayerStatus {
  if (round.winnerSeat !== null) {
    return round.winnerSeat === mySeat
      ? { tone: 'good', text: 'Bạn thắng câu hỏi phụ!' }
      : info(`${playerName(view, round.winnerSeat)} thắng câu hỏi phụ.`);
  }
  if (!round.seats.includes(mySeat)) {
    return wait(
      `Câu hỏi phụ dành cho người hòa điểm dẫn đầu: ${round.seats
        .map((s) => playerName(view, s))
        .join(', ')}.`,
    );
  }
  const question = round.question;
  if (!question) return wait('Chờ câu hỏi phụ…');
  if (FINAL_PHASES.includes(question.phase)) return resultStatus(question, mySeat);
  if (question.phase === 'buzzing') {
    return round.buzz?.attemptedSeats.includes(mySeat)
      ? wait('Bạn đã trả lời câu này.')
      : go('Chuông đã mở – bấm thật nhanh!');
  }
  if (question.answeringSeat === mySeat) return myTurnStatus(question, mySeat, false);
  return wait(
    question.answeringSeat !== null
      ? `${playerName(view, question.answeringSeat)} đang trả lời`
      : 'Đọc kỹ câu hỏi, chuông sắp mở…',
  );
}

function accelerationStatus(round: AccelerationView, mySeat: number): PlayerStatus {
  const question = round.question;
  if (!question) return wait('Chờ câu hỏi tiếp theo…');
  if (FINAL_PHASES.includes(question.phase)) return resultStatus(question, mySeat);
  if (question.phase === 'showing') return info('Chuẩn bị – sắp tính giờ!');
  const sent = question.answers.some((a) => a.seat === mySeat && a.answer);
  if (question.phase !== 'answering') {
    return wait(sent ? 'Đã gửi · chờ công bố' : 'Hết giờ · chờ công bố');
  }
  if (!sent) return go('Trả lời nhanh để được điểm cao!');
  return wait(
    round.allowResubmit
      ? 'Đã gửi · đổi đáp án thì tính lại thời gian'
      : 'Đã gửi · chờ các bạn khác',
  );
}

function obstacleStatus(view: MatchView, round: ObstacleView, mySeat: number): PlayerStatus {
  const { keyword, question } = round;
  if (keyword.revealed || round.phase === 'done') {
    if (keyword.solvedBy === mySeat) {
      const won = round.guesses.find((g) => g.seat === mySeat && g.state === 'correct');
      return {
        tone: 'good',
        text: `Bạn đã giải được chướng ngại vật!${won ? ` +${won.points} điểm` : ''}`,
      };
    }
    return info(
      keyword.solvedBy !== null
        ? `${playerName(view, keyword.solvedBy)} đã giải chướng ngại vật.`
        : 'Đã công bố từ khóa.',
    );
  }
  if (round.outSeats.includes(mySeat)) {
    return wait('Bạn đoán sai nên dừng ở vòng này. Cùng xem tiếp nhé!');
  }
  if (round.phase === 'choosing') {
    if (round.turnSeat === mySeat) return go('Đến lượt bạn – bấm chọn một hàng!');
    return wait(
      round.turnSeat !== null
        ? `${playerName(view, round.turnSeat)} đang chọn hàng`
        : 'Chờ mở hàng tiếp theo…',
    );
  }
  if (round.phase === 'keyword') {
    return round.guesses.some((g) => g.seat === mySeat)
      ? wait('Đã đoán từ khóa · chờ kết quả')
      : go('Đã mở hết các ô – đoán từ khóa nào!');
  }
  if (!question) return wait('Chờ câu hỏi…');
  const mine = question.answers.find((a) => a.seat === mySeat);
  if (FINAL_PHASES.includes(question.phase)) {
    if (question.phase === 'revealed' && !mine?.answer) return info('Bạn không ghi đáp án.');
    return resultStatus(question, mySeat);
  }
  if (question.phase === 'showing') return info('Chuẩn bị – sắp tính giờ!');
  if (question.phase !== 'answering') {
    return wait(mine?.answer ? 'Đã ghi · chờ công bố' : 'Hết giờ · chờ công bố');
  }
  return mine?.answer
    ? wait('Đã ghi · sửa được đến khi hết giờ')
    : go('Tất cả cùng trả lời – ghi đáp án!');
}

function finishStatus(view: MatchView, round: FinishView, mySeat: number): PlayerStatus {
  const myTurn = round.turnSeat === mySeat;
  if (round.phase === 'done') return info('Đã hết lượt thi.');
  if (round.phase === 'picking') {
    return myTurn
      ? go('Đến lượt bạn – chọn gói câu hỏi!')
      : wait(`${playerName(view, round.turnSeat)} đang chọn gói câu hỏi`);
  }
  const question = round.question;
  if (!question) return myTurn ? info('Lượt của bạn – chuẩn bị!') : wait('Chờ câu hỏi…');
  if (FINAL_PHASES.includes(question.phase)) return resultStatus(question, mySeat);
  if (question.phase === 'buzzing') {
    if (myTurn) return wait('Các bạn khác đang giành quyền trả lời');
    return round.steal?.attemptedSeats.includes(mySeat)
      ? wait('Bạn đã giành quyền câu này.')
      : go('Giành quyền trả lời – bấm thật nhanh!');
  }
  if (question.answeringSeat === mySeat) {
    return myTurnStatus(question, mySeat, round.answerMode === 'verbal');
  }
  if (question.phase === 'showing') {
    return myTurn ? info('Lượt của bạn – chuẩn bị!') : wait('Đọc kỹ câu hỏi, có thể giành quyền');
  }
  return wait(`${playerName(view, question.answeringSeat ?? round.turnSeat)} đang trả lời`);
}

export function playerStatus(view: MatchView): PlayerStatus {
  const mySeat = view.mySeat;
  const me = view.players.find((p) => p.seat === mySeat);
  if (mySeat === null || !me) return info('Bạn đang xem trận đấu.');
  if (me.eliminated) return wait('Bạn đã bị loại khỏi trận. Cùng xem tiếp nhé!');
  if (view.roundFinished && !view.round.question) {
    return info('Vòng thi đã kết thúc · chờ vòng tiếp theo');
  }
  const round = view.round;
  switch (round.type) {
    case 'warmup':
      return warmupStatus(view, round, mySeat);
    case 'obstacle':
      return obstacleStatus(view, round, mySeat);
    case 'acceleration':
      return accelerationStatus(round, mySeat);
    case 'finish':
      return finishStatus(view, round, mySeat);
    case 'tiebreak':
      return tiebreakStatus(view, round, mySeat);
  }
}
