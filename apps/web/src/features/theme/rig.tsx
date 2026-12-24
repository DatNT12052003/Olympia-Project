import type { CSSProperties, ReactNode } from 'react';

/**
 * Ghép hình cử động từ nhiều mảnh: mỗi mảnh là một phần tử riêng xếp chồng trong cùng một khung nên
 * trình duyệt di chuyển bằng GPU, không phải vẽ lại. Đừng gắn animation vào thẻ nằm BÊN TRONG một
 * <svg>: cách đó làm điện thoại yếu phải vẽ lại liên tục. Hạn chế `clipPath`; nếu cần thì đặt id bằng
 * `useId`, vì id trùng với bản nằm trong phần tử `display: none` làm khuôn cắt mất tác dụng.
 */

/** Khung tọa độ `[x, y, rộng, cao]` như `viewBox` của SVG. */
export type Box = readonly [x: number, y: number, w: number, h: number];

const FILL = 'absolute inset-0 size-full';

const pivotStyle = ([x, y, w, h]: Box, [px, py]: readonly [number, number]): CSSProperties => ({
  transformOrigin: `${((px - x) / w) * 100}% ${((py - y) / h) * 100}%`,
});

interface PieceProps {
  box: Box;
  /** Khớp xoay, theo tọa độ của khung. */
  pivot?: readonly [number, number];
  className?: string;
  /** Giây; số âm để các hình không cử động cùng nhịp. */
  delay?: number;
  children: ReactNode;
}

const pieceStyle = ({ box, pivot, delay }: PieceProps): CSSProperties => ({
  ...(pivot && pivotStyle(box, pivot)),
  ...(delay !== undefined && { animationDelay: `${delay}s` }),
});

/** Một mảnh vẽ bằng SVG. */
export function Piece(props: PieceProps) {
  const { box, className = '', children } = props;
  return (
    <svg
      viewBox={box.join(' ')}
      className={`${FILL} overflow-visible ${className}`}
      style={pieceStyle(props)}
    >
      {children}
    </svg>
  );
}

/** Nhóm nhiều mảnh cử động cùng nhau. */
export function PieceGroup(props: PieceProps) {
  return (
    <div className={`${FILL} ${props.className ?? ''}`} style={pieceStyle(props)}>
      {props.children}
    </div>
  );
}

/** Đặt một hình có khung `box` vào cảnh `scene`: gốc (0, 0) của hình trùng điểm (x, y) của cảnh. */
export function Place({
  scene,
  box,
  x,
  y,
  s = 1,
  className = '',
  delay,
  children,
}: PieceProps & { scene: Box; x: number; y: number; s?: number }) {
  const [sx, sy, sw, sh] = scene;
  const [bx, by, bw, bh] = box;
  return (
    <div
      className={`absolute ${className}`}
      style={{
        left: `${((x + bx * s - sx) / sw) * 100}%`,
        top: `${((y + by * s - sy) / sh) * 100}%`,
        width: `${((bw * s) / sw) * 100}%`,
        height: `${((bh * s) / sh) * 100}%`,
        ...pieceStyle({ box, pivot: [0, 0], delay, children }),
      }}
    >
      {children}
    </div>
  );
}

/** Vị trí của một nhân vật trong cảnh. */
export interface ActorProps {
  scene: Box;
  x: number;
  y: number;
  s?: number;
  delay?: number;
  className?: string;
}

/** Màu chuyển khai báo trong `ArtDefs` của từng theme. */
export function Gradient({
  id,
  stops,
  radial = false,
  flat = false,
}: {
  id: string;
  stops: readonly (readonly [offset: number, color: string, opacity?: number])[];
  radial?: boolean;
  /** Chuyển màu theo chiều ngang. */
  flat?: boolean;
}) {
  const content = stops.map(([offset, color, opacity]) => (
    <stop key={offset} offset={offset} stopColor={color} stopOpacity={opacity} />
  ));
  if (radial) {
    return (
      <radialGradient id={id} cx="0.36" cy="0.3" r="0.8">
        {content}
      </radialGradient>
    );
  }
  return (
    <linearGradient id={id} x1="0" y1="0" x2={flat ? 1 : 0} y2={flat ? 0 : 1}>
      {content}
    </linearGradient>
  );
}

/** Dải đồi hoặc mặt đất chuyển màu từ trên xuống. */
export function Slope({ id, colors, d }: { id: string; colors: [string, string]; d: string }) {
  return (
    <>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={colors[0]} />
        <stop offset="1" stopColor={colors[1]} />
      </linearGradient>
      <path d={d} fill={`url(#${id})`} />
    </>
  );
}
