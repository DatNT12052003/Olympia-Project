import type { Box } from './rig';

/** Khung và nét vẽ dùng chung giữa các tệp của theme Ninja. */

export const RUNNER_BOX: Box = [-56, -92, 112, 96];

export const KITE_BOX: Box = [-100, -92, 200, 240];

/** Lá phong năm thùy, rộng chừng 24, tâm ở gốc. */
export const MAPLE_LEAF =
  'M0-13 2.6-6 7-9.6 6.4-3.6 13-4 8.4 1.4 11 5.2 4 5 1 8 1 13H-1V8L-4 5-11 5.2-8.4 1.4-13-4-6.4-3.6-7-9.6-2.6-6z';

/** Mái ngói cong: mép mái ở `y`, nửa bề ngang `w`, cao `h`. */
export function roof(y: number, w: number, h: number) {
  return `M${-w - 8} ${y - 8}Q${-w * 0.78} ${y - 3} ${-w * 0.52} ${y - h}H${w * 0.52}Q${w * 0.78} ${y - 3} ${w + 8} ${y - 8}Q${w + 5} ${y + 3} ${w - 4} ${y + 3}H${-w + 4}Q${-w - 5} ${y + 3} ${-w - 8} ${y - 8}z`;
}
