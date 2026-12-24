import type { ComponentType } from 'react';

/**
 * Kiểu nền trang trí:
 * - `full`: nền sân khấu ngoài lúc thi (vào phòng, sảnh chờ, đăng nhập, xem kết quả);
 * - `quiet`: đang thi – phong cảnh tối đứng yên và vài hạt mờ, không có nhân vật cử động;
 * - `canvas`: nền sáng của trang chủ, có cảnh vẽ;
 * - `page`: nền sáng của các trang quản lý – chỉ vài hạt mờ để không rối bảng và biểu mẫu.
 */
export type BackdropVariant = 'full' | 'quiet' | 'canvas' | 'page';

export interface BackdropProps {
  variant: BackdropVariant;
  /** Nền `full` có khoảng trời trống ở giữa: đủ chỗ cho hình lớn bay ngang mà không bị thẻ, nút che vụn. */
  openSky?: boolean;
}

/** Phần trang trí của một theme; mọi hình đều nằm sau nội dung hoặc ở mép, không nhận chuột. */
export interface ThemeDecor {
  Backdrop: ComponentType<BackdropProps>;
  /** Nền `full` có cảnh vẽ ở mép dưới: trang chừa chỗ để chữ không đè lên cảnh. */
  hasScene?: boolean;
  /** Dải trang trí treo dưới header. */
  HeaderTrim?: ComponentType;
  /** Chi tiết nhỏ gắn vào tên ứng dụng. */
  LogoMark?: ComponentType;
  /** Hình ở cuối menu bên trái (màn hình lớn). */
  MenuArt?: ComponentType;
  /** Biểu tượng rơi cùng pháo giấy khi hết trận và khi trả lời đúng. */
  confetti?: readonly string[];
}
