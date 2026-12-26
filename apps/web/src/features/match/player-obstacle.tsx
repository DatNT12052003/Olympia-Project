import type { ObstacleRowView, ObstacleView } from '@olympia/shared';
import { type FormEvent, useState } from 'react';
import { Modal } from '../../components/Modal';
import { BellIcon } from '../../components/icons';
import { ObstacleImage } from './obstacle-ui';
import { DOCK_PRIMARY } from './player-dock';
import { Dock } from './player-shell';

/** Bảng chướng ngại vật thu gọn và hộp đoán từ khóa của người chơi (DL-056). */

/** Đáp án dài hơn mức này hiện dạng chữ thường vì ô quá nhỏ để đọc. */
const MAX_TILE_LETTERS = 14;

type Tone = 'closed' | 'active' | 'solved' | 'unsolved' | 'keyword';

const TILE_TONE: Record<Tone, string> = {
  closed: 'bg-stage-900',
  active: 'bg-stage-500',
  solved: 'bg-green-700',
  unsolved: 'bg-orange-800',
  keyword: 'border border-stage-700 bg-stage-800 text-stage-200',
};

/** Các ô chữ co lại cho vừa một dòng, không xuống hàng. */
function Tiles({ count, text, tone }: { count: number; text: string | null; tone: Tone }) {
  if (text && count > MAX_TILE_LETTERS) {
    return (
      <span className={`min-w-0 flex-1 rounded-md px-2 py-1 font-extrabold ${TILE_TONE[tone]}`}>
        {text}
      </span>
    );
  }
  const letters = text ? [...text.replace(/\s+/g, '')] : [];
  return (
    <span aria-hidden="true" className="flex min-w-0 flex-1 gap-[3px] lg:gap-1.5">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={`flex h-7 min-w-0 max-w-7 flex-1 items-center justify-center rounded text-sm font-extrabold lg:h-9 lg:max-w-9 lg:rounded-lg lg:text-lg ${TILE_TONE[tone]}`}
        >
          {letters[i] ?? (tone === 'keyword' ? '?' : '')}
        </span>
      ))}
    </span>
  );
}

function rowTone(row: ObstacleRowView): Tone {
  if (row.status === 'solved') return 'solved';
  if (row.status === 'active') return 'active';
  if (row.answer && row.status !== 'closed') return 'unsolved';
  return 'closed';
}

const STATUS_TEXT: Record<ObstacleRowView['status'], string> = {
  closed: 'chưa mở',
  active: 'đang thi',
  solved: 'đã giải',
  unsolved: 'không ai giải được',
  voided: 'đã hủy',
};

/** Bảng ô chữ; đến lượt chọn thì mỗi hàng chưa mở là một nút bấm to. */
export function PlayerObstacleBoard({
  round,
  onPick,
}: {
  round: ObstacleView;
  /** Có khi đến lượt mình chọn hàng. */
  onPick?: ((row: number) => void) | undefined;
}) {
  const { keyword } = round;
  return (
    <section
      aria-label="Bảng chướng ngại vật"
      className="flex flex-col gap-1.5 rounded-2xl bg-stage-800 p-2.5 lg:gap-2 lg:p-4"
    >
      <div className="flex flex-col gap-1.5 rounded-xl border-2 border-dashed border-accent-400 bg-stage-900 px-2.5 py-2">
        <p className="flex justify-between gap-2 text-[13px] font-bold text-accent-400">
          <span>Chướng ngại vật · {keyword.letters} ký tự</span>
          {!keyword.revealed && <span>+{keyword.points}</span>}
        </p>
        <div className="flex">
          <span className="sr-only">
            {keyword.revealed ? `Từ khóa: ${keyword.answer ?? ''}` : 'Chưa được giải'}
          </span>
          <Tiles
            count={keyword.letters}
            text={keyword.revealed ? keyword.answer : null}
            tone={
              keyword.revealed ? (keyword.solvedBy !== null ? 'solved' : 'unsolved') : 'keyword'
            }
          />
        </div>
      </div>
      {round.rows.map((row) => {
        const name = row.kind === 'center' ? 'Trung tâm' : `Hàng ${row.index}`;
        const layout = 'flex w-full items-center gap-2 rounded-xl px-2.5 text-left lg:gap-3';
        if (onPick && row.kind === 'row' && row.status === 'closed') {
          return (
            <button
              key={row.index}
              type="button"
              aria-label={`Hàng ${row.index} · ${row.letters} chữ`}
              onClick={() => onPick(row.index)}
              className={`${layout} min-h-12 touch-manipulation border-2 border-accent-400 bg-stage-active hover:bg-stage-700 active:scale-[0.99]`}
            >
              <span className="w-[72px] shrink-0 text-sm font-bold lg:w-24 lg:text-base">
                {name}
              </span>
              <Tiles count={row.letters} text={null} tone="closed" />
              <span className="shrink-0 rounded-lg bg-accent-400 px-2.5 py-1 text-sm font-extrabold text-stage-900">
                Chọn
              </span>
            </button>
          );
        }
        return (
          <div
            key={row.index}
            className={`${layout} py-1 ${
              row.status === 'active'
                ? 'border-2 border-accent-400 bg-stage-active'
                : 'border border-stage-700'
            }`}
          >
            <span className="w-[72px] shrink-0 whitespace-nowrap text-[13px] font-bold lg:w-24 lg:text-base">
              {name}
              {row.status === 'solved' && <span className="text-green-300"> ✓</span>}
              <span className="sr-only">
                {' '}
                {row.letters} chữ cái, {STATUS_TEXT[row.status]}
                {row.answer ? `, đáp án ${row.answer}` : ''}
              </span>
            </span>
            <Tiles count={row.letters} text={row.answer} tone={rowTone(row)} />
          </div>
        );
      })}
    </section>
  );
}

/**
 * Đoán từ khóa bất cứ lúc nào: nút ở thanh đáy mở hộp thoại có sẵn ảnh gợi ý và các hàng đã giải, để
 * không phải cuộn đi tìm.
 */
export function KeywordGuess({
  round,
  primary,
  onGuess,
}: {
  round: ObstacleView;
  /** Chỉ còn việc đoán từ khóa thì là nút chính; còn lại là nút phụ để không bấm nhầm. */
  primary: boolean;
  onGuess: (text: string) => Promise<string | null>;
}) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const solved = round.rows.filter((row) => row.answer);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!text.trim() || pending) return;
    setPending(true);
    setError(await onGuess(text.trim()));
    setPending(false);
  }

  return (
    <>
      <Dock>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={
            !primary
              ? 'order-first flex h-14 shrink-0 touch-manipulation justify-center max-lg:only:flex-1 items-center gap-1.5 rounded-[14px] border-2 border-accent-400 px-3 text-[15px] font-bold text-accent-400 hover:bg-white/5 group-data-[short]/shell:h-11 lg:px-5'
              : `${DOCK_PRIMARY} flex items-center justify-center gap-2`
          }
        >
          <BellIcon size={20} className="shrink-0" />
          Đoán từ khóa
        </button>
      </Dock>
      {open && (
        <Modal title="Đoán từ khóa chướng ngại vật" onClose={() => setOpen(false)}>
          <form noValidate onSubmit={(event) => void submit(event)} className="flex flex-col gap-3">
            {round.image && (
              <div className="mx-auto w-full max-w-[260px]">
                <ObstacleImage round={round} bare />
              </div>
            )}
            {solved.length > 0 && (
              <p className="text-sm text-slate-600">
                Đã mở: <b className="text-slate-900">{solved.map((r) => r.answer).join(' · ')}</b>
              </p>
            )}
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-semibold text-slate-900">
                Từ khóa ({round.keyword.letters} ký tự)
              </span>
              <input
                value={text}
                maxLength={200}
                autoComplete="off"
                enterKeyHint="send"
                onChange={(event) => setText(event.target.value)}
                className="h-14 w-full rounded-xl border-2 border-slate-300 px-4 text-xl font-extrabold uppercase tracking-[0.1em] text-slate-900 focus:border-brand-600"
              />
            </label>
            <p role="alert" className="text-sm font-semibold text-orange-700 empty:hidden">
              {error}
            </p>
            <button
              type="submit"
              disabled={!text.trim() || pending}
              className="h-14 rounded-[14px] bg-accent-400 text-lg font-extrabold text-stage-900 hover:bg-accent-500 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
            >
              {pending ? 'Đang gửi…' : 'Gửi từ khóa'}
            </button>
            <p className="text-sm text-slate-700">
              Đúng được <b>+{round.keyword.points} điểm</b>. Chỉ đoán <b>một lần</b>: nếu sai, bạn
              phải dừng ở vòng này.
            </p>
          </form>
        </Modal>
      )}
    </>
  );
}
