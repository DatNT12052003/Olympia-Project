import type { FinishPackItemView, FinishView } from '@olympia/shared';
import { useState } from 'react';
import { StarIcon } from '../../components/icons';
import { DOCK_PRIMARY } from './player-dock';
import { Dock } from './player-shell';

/** Thành phần vòng Về đích (màn FinishPick, HostControlFinish). */

const ITEM_STATE: Record<FinishPackItemView['state'], { text: string; tone: string }> = {
  pending: { text: '', tone: 'border border-stage-700 text-stage-200' },
  current: { text: 'đang thi', tone: 'bg-accent-400 text-stage-900' },
  correct: { text: '✓ đúng', tone: 'border border-green-500 bg-correct-900' },
  wrong: { text: '✕ sai', tone: 'border border-orange-500 bg-wrong-900' },
  stolen: { text: 'bị giành điểm', tone: 'border border-orange-500 bg-wrong-900' },
  skipped: { text: 'bỏ qua', tone: 'border border-stage-700 text-stage-200' },
  voided: { text: 'đã hủy', tone: 'border border-stage-700 text-stage-200' },
};

/** Gói câu hỏi đã chọn: mức điểm, sao, kết quả từng câu. */
export function PackChips({
  pack,
  title,
  compact = false,
}: {
  pack: FinishPackItemView[];
  title: string;
  /** Màn Player: một dòng gọn. */
  compact?: boolean;
}) {
  return (
    <section
      aria-label={title}
      className={
        compact
          ? 'flex shrink-0 flex-wrap items-center gap-1.5 lg:gap-3'
          : 'flex flex-wrap items-center gap-3 rounded-[18px] bg-stage-800 px-5 py-4'
      }
    >
      <h2
        className={
          compact
            ? 'sr-only lg:not-sr-only lg:text-sm lg:font-semibold lg:text-stage-200'
            : 'w-40 text-sm font-semibold text-stage-200'
        }
      >
        {title}
      </h2>
      {pack.map((item, i) => {
        const state = ITEM_STATE[item.state];
        return (
          <span
            key={i}
            className={`inline-flex items-center rounded-[10px] font-bold ${
              compact
                ? 'h-7 gap-1 px-2 text-xs lg:h-9 lg:px-3.5 lg:text-sm'
                : 'h-9 gap-1.5 px-3.5 text-sm'
            } ${state.tone}`}
          >
            {item.star && <StarIcon size={14} filled />}
            Câu {i + 1} · {item.points}
            {state.text && <span className="text-xs font-semibold">{state.text}</span>}
          </span>
        );
      })}
    </section>
  );
}

/** Chọn mức điểm cho từng câu và Ngôi sao hy vọng (tối đa 1). */
export function PackPicker({
  round,
  submitLabel,
  onSubmit,
}: {
  round: FinishView;
  submitLabel: (levels: number[]) => string;
  onSubmit: (levels: number[], star: number | null) => Promise<string | null>;
}) {
  const lowest = Math.min(...round.levels.map((l) => l.points));
  const [levels, setLevels] = useState<number[]>(() =>
    Array.from({ length: round.questionsPerPlayer }, () => lowest),
  );
  const [star, setStar] = useState<number | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const secondsOf = (points: number) => round.levels.find((l) => l.points === points)?.seconds ?? 0;
  const max = levels.reduce((sum, points, i) => sum + (i === star ? points * 2 : points), 0);

  async function submit() {
    setPending(true);
    setError(await onSubmit(levels, star));
    setPending(false);
  }

  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm leading-normal text-stage-200">
        Bấm chọn điểm cho từng câu: câu càng nhiều điểm càng khó.
        {round.starEnabled && ' Ngôi sao: đúng được gấp đôi, sai bị trừ điểm (dùng 1 lần).'}
      </p>
      <ol className="flex flex-col gap-2.5">
        {levels.map((points, i) => (
          <li
            key={i}
            className={`grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1.5 rounded-2xl bg-stage-800 px-3 py-2.5 ${
              star === i ? 'border-2 border-accent-400' : 'border border-stage-700'
            }`}
          >
            <span className="text-[15px] font-bold">Câu {i + 1}</span>
            <div
              role="radiogroup"
              aria-label={`Mức điểm câu ${i + 1}`}
              className="grid gap-2"
              style={{ gridTemplateColumns: `repeat(${round.levels.length}, minmax(0, 1fr))` }}
            >
              {round.levels.map((level) => {
                const active = level.points === points;
                return (
                  <button
                    key={level.points}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setLevels(levels.map((v, j) => (j === i ? level.points : v)))}
                    className={`h-12 touch-manipulation rounded-xl text-xl font-extrabold ${
                      active
                        ? 'border-[3px] border-accent-400 bg-accent-400 text-stage-900'
                        : 'border-2 border-stage-700 bg-stage-900 text-white'
                    }`}
                  >
                    {level.points}
                  </button>
                );
              })}
            </div>
            {round.starEnabled && (
              <button
                type="button"
                aria-pressed={star === i}
                aria-label="Ngôi sao hy vọng"
                title="Ngôi sao hy vọng"
                onClick={() => setStar(star === i ? null : i)}
                className={`flex size-12 touch-manipulation items-center justify-center rounded-xl ${
                  star === i
                    ? 'bg-accent-400 text-stage-900'
                    : 'border-2 border-stage-700 text-stage-200'
                }`}
              >
                <StarIcon size={24} filled={star === i} />
              </button>
            )}
            <span
              className={`col-span-full text-xs ${star === i ? 'text-amber-200' : 'text-stage-200'}`}
            >
              {star === i
                ? `Đúng: ×2 = ${points * 2} điểm · Sai: −${points} điểm`
                : `Có ${secondsOf(points)} giây để trả lời`}
            </span>
          </li>
        ))}
      </ol>
      <p className="flex justify-between text-sm text-stage-200">
        <span>Điểm tối đa có thể đạt</span>
        <b className="text-base text-white">+{max}</b>
      </p>
      <p role="alert" className="text-sm text-orange-300 empty:hidden">
        {error}
      </p>
      <Dock>
        <button
          type="button"
          disabled={pending}
          onClick={() => void submit()}
          className={DOCK_PRIMARY}
        >
          {pending ? 'Đang gửi…' : submitLabel(levels)}
        </button>
      </Dock>
    </div>
  );
}
