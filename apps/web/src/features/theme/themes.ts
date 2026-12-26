import { UI_THEMES, type UiTheme } from '@olympia/shared';
import * as christmas from './christmas';
import * as halloween from './halloween';
import * as hungvuong from './hungvuong';
import * as ninja from './ninja';
import * as pirate from './pirate';
import * as quockhanh from './quockhanh';
import * as tet from './tet';
import type { ThemeDecor } from './theme-types';
import * as thongnhat from './thongnhat';
import * as trungthu from './trungthu';

export interface ThemeDefinition {
  label: string;
  description: string;
  /** Màu dùng cho hình xem trước và thanh trình duyệt; khớp với themes.css. */
  colors: { stage: string; panel: string; accent: string; brand: string };
  decor?: ThemeDecor;
}

/** Các theme của hệ thống (DL-061). Thêm theme: UI_THEMES (shared) → themes.css → khai báo ở đây. */
export const THEMES: Record<UiTheme, ThemeDefinition> = {
  default: {
    label: 'Mặc định',
    description: 'Xanh navy và vàng, không trang trí.',
    colors: { stage: '#0a1a3f', panel: '#13285e', accent: '#f5b82e', brand: '#2547c9' },
  },
  christmas: {
    label: 'Giáng sinh',
    description: 'Xanh thông, tuyết rơi, ông già Noel phát quà, xe tuần lộc và làng tuyết.',
    colors: { stage: '#07261f', panel: '#0f3a30', accent: '#fbcb4a', brand: '#13694a' },
    decor: { ...christmas, hasScene: true, confetti: ['🎁', '❄️', '⭐', '🎄', '🔔'] },
  },
  tet: {
    label: 'Tết Nguyên đán',
    description: 'Đỏ mận và vàng, hoa đào hoa mai rơi, múa lân phát lì xì, rồng bay và pháo hoa.',
    colors: { stage: '#3b0a16', panel: '#571425', accent: '#ffce47', brand: '#a81f2d' },
    decor: { ...tet, hasScene: true, confetti: ['🧧', '🌸', '🏮', '🌼', '🍊'] },
  },
  pirate: {
    label: 'Hải tặc',
    description:
      'Xanh biển và vàng, tàu cướp biển ra khơi, đảo kho báu, bạch tuộc và khinh khí cầu.',
    colors: { stage: '#052635', panel: '#0b3b52', accent: '#ffc94d', brand: '#0b6586' },
    decor: { ...pirate, hasScene: true, confetti: ['💰', '💎', '⚓', '🦜', '🏴‍☠️'] },
  },
  ninja: {
    label: 'Ninja',
    description:
      'Tím đêm trăng và vàng, ninja chạy trên mái tung bom khói, sư phụ ngồi thiền, lá phong bay.',
    colors: { stage: '#1e1140', panel: '#311f60', accent: '#ffc857', brand: '#5f3dab' },
    decor: { ...ninja, hasScene: true, confetti: ['🥷', '🍁', '📜', '🎋', '⭐'] },
  },
  trungthu: {
    label: 'Trung thu',
    description:
      'Xanh đêm rằm và cam đèn lồng, đám rước đèn trên đê, thỏ ngọc giã bánh, chị Hằng và chú Cuội.',
    colors: { stage: '#111c52', panel: '#1c2b74', accent: '#ffc247', brand: '#b5480e' },
    decor: { ...trungthu, hasScene: true, confetti: ['🏮', '🥮', '🌕', '🐇', '⭐'] },
  },
  halloween: {
    label: 'Halloween',
    description:
      'Tím sẫm và cam bí ngô, bé hóa trang và con ma rượt nhau, phù thủy khuấy vạc, quái vật nhảy múa.',
    colors: { stage: '#1f0d2b', panel: '#341a46', accent: '#ffa03c', brand: '#8a2a86' },
    decor: { ...halloween, hasScene: true, confetti: ['🎃', '👻', '🍬', '🦇', '🍭'] },
  },
  quockhanh: {
    label: 'Quốc khánh',
    description:
      'Đỏ cờ và vàng sao, đoàn diễu hành và xe hoa dưới cột cờ, phi đội kéo khói, trực thăng kéo cờ.',
    colors: { stage: '#560909', panel: '#761010', accent: '#ffdf2e', brand: '#c0181c' },
    decor: { ...quockhanh, hasScene: true, confetti: ['⭐', '🎉', '🕊️', '🎈', '🎆'] },
  },
  thongnhat: {
    label: '30/4 - 1/5',
    description:
      'Xanh công nhân và vàng nắng, tàu Thống Nhất chạy vào Dinh Độc Lập, người lao động đủ nghề, màn drone.',
    colors: { stage: '#07305e', panel: '#0b4480', accent: '#ffd02e', brand: '#0b5cad' },
    decor: { ...thongnhat, hasScene: true, confetti: ['👷', '⚙️', '🌾', '🕊️', '⭐'] },
  },
  hungvuong: {
    label: 'Giỗ Tổ Hùng Vương',
    description:
      'Nâu đồng và vàng, đền Hùng trên núi Nghĩa Lĩnh, đoàn rước kiệu, voi chín ngà, Thánh Gióng và chim Lạc.',
    colors: { stage: '#3d200c', panel: '#5a3214', accent: '#ffc94a', brand: '#945010' },
    decor: { ...hungvuong, hasScene: true, confetti: ['🐘', '🐓', '🍉', '🥚', '🪶'] },
  },
};

export const THEME_LIST = UI_THEMES.map((id) => ({ id, ...THEMES[id] }));
