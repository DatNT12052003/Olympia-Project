import type { MatchView, RoomState } from '@olympia/shared';
import { type ReactNode, useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { SettingsIcon } from '../../components/icons';
import { AvTile, LocalAvControls, LocalMicButton } from '../av/av-ui';
import { initials, SEAT_BG, SEAT_BORDER } from '../rooms/room-format';
import { ThemeBackdrop } from '../theme/ThemeDecor';
import { partLabel, roundTitle, seatStatus } from './match-format';
import { MatchFxButtons, type MatchFxProps } from './match-fx';
import { PauseBanner, SeatSquare, TimerBar } from './match-ui';
import { DockContext, useVisibleArea } from './player-dock';
import { type PlayerStatus, playerStatus } from './player-status';

/** Đưa nút chính xuống thanh đáy; ngoài màn người chơi thì hiện tại chỗ. */
export function Dock({ children }: { children: ReactNode }) {
  const node = useContext(DockContext);
  if (node === undefined) return children;
  return node ? createPortal(children, node) : null;
}

const STATUS_TONE: Record<PlayerStatus['tone'], string> = {
  go: 'bg-accent-400 text-stage-900',
  wait: 'bg-stage-800 text-stage-200',
  info: 'bg-stage-800 text-white',
  good: 'bg-green-700 text-white',
  bad: 'bg-orange-700 text-white',
};

function StatusBanner({ status }: { status: PlayerStatus }) {
  return (
    <p
      role="status"
      className={`rounded-xl px-3.5 py-2 text-center text-base font-extrabold leading-snug group-data-[short]/shell:py-1 group-data-[short]/shell:text-sm lg:py-3 lg:text-xl ${STATUS_TONE[status.tone]}`}
    >
      {status.tone === 'good' && <span aria-hidden="true">✓ </span>}
      {status.tone === 'bad' && <span aria-hidden="true">✕ </span>}
      {status.text}
    </p>
  );
}

/** Nút cài đặt: camera, micro, hiệu ứng âm thanh, toàn màn hình (không còn nút nổi che nội dung). */
function SettingsMenu({ fx }: { fx: MatchFxProps }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);
  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        aria-expanded={open}
        aria-label="Cài đặt âm thanh và hình ảnh"
        onClick={() => setOpen(!open)}
        className="flex size-11 items-center justify-center rounded-xl bg-stage-800 text-white hover:bg-stage-700"
      >
        <SettingsIcon size={22} />
      </button>
      {open && (
        <section
          aria-label="Âm thanh và hình ảnh"
          className="absolute right-0 top-full z-20 mt-2 flex w-72 flex-col gap-2.5 rounded-2xl border border-stage-700 bg-stage-900 p-3 shadow-2xl"
        >
          <LocalAvControls />
          <MatchFxButtons {...fx} />
        </section>
      )}
    </div>
  );
}

/** Tên gọi (từ cuối của họ tên) cho ô hẹp trên điện thoại. */
function givenName(displayName: string): string {
  return displayName.trim().split(/\s+/).at(-1) ?? displayName;
}

/** Host và các người chơi khác: một dải gọn trên điện thoại, cột bên trái trên máy tính. */
function People({ view, room }: { view: MatchView; room: RoomState }) {
  const out = view.round.type === 'obstacle' ? view.round.outSeats : [];
  const tile =
    'flex min-w-0 items-center gap-1 overflow-hidden rounded-[10px] border-2 bg-stage-800 p-0.5 sm:gap-1.5 lg:relative lg:block lg:p-0';
  const video =
    'relative flex size-8 shrink-0 sm:size-10 items-center justify-center overflow-hidden rounded-lg bg-stage-750 lg:h-auto lg:w-full lg:rounded-none';
  const caption =
    'min-w-0 leading-tight lg:absolute lg:bottom-1 lg:right-1 lg:max-w-[calc(100%-8px)] lg:rounded lg:bg-stage-900/85 lg:px-1.5 lg:py-0.5';
  return (
    <section
      aria-label="Người tham gia"
      className="flex gap-1.5 px-3 pt-2 group-data-[short]/shell:max-lg:hidden sm:px-6 lg:grid lg:w-64 lg:shrink-0 lg:grid-cols-2 lg:content-start lg:gap-2 lg:overflow-y-auto lg:p-0"
    >
      <div className={`${tile} shrink-0 border-transparent sm:flex-1 lg:col-span-2`}>
        <div className={`${video} lg:aspect-video`}>
          <AvTile
            target={{ role: 'host' }}
            fallback={
              <span aria-hidden="true" className="text-sm font-extrabold text-stage-200">
                {initials(room.host.displayName)}
              </span>
            }
          />
        </div>
        <p className={`${caption} truncate text-xs font-semibold max-sm:sr-only`}>
          Host<span className="hidden lg:inline"> · {room.host.displayName}</span>
        </p>
      </div>
      {view.players
        .filter((p) => p.seat !== view.mySeat)
        .map((p) => {
          const member = room.players.find((m) => m.seat === p.seat);
          const state = seatStatus(view, p.seat);
          const avatar = (
            <span
              aria-hidden="true"
              className={`flex size-8 items-center justify-center rounded-full text-xs font-extrabold text-stage-900 lg:size-10 lg:text-sm ${SEAT_BG[p.seat] ?? ''}`}
            >
              {initials(p.displayName)}
            </span>
          );
          const dim = p.connection !== 'online' || p.eliminated || out.includes(p.seat);
          return (
            <div
              key={p.seat}
              className={`${tile} flex-1 ${SEAT_BORDER[p.seat] ?? ''} ${dim ? 'opacity-50' : ''} ${
                state?.active ? 'ring-2 ring-accent-400' : ''
              }`}
            >
              <div className={`${video} lg:aspect-[4/3]`}>
                {member ? (
                  <AvTile target={{ participantId: member.id }} fallback={avatar} />
                ) : (
                  avatar
                )}
              </div>
              <div className={caption}>
                <p className="truncate text-[11px] text-stage-200 lg:text-xs lg:text-white">
                  <span className="hidden lg:inline">{p.seat} · </span>
                  <span className="max-sm:hidden">{p.displayName}</span>
                  <span className="sm:hidden">{givenName(p.displayName)}</span>
                </p>
                <p className="whitespace-nowrap text-sm font-extrabold tabular-nums sm:text-[15px] lg:text-sm">
                  {p.score}
                  {state?.text === 'Đã gửi' && <span className="text-green-300"> ✓</span>}
                  {p.connection !== 'online' && (
                    <span className="text-[11px] font-semibold text-orange-300 max-sm:sr-only">
                      {' '}
                      mất mạng
                    </span>
                  )}
                </p>
              </div>
            </div>
          );
        })}
      <div className="lg:hidden">
        <LocalMicButton />
      </div>
      <div className="hidden lg:col-span-2 lg:block">
        <LocalAvControls />
      </div>
    </section>
  );
}

/**
 * Khung màn người chơi (DL-056): cao đúng bằng phần màn hình nhìn thấy. Đầu trang (vòng, điểm, đồng
 * hồ) và thanh nút ở đáy cố định, chỉ phần nội dung ở giữa cuộn khi câu hỏi quá dài.
 */
export function PlayerShell({
  view,
  room,
  remaining,
  fx,
  contentKey,
  children,
}: {
  view: MatchView;
  room: RoomState;
  remaining: number | null;
  fx: MatchFxProps;
  /** Đổi khi sang câu/bước mới: đưa nội dung về đầu. */
  contentKey: string;
  children: ReactNode;
}) {
  const [dock, setDock] = useState<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const area = useVisibleArea();
  const me = view.players.find((p) => p.seat === view.mySeat);
  const timer =
    view.timer && view.timer.purpose !== 'break' && view.timer.purpose !== 'auto'
      ? view.timer
      : null;

  useEffect(() => {
    if (contentRef.current) contentRef.current.scrollTop = 0;
  }, [contentKey]);

  return (
    <div
      data-short={area.short || undefined}
      style={
        area.keyboard
          ? { height: area.keyboard.height, transform: `translateY(${area.keyboard.top}px)` }
          : undefined
      }
      className="group/shell fixed inset-x-0 top-0 z-10 flex h-dvh flex-col bg-stage-900 text-white"
    >
      <ThemeBackdrop variant="quiet" />
      <header className="shrink-0 border-b border-stage-750">
        <div className="mx-auto flex max-w-[1400px] items-center gap-2 px-3 py-1.5 group-data-[short]/shell:py-1 sm:px-6 lg:gap-3 lg:py-2.5">
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs text-stage-200 group-data-[short]/shell:max-lg:hidden lg:text-[13px]">
              <span className="hidden lg:inline">{room.room.name} · </span>
              {roundTitle(view)}
            </p>
            <p className="line-clamp-2 text-[13px] font-bold leading-tight lg:text-xl lg:font-extrabold">
              {partLabel(view, view.mySeat)}
            </p>
          </div>
          {me && (
            <div className="flex h-11 shrink-0 items-center gap-2 rounded-xl bg-stage-800 pl-1.5 pr-3">
              <SeatSquare seat={me.seat} className="size-8 rounded-lg text-sm" />
              <span className="sr-only lg:not-sr-only lg:text-sm lg:text-stage-200">
                Điểm của bạn
              </span>
              <span className="text-xl font-extrabold tabular-nums text-accent-400 lg:text-2xl">
                {me.score}
              </span>
            </div>
          )}
          <SettingsMenu fx={fx} />
        </div>
        {/* Luôn chừa chỗ cho đồng hồ để nội dung không nhảy lên xuống khi bắt đầu/hết giờ. */}
        <div
          className={`mx-auto max-w-[1400px] px-3 pb-1.5 group-data-[short]/shell:pb-1 sm:px-6 lg:pb-2.5 ${timer ? '' : 'invisible'}`}
        >
          <TimerBar remainingMs={timer && remaining} durationMs={timer?.durationMs ?? 0} />
        </div>
      </header>

      <div className="mx-auto flex min-h-0 w-full max-w-[1400px] flex-1 flex-col lg:flex-row lg:gap-6 lg:px-6 lg:py-4">
        <People view={view} room={room} />
        <main className="flex min-h-0 min-w-0 flex-1 flex-col">
          <div className="flex shrink-0 flex-col gap-2 px-3 pt-2 group-data-[short]/shell:pt-1 sm:px-6 lg:px-1 lg:pt-0">
            <PauseBanner view={view} />
            {!view.pause && <StatusBanner status={playerStatus(view)} />}
          </div>
          <div
            ref={contentRef}
            className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto overscroll-contain px-3 py-2.5 group-data-[short]/shell:py-1.5 sm:px-6 lg:gap-4 lg:px-1 lg:py-4"
          >
            <DockContext.Provider value={dock}>{children}</DockContext.Provider>
          </div>
          <div
            ref={setDock}
            className="flex shrink-0 gap-2.5 border-t border-stage-750 bg-stage-900 px-3 py-2.5 empty:hidden group-data-[short]/shell:py-1.5 sm:px-6 lg:justify-end lg:border-0 lg:bg-transparent lg:px-1 lg:pb-0"
          />
        </main>
      </div>
    </div>
  );
}
