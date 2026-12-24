import type { Box } from './rig';

/** Khung và nét vẽ dùng chung giữa các tệp của theme Trung thu. */

/** Bé cầm đèn: người ở giữa, lồng đèn treo đầu que bên phải. */
export const KID_BOX: Box = [-44, -118, 136, 124];

export const HANG_BOX: Box = [-124, -132, 248, 196];

export const CUOI_BOX: Box = [-100, -150, 200, 262];

const round = (n: number) => Math.round(n * 10) / 10;

const polar = (r: number, degrees: number, cx = 0, cy = 0) => {
  const a = ((degrees - 90) * Math.PI) / 180;
  return `${round(cx + r * Math.cos(a))} ${round(cy + r * Math.sin(a))}`;
};

/** Ngôi sao năm cánh, `inner` là bán kính chỗ lõm. */
export const star = (outer: number, inner: number, cx = 0, cy = 0) =>
  `M${Array.from({ length: 10 }, (_, i) => polar(i % 2 ? inner : outer, i * 36, cx, cy)).join('L')}z`;

/** Nửa bên phải (`side` 1) hoặc bên trái (-1) của từng cánh sao, để tô sáng tối như giấy kính gấp. */
export const starFacets = (outer: number, inner: number, side: 1 | -1) =>
  [0, 72, 144, 216, 288]
    .map((a) => `M0 0L${polar(outer, a)}L${polar(inner, a + side * 36)}z`)
    .join('');

/** Các tia ngắn quanh vòng tròn, từ bán kính `from` tới `to`; lấy mỗi `every` tia, bắt đầu ở `skip`. */
export const rays = (count: number, from: number, to: number, every = 1, skip = 0) =>
  Array.from({ length: count }, (_, i) => i)
    .filter((i) => i % every === skip)
    .map((i) => `M${polar(from, (i * 360) / count)}L${polar(to, (i * 360) / count)}`)
    .join('');

export type Blob = readonly [x: number, y: number, r: number];

/** Gộp nhiều hình tròn thành một mảng, để màu chuyển phủ đều cả tán cây hoặc đám mây. */
export const blobs = (list: readonly Blob[]) =>
  list
    .map(([x, y, r]) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0 ${r} ${r} 0 1 0 ${-2 * r} 0z`)
    .join('');
