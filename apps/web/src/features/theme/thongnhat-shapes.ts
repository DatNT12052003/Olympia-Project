import type { Box } from './rig';
import { flagStar } from './quockhanh-shapes';

/** Khung và nét vẽ dùng chung giữa các tệp của theme 30/4 - 1/5. */

export const WORKER_BOX: Box = [-46, -122, 92, 128];

/** Tàu Thống Nhất: ba toa rồi tới đầu máy, chạy sang phải. */
export const TRAIN_BOX: Box = [-304, -118, 560, 122];

/** Riêng đầu máy, đứng trên gốc (0, 0). */
export const ENGINE_BOX: Box = [-90, -118, 180, 122];

/** Xe cộ trên đường, đầu xe hướng sang trái. */
export const MIXER_BOX: Box = [-92, -106, 184, 110];
export const BIKE_BOX: Box = [-56, -104, 112, 108];
export const TRACTOR_BOX: Box = [-84, -112, 226, 116];

/** Máy bay cánh quạt bay sang trái, kéo băng chữ phía sau. */
export const PLANE_BOX: Box = [-62, -56, 452, 104];

export const BUFFALO_BOX: Box = [-78, -128, 156, 132];

export const CRANE_BOX: Box = [-64, -196, 200, 200];

export const KITE_BOX: Box = [-40, -40, 80, 150];

const point = (r: number, turn: number) => {
  const a = turn * 2 * Math.PI;
  return `${(r * Math.sin(a)).toFixed(1)} ${(-r * Math.cos(a)).toFixed(1)}`;
};

/** Bánh răng `teeth` răng, tâm ở gốc. */
export const gear = (r: number, teeth = 8) =>
  `M${Array.from({ length: teeth }, (_, i) =>
    [
      [r * 0.78, -0.3],
      [r, -0.18],
      [r, 0.18],
      [r * 0.78, 0.3],
    ]
      .map(([radius = 0, k = 0]) => point(radius, (i + k) / teeth))
      .join('L'),
  ).join('L')}z`;

/** Chữ số bằng chấm 5×7, mỗi hàng là một số nhị phân. */
const DIGITS: Record<string, readonly number[]> = {
  '0': [14, 17, 17, 17, 17, 17, 14],
  '1': [4, 12, 4, 4, 4, 4, 14],
  '3': [30, 1, 1, 14, 1, 1, 30],
  '4': [2, 6, 10, 18, 31, 2, 2],
  '5': [31, 16, 30, 1, 1, 17, 14],
  '-': [0, 0, 0, 14, 0, 0, 0],
};

type Dot = readonly [x: number, y: number];

const STEP = 9;

/** Vị trí từng drone khi xếp thành chữ, tâm ở gốc. */
export function digitDots(text: string): Dot[] {
  const left = -((text.length * 6 - 1) * STEP) / 2;
  return [...text].flatMap((char, i) =>
    (DIGITS[char] ?? []).flatMap((row, r) =>
      [16, 8, 4, 2, 1].flatMap((bit, c): Dot[] =>
        row & bit ? [[left + (i * 6 + c + 0.5) * STEP, (r - 3) * STEP]] : [],
      ),
    ),
  );
}

/** Drone xếp thành viền ngôi sao năm cánh. */
export function starDots(r: number): Dot[] {
  const corners = flagStar(r)
    .slice(1, -1)
    .split('L')
    .map((p) => p.split(' ').map(Number));
  return corners.flatMap(([x = 0, y = 0], i) => {
    const [nx = 0, ny = 0] = corners[(i + 1) % corners.length] ?? [];
    return [0, 1, 2, 3].map((k): Dot => [x + ((nx - x) * k) / 4, y + ((ny - y) * k) / 4]);
  });
}
