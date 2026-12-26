import { Fragment, useEffect, useState } from 'react';
import { MaximizeIcon, MinimizeIcon, MusicIcon, MusicOffIcon } from '../../components/icons';
import { THEMES } from '../theme/themes';
import { useTheme } from '../theme/use-theme';
import type { ResultFlash } from './match-cues';

const controlClass =
  'flex size-11 items-center justify-center rounded-full border border-stage-700 bg-stage-900/90 text-white shadow-lg hover:bg-stage-700';

function useFullscreen() {
  const [active, setActive] = useState(() => Boolean(document.fullscreenElement));
  useEffect(() => {
    const onChange = () => setActive(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);
  const supported = typeof document.documentElement.requestFullscreen === 'function';
  const toggle = () => {
    const request = document.fullscreenElement
      ? document.exitFullscreen()
      : document.documentElement.requestFullscreen();
    void request.catch(() => undefined);
  };
  return { active, supported, toggle };
}

export interface MatchFxProps {
  soundAvailable: boolean;
  muted: boolean;
  onMutedChange: (muted: boolean) => void;
}

/** Hai nút có chữ trong bảng cài đặt của người chơi (DL-056), thay cho nút nổi ở góc. */
export function MatchFxButtons({ soundAvailable, muted, onMutedChange }: MatchFxProps) {
  const fullscreen = useFullscreen();
  const button =
    'flex h-[52px] items-center gap-2.5 rounded-xl border border-stage-700 bg-stage-800 px-3.5 text-left text-sm font-semibold text-white hover:bg-white/5';
  return (
    <>
      {soundAvailable && (
        <button
          type="button"
          aria-pressed={!muted}
          onClick={() => onMutedChange(!muted)}
          className={button}
        >
          {muted ? <MusicOffIcon size={20} /> : <MusicIcon size={20} />}
          {muted ? 'Bật hiệu ứng âm thanh' : 'Tắt hiệu ứng âm thanh'}
        </button>
      )}
      {fullscreen.supported && (
        <button
          type="button"
          aria-pressed={fullscreen.active}
          onClick={fullscreen.toggle}
          className={button}
        >
          {fullscreen.active ? <MinimizeIcon size={20} /> : <MaximizeIcon size={20} />}
          {fullscreen.active ? 'Thoát toàn màn hình' : 'Toàn màn hình'}
        </button>
      )}
    </>
  );
}

/**
 * Nút nổi ở góc màn trận (11.4): bật/tắt hiệu ứng âm thanh trên máy mình và toàn màn hình. Âm
 * thanh video/giọng nói vẫn điều khiển riêng bằng nút loa.
 */
export function MatchFxControls({ soundAvailable, muted, onMutedChange }: MatchFxProps) {
  const fullscreen = useFullscreen();
  if (!soundAvailable && !fullscreen.supported) return null;
  return (
    <div className="fixed right-3 bottom-3 z-30 flex gap-2 sm:right-4 sm:bottom-4">
      {soundAvailable && (
        <button
          type="button"
          aria-pressed={!muted}
          aria-label={muted ? 'Bật hiệu ứng âm thanh' : 'Tắt hiệu ứng âm thanh'}
          title={muted ? 'Bật hiệu ứng âm thanh' : 'Tắt hiệu ứng âm thanh'}
          onClick={() => onMutedChange(!muted)}
          className={controlClass}
        >
          {muted ? <MusicOffIcon size={20} /> : <MusicIcon size={20} />}
        </button>
      )}
      {fullscreen.supported && (
        <button
          type="button"
          aria-pressed={fullscreen.active}
          aria-label={fullscreen.active ? 'Thoát toàn màn hình' : 'Toàn màn hình'}
          title={fullscreen.active ? 'Thoát toàn màn hình' : 'Toàn màn hình'}
          onClick={fullscreen.toggle}
          className={controlClass}
        >
          {fullscreen.active ? <MinimizeIcon size={20} /> : <MaximizeIcon size={20} />}
        </button>
      )}
    </div>
  );
}

/**
 * Viền sáng xanh/cam quanh màn hình khi kết quả của chính người chơi được công bố; theme có biểu
 * tượng riêng thì trả lời đúng còn được "tặng" vài món rơi xuống.
 */
export function ResultFlashOverlay({
  flash,
}: {
  flash: { result: ResultFlash; key: number } | null;
}) {
  const icons = THEMES[useTheme()].decor?.confetti;
  if (!flash) return null;
  return (
    <Fragment key={flash.key}>
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-20 animate-result-flash motion-reduce:hidden ${
          flash.result === 'correct'
            ? 'shadow-[inset_0_0_80px_24px_rgba(34,197,94,0.55)]'
            : 'shadow-[inset_0_0_80px_24px_rgba(249,115,22,0.55)]'
        }`}
      />
      {flash.result === 'correct' && icons && <ConfettiRain pieces={14} icons={icons} burst />}
    </Fragment>
  );
}

const CONFETTI_COLORS = ['bg-accent-400', 'bg-seat-2', 'bg-seat-3', 'bg-seat-4', 'bg-white'];

/** Pháo giấy khi trận kết thúc (hiệu ứng chiến thắng, 11.4); tắt khi người dùng giảm chuyển động. */
export function Confetti({ pieces = 60 }: { pieces?: number }) {
  const icons = THEMES[useTheme()].decor?.confetti;
  return <ConfettiRain pieces={pieces} icons={icons} />;
}

/**
 * Theme có biểu tượng riêng thì một nửa số mảnh là biểu tượng. `burst`: chỉ có biểu tượng và rơi
 * nhanh, xong trước khi câu sau bắt đầu (RESULT_FLASH_MS).
 */
function ConfettiRain({
  pieces,
  icons = [],
  burst = false,
}: {
  pieces: number;
  icons?: readonly string[];
  burst?: boolean;
}) {
  const iconEvery = burst ? 1 : 2;
  const pace = burst ? 0.6 : 1;
  const [items] = useState(() =>
    Array.from({ length: pieces }, (_, i) => ({
      left: Math.random() * 100,
      delay: Math.random() * 0.8 * pace,
      duration: (2 + Math.random() * 1.6) * pace,
      size: 6 + Math.round(Math.random() * 6),
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      icon: i % iconEvery === 0 ? icons[(i / iconEvery) % icons.length] : undefined,
    })),
  );
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] overflow-hidden motion-reduce:hidden"
    >
      {items.map((p, i) => (
        <span
          key={i}
          className={`absolute top-0 block animate-confetti ${p.icon ? 'leading-none' : `rounded-[2px] ${p.color}`}`}
          style={{
            left: `${p.left}%`,
            ...(p.icon ? { fontSize: 14 + p.size * 1.4 } : { width: p.size, height: p.size * 0.6 }),
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            opacity: 0,
          }}
        >
          {p.icon}
        </span>
      ))}
    </div>
  );
}
