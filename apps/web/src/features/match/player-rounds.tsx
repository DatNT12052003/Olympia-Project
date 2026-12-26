import {
  type AccelerationView,
  type Ack,
  describeAnswer,
  type FinishView,
  type MatchQuestionView,
  type MatchView,
  type ObstacleView,
  type PlayerAnswer,
  type PlayerChoice,
  type TiebreakView,
  type WarmupView,
} from '@olympia/shared';
import { type ReactNode, useState } from 'react';
import { PackChips, PackPicker } from './finish-ui';
import {
  ANSWER_TYPE_LABELS,
  answerClosing,
  correctText,
  formatElapsed,
  playerName,
  pointsLabel,
} from './match-format';
import { OptionGrid, QuestionMedia, SeatSquare, TimerRing } from './match-ui';
import { ObstacleImage } from './obstacle-ui';
import { AnswerForm, BuzzButton } from './player-controls';
import { KeywordGuess, PlayerObstacleBoard } from './player-obstacle';
import { FINAL_PHASES } from './player-status';

/**
 * Nội dung màn Player theo từng loại vòng (PlayerAnswer/Buzz, Acceleration, FinishPick, …). Câu
 * trạng thái ("đến lượt ai, làm gì") nằm ở khung `PlayerShell`, không lặp lại ở đây (DL-056).
 */

export interface PlayerActions {
  sendAnswer: (questionRef: string, answer: PlayerAnswer) => Promise<Ack<{ elapsedMs: number }>>;
  buzz: (questionRef: string) => Promise<Ack<{ won: boolean }>>;
  choose: (choice: PlayerChoice) => Promise<string | null>;
}

interface RoundProps<R> {
  view: MatchView;
  round: R;
  actions: PlayerActions;
  remaining: number | null;
}

/** Câu dài thì chữ nhỏ lại để câu hỏi và phương án cùng nằm trong một màn hình. */
function questionTextClass(content: string): string {
  if (content.length <= 70) return 'text-[21px] lg:text-[30px]';
  if (content.length <= 160) return 'text-lg lg:text-[26px]';
  return 'text-base lg:text-[22px]';
}

/** Câu hỏi và phần trả lời: xếp dọc; điện thoại xoay ngang thì đặt cạnh nhau. */
function QuestionLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col gap-2.5 group-data-[short]/shell:sm:max-lg:grid group-data-[short]/shell:sm:max-lg:grid-cols-2 group-data-[short]/shell:sm:max-lg:items-start lg:gap-4">
      {children}
    </div>
  );
}

/** Câu hỏi đang thi (nội dung, media). */
function PlayerQuestion({
  view,
  question,
  remaining,
  label,
  emptyText,
}: {
  view: MatchView;
  question: MatchQuestionView | null;
  remaining: number | null;
  label?: string | undefined;
  emptyText: string;
}) {
  return (
    <section
      aria-labelledby="player-question"
      className="flex flex-col gap-2.5 rounded-2xl bg-stage-800 px-3.5 py-2.5 lg:p-6"
    >
      {question ? (
        <>
          <div className="flex items-start gap-6">
            <div className="flex min-w-0 flex-1 flex-col gap-1 lg:gap-2">
              <span className="text-xs font-semibold text-stage-200 lg:text-[13px]">
                {label ? `${label} · ` : ''}
                {ANSWER_TYPE_LABELS[question.answerType]} · {pointsLabel(question)}
              </span>
              <h1
                id="player-question"
                className={`break-words font-bold leading-snug ${questionTextClass(question.content)}`}
              >
                {question.content}
              </h1>
            </div>
            {view.timer && ['answer', 'buzz'].includes(view.timer.purpose) && (
              <div className="hidden lg:block">
                <TimerRing remainingMs={remaining} />
              </div>
            )}
          </div>
          <QuestionMedia question={question} />
        </>
      ) : (
        <h1 id="player-question" className="py-6 text-center text-lg font-bold lg:text-2xl">
          {emptyText}
        </h1>
      )}
    </section>
  );
}

/** Phương án chỉ để xem: đánh dấu phương án mình chọn và đáp án đúng khi đã công bố. */
function OptionsReview({
  question,
  mySeat,
}: {
  question: MatchQuestionView;
  mySeat: number | null;
}) {
  const answer = question.answers.find((a) => a.seat === mySeat)?.answer;
  const mine =
    answer?.type === 'mcq'
      ? answer.index
      : answer?.type === 'true_false'
        ? answer.value
          ? 0
          : 1
        : null;
  if (question.answerType !== 'short_answer') {
    return <OptionGrid question={question} mineIndex={mine} compact />;
  }
  return answer ? (
    <p className="rounded-[14px] bg-stage-800 p-3.5 text-center text-base">
      Bạn trả lời: <b>{describeAnswer(answer, null)}</b>
    </p>
  ) : null;
}

/** Sau khi công bố: phương án có tô đáp án đúng, giải thích. */
function RevealedQuestion({
  question,
  mySeat,
}: {
  question: MatchQuestionView;
  mySeat: number | null;
}) {
  const answer = question.answerType === 'short_answer' ? correctText(question) : null;
  return (
    <div className="flex min-w-0 flex-col gap-2.5">
      <OptionsReview question={question} mySeat={mySeat} />
      {answer && (
        <p className="rounded-[14px] border-2 border-green-500 bg-correct-900 p-3.5 text-lg">
          Đáp án: <b>{answer}</b>
        </p>
      )}
      {question.explanation && (
        <p className="rounded-[14px] bg-stage-800 p-3.5 text-[15px] leading-normal text-stage-200">
          {question.explanation}
        </p>
      )}
    </div>
  );
}

async function answerOrError(
  actions: PlayerActions,
  ref: string,
  answer: PlayerAnswer,
): Promise<string | null> {
  const result = await actions.sendAnswer(ref, answer);
  return result.ok ? null : result.error.message;
}

async function buzzOrError(actions: PlayerActions, ref: string): Promise<string | null> {
  const result = await actions.buzz(ref);
  if (!result.ok) return result.error.message;
  return result.data.won ? null : 'Người khác đã giành quyền trước.';
}

/** Mình được trả lời câu này và chưa gửi (không tính vòng trả lời bằng lời). */
function canAnswer(question: MatchQuestionView, mySeat: number): boolean {
  return (
    question.phase === 'answering' &&
    question.answeringSeat === mySeat &&
    !question.answers.find((a) => a.seat === mySeat)?.answer
  );
}

/** Câu một người trả lời (Khởi động, câu hỏi phụ, Về đích): form, chuông hoặc phương án để xem. */
function SingleAnswererQuestion({
  view,
  question,
  remaining,
  label,
  emptyText,
  verbal,
  buzz,
  hideOptionsWhileBuzzing = false,
  actions,
}: {
  view: MatchView;
  question: MatchQuestionView | null;
  remaining: number | null;
  label?: string | undefined;
  emptyText: string;
  verbal: boolean;
  /** Có khi mình được bấm chuông câu này. */
  buzz: { label?: string; hint?: string } | null;
  hideOptionsWhileBuzzing?: boolean;
  actions: PlayerActions;
}) {
  const mySeat = view.mySeat;
  const me = view.players.find((p) => p.seat === mySeat);
  const active = mySeat !== null && me !== undefined && !me.eliminated;
  const buzzing = active && question?.phase === 'buzzing' && buzz !== null;
  let interaction = null;
  if (question) {
    if (FINAL_PHASES.includes(question.phase)) {
      interaction = <RevealedQuestion question={question} mySeat={mySeat} />;
    } else if (active && !verbal && canAnswer(question, mySeat)) {
      interaction = (
        <AnswerForm
          key={question.ref}
          question={question}
          closing={answerClosing(view.timer, remaining)}
          onSubmit={(answer) => answerOrError(actions, question.ref, answer)}
        />
      );
    } else if (question.phase !== 'buzzing' || !hideOptionsWhileBuzzing) {
      interaction = <OptionsReview question={question} mySeat={mySeat} />;
    }
  }
  return (
    <QuestionLayout>
      <PlayerQuestion
        view={view}
        question={question}
        remaining={remaining}
        label={label}
        emptyText={emptyText}
      />
      {interaction && (
        // Xoay ngang và đang mở chuông: nút chuông đứng cạnh câu hỏi, phương án xuống dưới.
        <div className={buzzing ? 'group-data-[short]/shell:sm:max-lg:order-last' : ''}>
          {interaction}
        </div>
      )}
      {buzzing && buzz && (
        <BuzzButton {...buzz} onBuzz={() => buzzOrError(actions, question.ref)} />
      )}
    </QuestionLayout>
  );
}

// --- Khởi động ---

export function WarmupPlayer({ view, round, actions, remaining }: RoundProps<WarmupView>) {
  const attempted = view.mySeat !== null && round.buzz?.attemptedSeats.includes(view.mySeat);
  return (
    <SingleAnswererQuestion
      view={view}
      question={round.question}
      remaining={remaining}
      emptyText={view.roundFinished ? 'Đã hết câu hỏi' : 'Chuẩn bị câu hỏi…'}
      verbal={round.answerMode === 'verbal'}
      buzz={attempted ? null : {}}
      hideOptionsWhileBuzzing
      actions={actions}
    />
  );
}

// --- Câu hỏi phụ ---

export function TiebreakPlayer({ view, round, actions, remaining }: RoundProps<TiebreakView>) {
  const mySeat = view.mySeat;
  const canBuzz =
    mySeat !== null && round.seats.includes(mySeat) && !round.buzz?.attemptedSeats.includes(mySeat);
  return (
    <SingleAnswererQuestion
      view={view}
      question={round.question}
      remaining={remaining}
      label="Câu hỏi phụ"
      emptyText="Hòa điểm – chuẩn bị câu hỏi phụ…"
      verbal={false}
      buzz={canBuzz ? {} : null}
      actions={actions}
    />
  );
}

// --- Tăng tốc ---

/** Kết quả từng người chơi kèm thời gian trả lời (BR-R3-03). */
function ResultList({ view, question }: { view: MatchView; question: MatchQuestionView }) {
  const rows = [...question.answers].sort(
    (a, b) => (a.elapsedMs ?? Number.MAX_SAFE_INTEGER) - (b.elapsedMs ?? Number.MAX_SAFE_INTEGER),
  );
  return (
    <section
      aria-label="Kết quả câu hỏi"
      className="flex flex-col gap-2 rounded-2xl bg-stage-800 p-3.5 lg:p-4"
    >
      <p className="text-base lg:text-lg">
        Đáp án: <b>{correctText(question)}</b>
      </p>
      <ul className="flex flex-col gap-1.5 text-sm lg:text-base">
        {rows.map((entry) => (
          <li key={entry.seat} className="flex items-center gap-2">
            <SeatSquare seat={entry.seat} />
            <span className="min-w-0 flex-1 truncate">
              {entry.seat === view.mySeat ? 'Bạn' : playerName(view, entry.seat)}:{' '}
              <b>
                {entry.answer ? describeAnswer(entry.answer, question.options) : 'Không trả lời'}
              </b>
            </span>
            <span className="tabular-nums text-stage-200">
              {entry.elapsedMs !== null ? formatElapsed(entry.elapsedMs) : '—'}
            </span>
            <span
              className={`w-12 text-right font-bold ${
                entry.state === 'correct' ? 'text-green-300' : 'text-orange-300'
              }`}
            >
              {entry.state === 'correct' ? `+${entry.points ?? 0}` : '✕'}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function AccelerationPlayer({
  view,
  round,
  actions,
  remaining,
}: RoundProps<AccelerationView>) {
  const question = round.question;
  const mySeat = view.mySeat;
  const me = view.players.find((p) => p.seat === mySeat);
  const mine = question?.answers.find((a) => a.seat === mySeat);
  let interaction = null;
  if (question) {
    if (FINAL_PHASES.includes(question.phase)) {
      interaction = <ResultList view={view} question={question} />;
    } else if (
      me &&
      !me.eliminated &&
      question.phase === 'answering' &&
      (!mine?.answer || round.allowResubmit)
    ) {
      interaction = (
        <div className="flex min-w-0 flex-col gap-2.5">
          {mine?.answer && (
            <p className="text-center text-[15px]">
              Đã gửi: <b>{describeAnswer(mine.answer, question.options)}</b>
            </p>
          )}
          <AnswerForm
            key={question.ref}
            question={question}
            closing={answerClosing(view.timer, remaining)}
            onSubmit={(answer) => answerOrError(actions, question.ref, answer)}
          />
        </div>
      );
    } else {
      interaction = <OptionsReview question={question} mySeat={mySeat} />;
    }
  }
  return (
    <QuestionLayout>
      <PlayerQuestion
        view={view}
        question={question}
        remaining={remaining}
        label={round.questionNo > 0 ? `Câu ${round.questionNo}/${round.questionTotal}` : undefined}
        emptyText={view.roundFinished ? 'Đã hết câu hỏi' : 'Chuẩn bị câu hỏi…'}
      />
      {interaction}
    </QuestionLayout>
  );
}

// --- Vượt chướng ngại vật ---

export function ObstaclePlayer({ view, round, actions, remaining }: RoundProps<ObstacleView>) {
  const mySeat = view.mySeat;
  const me = view.players.find((p) => p.seat === mySeat);
  const question = round.question;
  const playing =
    mySeat !== null && me !== undefined && !me.eliminated && !round.outSeats.includes(mySeat);
  const myGuess = round.guesses.find((g) => g.seat === mySeat);
  const mine = question?.answers.find((a) => a.seat === mySeat);
  const row = round.rows.find((r) => r.index === round.currentRow);
  const rowName = row?.kind === 'center' ? 'Ô trung tâm' : `Hàng ${round.currentRow ?? ''}`;
  const [chooseError, setChooseError] = useState<string | null>(null);

  const final = question !== null && FINAL_PHASES.includes(question.phase);
  const answering = playing && round.phase === 'row' && question?.phase === 'answering';
  const picking = playing && round.phase === 'choosing' && round.turnSeat === mySeat;
  const answer = question && final ? (correctText(question) ?? row?.answer) : null;

  return (
    <div className="flex flex-col gap-2.5 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,340px)] lg:items-start lg:gap-4">
      <div className="flex min-w-0 flex-col gap-2.5 lg:gap-4">
        {question && round.phase === 'row' && !final && (
          <section
            aria-labelledby="row-question"
            className="flex flex-col gap-2.5 rounded-2xl border-2 border-accent-400 bg-stage-800 p-3.5 group-data-[short]/shell:sm:max-lg:grid group-data-[short]/shell:sm:max-lg:grid-cols-2 group-data-[short]/shell:sm:max-lg:py-2 lg:p-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <span className="text-xs font-semibold text-amber-200 lg:text-[13px]">
                  {rowName} · {row?.letters ?? 0} chữ cái · +{question.points.correct} điểm
                </span>
                <h1
                  id="row-question"
                  className={`mt-0.5 break-words font-bold leading-snug ${questionTextClass(question.content)}`}
                >
                  {question.content}
                </h1>
              </div>
              <div className="hidden lg:block">
                <TimerRing remainingMs={remaining} size="md" />
              </div>
            </div>
            <QuestionMedia question={question} />
            {answering && (
              <AnswerForm
                key={question.ref}
                question={question}
                closing={answerClosing(view.timer, remaining)}
                submitText="Ghi đáp án"
                fieldLabel={`Đáp án ${rowName.toLowerCase()} (${row?.letters ?? 0} chữ cái)`}
                onSubmit={(value) => answerOrError(actions, question.ref, value)}
              />
            )}
            {mine?.answer && (
              <p className="text-[15px]">
                Đã ghi: <b>{describeAnswer(mine.answer, null)}</b>
              </p>
            )}
          </section>
        )}
        {answer && !round.keyword.revealed && (
          <p className="rounded-xl bg-stage-800 px-3.5 py-2.5 text-[15px] lg:text-lg">
            Đáp án {rowName.toLowerCase()}: <b>{answer}</b>
          </p>
        )}
        {myGuess && !round.keyword.revealed && (
          <p className="rounded-xl bg-stage-800 px-3.5 py-2.5 text-[15px]">
            Bạn đã đoán “{myGuess.text}” ·{' '}
            {myGuess.state === 'pending'
              ? 'chờ Host xác nhận'
              : myGuess.state === 'correct'
                ? `đúng! +${myGuess.points}`
                : myGuess.state === 'wrong'
                  ? 'chưa đúng'
                  : 'không được chấm (vòng đã kết thúc)'}
          </p>
        )}
        {chooseError && (
          <p role="alert" className="text-sm font-semibold text-orange-300">
            {chooseError}
          </p>
        )}
        <PlayerObstacleBoard
          round={round}
          onPick={
            picking
              ? (index) =>
                  void actions
                    .choose({ type: 'row', row: index })
                    .then((message) => setChooseError(message))
              : undefined
          }
        />
      </div>
      {/* Màn thấp (xoay ngang, mở bàn phím): ảnh vẫn xem được trong hộp đoán từ khóa. */}
      <div className="group-data-[short]/shell:max-lg:hidden">
        <ObstacleImage round={round} />
      </div>
      {playing && !round.keyword.revealed && !myGuess && (
        <KeywordGuess
          round={round}
          primary={round.phase === 'keyword'}
          onGuess={(text) =>
            answerOrError(actions, round.keyword.ref, { type: 'short_answer', text })
          }
        />
      )}
    </div>
  );
}

// --- Về đích ---

export function FinishPlayer({ view, round, actions, remaining }: RoundProps<FinishView>) {
  const mySeat = view.mySeat;
  const question = round.question;
  const myTurn = round.turnSeat === mySeat;
  const steal = round.steal;

  if (round.phase === 'picking') {
    return myTurn ? (
      <section className="flex flex-col gap-2.5 lg:gap-4">
        <h1 className="text-xl font-extrabold lg:text-2xl">Chọn gói câu hỏi</h1>
        <PackPicker
          round={round}
          submitLabel={(levels) => `Xác nhận gói ${levels.join(' · ')}`}
          onSubmit={(levels, star) => actions.choose({ type: 'pack', levels, star })}
        />
      </section>
    ) : (
      <PlayerQuestion
        view={view}
        question={null}
        remaining={null}
        emptyText="Sắp đến câu hỏi. Bạn có thể giành quyền nếu người chơi trả lời sai!"
      />
    );
  }

  const canSteal =
    steal !== null && !myTurn && mySeat !== null && !steal.attemptedSeats.includes(mySeat);
  return (
    <>
      {round.pack && (
        // Đang trả lời trên điện thoại: nhường chỗ cho câu hỏi và các phương án.
        <div className={myTurn && question?.phase === 'answering' ? 'max-lg:hidden' : ''}>
          <PackChips
            compact
            pack={round.pack}
            title={myTurn ? 'Gói của bạn' : `Gói của ${playerName(view, round.turnSeat)}`}
          />
        </div>
      )}
      <SingleAnswererQuestion
        view={view}
        question={question}
        remaining={remaining}
        label={
          round.questionNo > 0 ? `Câu ${round.questionNo}/${round.questionsPerPlayer}` : undefined
        }
        emptyText={round.phase === 'done' ? 'Đã hết lượt thi' : 'Chuẩn bị câu hỏi…'}
        verbal={round.answerMode === 'verbal'}
        buzz={
          canSteal
            ? {
                label: 'GIÀNH QUYỀN',
                hint: `Đúng: nhận ${steal.points} điểm. Sai: bị trừ ${steal.penalty} điểm.`,
              }
            : null
        }
        actions={actions}
      />
      {myTurn && round.starEnabled && round.pack && question?.phase === 'revealed' && (
        <StarSwitch round={round} actions={actions} />
      )}
    </>
  );
}

/** Đổi câu dùng Ngôi sao hy vọng trước khi câu đó hiển thị. */
function StarSwitch({ round, actions }: { round: FinishView; actions: PlayerActions }) {
  const pack = round.pack ?? [];
  const used = pack.some((item) => item.star && item.state !== 'pending');
  const pending = pack
    .map((item, i) => ({ item, i }))
    .filter(({ item }) => item.state === 'pending');
  const [error, setError] = useState<string | null>(null);
  if (used || pending.length === 0) return null;
  return (
    <section className="flex flex-wrap items-center gap-2 rounded-2xl bg-stage-800 p-3 text-sm">
      <span className="font-semibold">Ngôi sao hy vọng cho câu:</span>
      {pending.map(({ item, i }) => (
        <button
          key={i}
          type="button"
          aria-pressed={item.star}
          onClick={() =>
            void actions
              .choose({ type: 'star', star: item.star ? null : i })
              .then((message) => setError(message))
          }
          className={`h-11 rounded-full px-4 font-semibold ${
            item.star ? 'bg-accent-400 text-stage-900' : 'border border-stage-700 text-stage-200'
          }`}
        >
          Câu {i + 1} · {item.points}
        </button>
      ))}
      {error && <span className="text-orange-300">{error}</span>}
    </section>
  );
}
