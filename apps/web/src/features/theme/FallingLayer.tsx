import type { CSSProperties } from 'react';

/**
 * Một lớp hạt rơi (tuyết, lá, cánh hoa): một nền lặp ô vuông trượt xuống đúng một ô. Cả lớp chỉ là
 * một phần tử nên điện thoại yếu vẫn chạy mượt. Người bật giảm chuyển động thấy hạt đứng yên.
 */
export function FallingLayer({
  image,
  tile,
  seconds,
  opacity,
}: {
  /** Giá trị `background-image`, vẽ trong ô `tile` × `tile` px. */
  image: string;
  tile: number;
  /** Thời gian rơi hết một ô. */
  seconds: number;
  opacity: number;
}) {
  return (
    <div
      className="absolute inset-x-[-14px] bottom-0 animate-theme-fall motion-reduce:animate-none"
      style={
        {
          top: -tile,
          opacity,
          backgroundImage: image,
          backgroundSize: `${tile}px ${tile}px`,
          animationDuration: `${seconds}s`,
          '--theme-tile': `${tile}px`,
        } as CSSProperties
      }
    />
  );
}
