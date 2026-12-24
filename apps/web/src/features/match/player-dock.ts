import { createContext, useEffect, useState } from 'react';

/**
 * Thanh nút chính ở đáy màn người chơi (DL-056). `undefined`: không có thanh (màn Host dùng lại
 * component) nên nút hiện tại chỗ; `null`: khung chưa gắn xong.
 */
export const DockContext = createContext<HTMLElement | null | undefined>(undefined);

/** Nút chính ở thanh đáy; nút mờ khi chưa bấm được để không nhầm là đang bật. */
export const DOCK_PRIMARY =
  'min-h-14 min-w-0 flex-1 touch-manipulation truncate rounded-[14px] bg-accent-400 px-4 text-lg font-extrabold text-stage-900 hover:bg-accent-500 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-stage-700 disabled:text-stage-200 group-data-[short]/shell:min-h-11 lg:max-w-md';

/** Bàn phím ảo che ít nhất chừng này thì coi là đang mở. */
const KEYBOARD_MIN_PX = 120;
/** Thấp hơn mức này (bàn phím mở, điện thoại xoay ngang) thì ẩn bớt phần phụ. */
const SHORT_PX = 480;

export interface VisibleArea {
  /** Chiều cao, vị trí phần nhìn thấy khi bàn phím ảo che trang (Safari iOS); `null` nếu không. */
  keyboard: { height: number; top: number } | null;
  short: boolean;
}

function readArea(): VisibleArea {
  const viewport = window.visualViewport;
  const height = viewport?.height ?? window.innerHeight;
  const covered =
    viewport !== null &&
    viewport !== undefined &&
    viewport.scale < 1.05 &&
    window.innerHeight - viewport.height > KEYBOARD_MIN_PX;
  return {
    keyboard: covered ? { height: viewport.height, top: viewport.offsetTop } : null,
    short: (viewport && viewport.scale >= 1.05 ? window.innerHeight : height) < SHORT_PX,
  };
}

/** Phần màn hình còn nhìn thấy, để nút gửi luôn nằm trên bàn phím ảo. */
export function useVisibleArea(): VisibleArea {
  const [area, setArea] = useState(readArea);
  useEffect(() => {
    const update = () =>
      setArea((current) => {
        const next = readArea();
        return current.short === next.short &&
          current.keyboard?.height === next.keyboard?.height &&
          current.keyboard?.top === next.keyboard?.top
          ? current
          : next;
      });
    const viewport = window.visualViewport;
    window.addEventListener('resize', update);
    viewport?.addEventListener('resize', update);
    viewport?.addEventListener('scroll', update);
    return () => {
      window.removeEventListener('resize', update);
      viewport?.removeEventListener('resize', update);
      viewport?.removeEventListener('scroll', update);
    };
  }, []);
  return area;
}
