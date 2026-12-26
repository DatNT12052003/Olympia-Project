/** Các chấm tròn `[x, y, bán kính]` trong một ô, dùng làm `background-image`. */
export function dots(color: string, points: readonly (readonly [number, number, number])[]) {
  return points
    .map(
      ([x, y, r]) =>
        `radial-gradient(circle at ${x}px ${y}px, ${color} ${r}px, transparent ${r + 0.8}px)`,
    )
    .join(', ');
}

/** Đổi SVG thành `background-image`. */
export function svgImage(svg: string): string {
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
