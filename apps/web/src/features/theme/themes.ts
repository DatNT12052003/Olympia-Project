import { UI_THEMES, type UiTheme } from '@olympia/shared';
import * as christmas from './christmas';
import type { ThemeDecor } from './theme-types';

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
};

export const THEME_LIST = UI_THEMES.map((id) => ({ id, ...THEMES[id] }));
