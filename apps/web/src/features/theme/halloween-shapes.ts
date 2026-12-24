import type { Box } from './rig';

/** Khung và nét vẽ dùng chung giữa các tệp của theme Halloween. */

/** Bé hóa trang, cân hai bên để quay đầu tại chỗ. */
export const KID_BOX: Box = [-46, -122, 92, 128];

export const GHOST_BOX: Box = [-46, -104, 92, 110];

/** Phù thủy cưỡi chổi, đầu chổi hướng sang phải. */
export const BROOM_BOX: Box = [-124, -122, 248, 168];

/** Ba con dơi khiêng xe bí ngô. */
export const COACH_BOX: Box = [-100, -112, 200, 196];

export const BAT_BOX: Box = [-46, -26, 92, 52];

export type PumpkinFace = 'grin' | 'happy' | 'oh' | 'wink';

/** Mắt và miệng khoét trên quả bí, theo tọa độ của `Pumpkin`. */
export const PUMPKIN_FACES: Record<PumpkinFace, string> = {
  grin: 'M-19-26-12-37-5-26Q-12-23-19-26zM5-26 12-37 19-26Q12-23 5-26zM-20-18Q-12-13-9-13L-8-9-3-12Q0-11.5 3-12L8-9 9-13Q12-13 20-18 15-3 0-3T-20-18z',
  happy:
    'M-18-27Q-17-37-11-37T-5-27Q-11-31-18-27zM5-27Q5-37 11-37T18-27Q11-31 5-27zM-17-19Q0-13 17-19 13-4 0-4T-17-19z',
  oh: 'M-17-30a5.5 6.5 0 1 0 11 0a5.5 6.5 0 1 0-11 0zM6-30a5.5 6.5 0 1 0 11 0a5.5 6.5 0 1 0-11 0zM-7-12a7 7 0 1 0 14 0a7 7 0 1 0-14 0z',
  wink: 'M-19-26-12-37-5-26Q-12-23-19-26zM5-29Q12-36 19-29L18-26Q12-31 6-26zM-18-19Q0-14 18-19 16-6 5-4L4-9H-1L-2-4Q-14-5-18-19z',
};

/** Bụi cỏ dại. */
export const weed = (x: number, y: number) =>
  `M${x - 12} ${y}q1-10-5-14 9 2 10 11 0-13 5-19 3 8 3 18 3-9 11-11-6 5-6 15z`;
