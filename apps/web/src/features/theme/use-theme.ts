import { DEFAULT_UI_THEME, UI_THEMES, type UiTheme } from '@olympia/shared';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useSyncExternalStore } from 'react';
import { publicSettingsQuery } from '../system/use-public-settings';
import { THEMES } from './themes';

const STORAGE_KEY = 'olympia.theme';

/** Theme của lần mở trước: dùng ngay khi tải trang để không nháy màu mặc định. */
function rememberedTheme(): UiTheme {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return UI_THEMES.find((theme) => theme === saved) ?? DEFAULT_UI_THEME;
  } catch {
    return DEFAULT_UI_THEME;
  }
}

function rememberTheme(theme: UiTheme): void {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Trình duyệt chặn lưu trữ: lần sau tải trang chỉ nháy màu mặc định một chút.
  }
}

function paint(theme: UiTheme): void {
  document.documentElement.dataset.theme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', THEMES[theme].colors.stage);
}

/** Gọi trước khi render lần đầu. */
export function initTheme(): void {
  paint(rememberedTheme());
}

// Theme Super Admin đang xem thử, chỉ trong tab này.
let preview: UiTheme | null = null;
const listeners = new Set<() => void>();

export function previewTheme(theme: UiTheme | null): void {
  if (preview === theme) return;
  preview = theme;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Theme đang hiển thị: bản xem thử, rồi tới cấu hình hệ thống, rồi tới theme đã nhớ. */
export function useTheme(): UiTheme {
  const previewed = useSyncExternalStore(subscribe, () => preview);
  const { data } = useQuery(publicSettingsQuery);
  return previewed ?? data?.theme ?? rememberedTheme();
}

/** Áp theme lên cả trang; đặt một lần ở gốc của các route. */
export function useApplyTheme(): void {
  const theme = useTheme();
  const saved = useQuery(publicSettingsQuery).data?.theme;
  useEffect(() => paint(theme), [theme]);
  useEffect(() => {
    if (saved) rememberTheme(saved);
  }, [saved]);
}
