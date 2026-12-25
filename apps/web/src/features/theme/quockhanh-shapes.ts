import type { Box } from './rig';
import { star } from './trungthu-shapes';

/** Khung và nét vẽ dùng chung giữa các tệp của theme Quốc khánh. */

export const KID_BOX: Box = [-46, -122, 92, 128];

/** Bố công kênh bé trên vai. */
export const DAD_BOX: Box = [-56, -200, 112, 206];

/** Xe hoa, đầu xe hướng sang phải. */
export const FLOAT_BOX: Box = [-150, -146, 300, 152];

/** Ba máy bay bay đội hình, mũi hướng sang phải, vệt khói kéo dài về bên trái. */
export const JETS_BOX: Box = [-300, -84, 384, 168];

/** Trực thăng bay sang trái, lá cờ treo bên dưới. */
export const COPTER_BOX: Box = [-80, -66, 190, 206];

export const DIVER_BOX: Box = [-60, -132, 120, 190];

export const DOVE_BOX: Box = [-40, -34, 80, 60];

/** Cờ Tổ quốc: rộng 3, cao 2; ngôi sao có bán kính bằng 1/5 bề ngang. */
export const FLAG = { width: 150, height: 100, red: '#da251d', star: '#ffeb00' } as const;

/** Ngôi sao năm cánh đúng tỉ lệ trên quốc kỳ. */
export const flagStar = (r: number, x = 0, y = 0) => star(r, r * 0.382, x, y);
