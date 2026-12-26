import type { Box } from './rig';

/** Khung và nét vẽ dùng chung giữa các tệp của theme Giỗ Tổ Hùng Vương. */

export const FOLK_BOX: Box = [-46, -122, 92, 128];

/** Kiệu lễ, đòn kiệu dài hai bên. */
export const PALANQUIN_BOX: Box = [-110, -128, 220, 132];

/** Voi chín ngà, đi sang trái. */
export const ELEPHANT_BOX: Box = [-104, -166, 200, 170];
/** Ngựa chín hồng mao, đi sang trái. */
export const HORSE_BOX: Box = [-84, -130, 168, 134];
/** Gà chín cựa, đi sang trái. */
export const ROOSTER_BOX: Box = [-50, -92, 100, 96];

/** Thánh Gióng cưỡi ngựa sắt, bay sang phải. */
export const GIONG_BOX: Box = [-170, -136, 330, 216];

/** Thuyền Đông Sơn, mũi thuyền hướng sang phải. */
export const BOAT_BOX: Box = [-190, -104, 380, 116];

/** Chim Lạc bay sang phải. */
export const LAC_BOX: Box = [-56, -44, 112, 80];

export const EGGS_BOX: Box = [-84, -92, 168, 98];
export const DRUM_BOX: Box = [-104, -124, 208, 130];
export const PALM_BOX: Box = [-50, -136, 100, 140];
export const DUEL_BOX: Box = [-110, -170, 220, 176];

const round = (n: number) => Math.round(n * 10) / 10;

const polar = (r: number, degrees: number) => {
  const a = ((degrees - 90) * Math.PI) / 180;
  return `${round(r * Math.cos(a))} ${round(r * Math.sin(a))}`;
};

/** Ngôi sao `points` cánh giữa mặt trống đồng. */
export const drumStar = (points: number, outer: number, inner: number) =>
  `M${Array.from({ length: points * 2 }, (_, i) => polar(i % 2 ? inner : outer, (i * 180) / points)).join('L')}z`;

/** Vành răng cưa trên mặt trống. */
export const teeth = (count: number, from: number, to: number) =>
  Array.from({ length: count }, (_, i) => {
    const step = 360 / count;
    return `M${polar(from, i * step - step * 0.4)}L${polar(to, i * step)}L${polar(from, i * step + step * 0.4)}z`;
  }).join('');

/** Lá cọ xòe hình quạt, cuống ở gốc, đỉnh hướng lên. */
export const palmFan = (r: number) =>
  `M0 0L${Array.from({ length: 15 }, (_, i) => polar(i % 2 ? r * 0.6 : r * (1 - Math.abs(i - 7) * 0.02), -84 + i * 12)).join('L')}z`;

/** Hình chim Lạc giản lược trên mặt trống, đầu hướng sang phải. */
export const LAC_GLYPH = 'M15-1L5-3Q3-7-3-7L2-3-5-3-12-9-9-2-17 0-9 2-12 7-3 3 3 3z';

/** Mép răng cưa của cờ hội. */
export const flagTeeth = (size: number, step: number) => {
  const n = Math.round(size / step);
  const side = (dx: number, dy: number, nx: number, ny: number) =>
    Array.from(
      { length: n },
      () =>
        `l${round(dx / 2 + nx)} ${round(dy / 2 + ny)}l${round(dx / 2 - nx)} ${round(dy / 2 - ny)}`,
    ).join('');
  const k = step * 0.6;
  return `M0 0${side(step, 0, 0, -k)}${side(0, step, k, 0)}${side(-step, 0, 0, k)}z`;
};
