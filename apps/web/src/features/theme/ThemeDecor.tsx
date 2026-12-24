import { memo } from 'react';
import { Outlet } from 'react-router';
import type { BackdropProps } from './theme-types';
import { THEMES } from './themes';
import { useApplyTheme, useTheme } from './use-theme';

/** Gốc của mọi route: áp theme cho cả trang, kể cả phòng thi. */
export function ThemeRoot() {
  useApplyTheme();
  return <Outlet />;
}

/**
 * Nền trang trí nằm sau nội dung. Phần tử cha cần `relative isolate` và có màu nền; `fixed` thì nền
 * đứng yên khi cuộn trang. Trang có thanh nút dính đáy thì nền dừng ở trên thanh đó (`--stage-dock`,
 * xem StagePage). `memo` vì cảnh vẽ có hàng trăm hình, không được tính lại theo từng nhịp đồng hồ.
 */
export const ThemeBackdrop = memo(function ThemeBackdrop({
  variant = 'full',
  openSky,
  fixed = false,
}: Partial<BackdropProps> & { fixed?: boolean }) {
  const Backdrop = THEMES[useTheme()].decor?.Backdrop;
  if (!Backdrop) return null;
  return (
    <div
      aria-hidden="true"
      data-testid="theme-backdrop"
      className={`pointer-events-none inset-x-0 top-0 bottom-(--stage-dock,0px) -z-10 overflow-hidden ${
        fixed ? 'fixed' : 'absolute'
      }`}
    >
      <Backdrop variant={variant} openSky={openSky} />
    </div>
  );
});

/** Khoảng trống cuối trang cho cảnh vẽ của nền `full` (cảnh cao h-32, từ sm h-40). */
export function ThemeSceneSpace() {
  if (!THEMES[useTheme()].decor?.hasScene) return null;
  return <div aria-hidden="true" className="h-24 shrink-0 sm:h-28" />;
}

/** Dải trang trí treo dưới header; header cần có `relative` hoặc `sticky`. */
export const ThemeHeaderTrim = memo(function ThemeHeaderTrim() {
  const HeaderTrim = THEMES[useTheme()].decor?.HeaderTrim;
  if (!HeaderTrim) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none">
      <HeaderTrim />
    </div>
  );
});

/** Chi tiết gắn vào tên ứng dụng; phần tử cha cần `relative`. */
export function ThemeLogoMark() {
  const LogoMark = THEMES[useTheme()].decor?.LogoMark;
  if (!LogoMark) return null;
  return (
    <span aria-hidden="true" className="pointer-events-none">
      <LogoMark />
    </span>
  );
}

/**
 * Hình cuối menu bên trái, chỉ khi màn hình đủ cao để không đẩy các mục menu. Cắt phần nhô ra khi hình
 * lắc lư, nếu không thanh cuộn của menu sẽ lúc hiện lúc tắt.
 */
export const ThemeMenuArt = memo(function ThemeMenuArt() {
  const MenuArt = THEMES[useTheme()].decor?.MenuArt;
  if (!MenuArt) return null;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none -mx-4 mt-auto -mb-5 hidden shrink-0 overflow-clip lg:[@media(min-height:700px)]:block"
    >
      <MenuArt />
    </div>
  );
});
