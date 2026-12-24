import type { ReactNode } from 'react';
import { type ActorProps, type Box, Gradient, Piece, Place } from './rig';
import { type Blob, blobs, rays, star, starFacets } from './trungthu-shapes';

/** Cảnh vật và lồng đèn của theme Trung thu, tất cả tự vẽ; đứng trên gốc (0, 0). */

type Stops = readonly (readonly [offset: number, color: string, opacity?: number])[];

const two = (from: string, to: string): Stops => [
  [0, from],
  [1, to],
];

const VERTICAL: Record<string, Stops> = {
  red: two('#ff6b57', '#c9243a'),
  pink: two('#ff9ccb', '#d9468f'),
  yellow: two('#ffe07a', '#f2a227'),
  teal: two('#4fd0b5', '#1d8a82'),
  blue: two('#6fa8ff', '#3459c4'),
  gold: two('#ffeea6', '#efa51e'),
  skin: two('#ffe6cc', '#f9c09a'),
  white: two('#ffffff', '#dfe3f5'),
  cream: two('#fffbe6', '#f5dc95'),
  brown: two('#b98055', '#7d4b30'),
  wood: two('#c07a44', '#7e4626'),
  roof: two('#e2703f', '#9c3427'),
  plaster: two('#fff6dc', '#f0d7a6'),
  lacquer: two('#e8483f', '#9c1c30'),
  cake: two('#f7bd62', '#c97722'),
  leaf: two('#93dc6c', '#2f9552'),
  lotus: two('#ffd3e6', '#f26fae'),
  water: two('#6fb8f2', '#2a63b8'),
  stone: two('#cdd3ea', '#8891b8'),
  melon: two('#4fb35c', '#1f7440'),
  cloud: two('#ffffff', '#c9d6fb'),
  'sky-amber': two('#f58a3c', '#ffe08a'),
  'sky-rose': two('#ee5f7a', '#ffc98a'),
};

const ACROSS: Record<string, Stops> = {
  trunk: two('#b07f58', '#69422f'),
  lantern: [
    [0, '#ff8f5c'],
    [0.5, '#f4473f'],
    [1, '#b81f3a'],
  ],
};

const ROUND: Record<string, Stops> = {
  banyan: [
    [0, '#8edc74'],
    [0.55, '#3fae5c'],
    [1, '#1f7f52'],
  ],
  'banyan-back': two('#3a9a5a', '#17624a'),
  carp: [
    [0, '#ffb547'],
    [0.6, '#fb6a35'],
    [1, '#dc3338'],
  ],
  rabbit: two('#ffffff', '#d5dcf4'),
  pomelo: [
    [0, '#fffce6'],
    [0.6, '#fdebaa'],
    [1, '#e9c768'],
  ],
  moon: [
    [0, '#fffbe0'],
    [0.6, '#ffe89b'],
    [1, '#ffcf62'],
  ],
  persimmon: two('#ffb04a', '#e8601f'),
};

/** Màu chuyển dùng chung; đặt một lần ở đầu mỗi nền, không đặt trong phần tử `display: none`. */
export function ArtDefs() {
  return (
    <svg className="absolute size-0">
      <defs>
        {Object.entries(VERTICAL).map(([id, stops]) => (
          <Gradient key={id} id={`trungthu-${id}`} stops={stops} />
        ))}
        {Object.entries(ACROSS).map(([id, stops]) => (
          <Gradient key={id} id={`trungthu-${id}`} flat stops={stops} />
        ))}
        {Object.entries(ROUND).map(([id, stops]) => (
          <Gradient key={id} id={`trungthu-${id}`} radial stops={stops} />
        ))}
        <radialGradient id="trungthu-halo">
          <stop offset="0" stopColor="#ffe9a0" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#ffc65c" stopOpacity="0.4" />
          <stop offset="1" stopColor="#ffb040" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

export interface ArtProps {
  x?: number;
  y?: number;
  s?: number;
  turn?: number;
}

const at = ({ x = 0, y = 0, s = 1, turn = 0 }: ArtProps) =>
  `translate(${x} ${y})${turn ? ` rotate(${turn})` : ''} scale(${s})`;

function Tassel({ y, color = '#ffd45c' }: { y: number; color?: string }) {
  return (
    <>
      <path d={`M0 ${y}v4`} stroke={color} strokeWidth="1.6" />
      <circle cy={y + 5} r="2.6" fill={color} />
      <path d={`M-2.6 ${y + 6}h5.2l1.2 11q-3.8 2-7.6 0z`} fill={color} />
    </>
  );
}

/** Đèn ông sao giấy kính: ngôi sao gấp cạnh trong vòng tre viền tua màu. */
function StarLantern() {
  return (
    <>
      <Tassel y={56} color="#ff9ccb" />
      <g transform="translate(0 30)">
        <path d={rays(30, 24, 29, 3, 0)} stroke="#ff7fb8" strokeWidth="3" />
        <path d={rays(30, 24, 29, 3, 1)} stroke="#6fdc8c" strokeWidth="3" />
        <path d={rays(30, 24, 29, 3, 2)} stroke="#ffd95c" strokeWidth="3" />
        <circle r="23.5" fill="#fff3b8" opacity="0.5" />
        <circle r="23.5" fill="none" stroke="#f7b92f" strokeWidth="2.6" />
        <path d={starFacets(23, 9.4, 1)} fill="#f43b3f" />
        <path d={starFacets(23, 9.4, -1)} fill="#ff7a5c" />
        <path
          d={star(23, 9.4)}
          fill="none"
          stroke="#ffe07a"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle r="5.8" fill="url(#trungthu-gold)" />
        <circle cx="-1.6" cy="-1.6" r="1.9" fill="#fff" opacity="0.85" />
      </g>
    </>
  );
}

/** Đèn cá chép, đầu hướng sang phải. */
function CarpLantern() {
  return (
    <>
      <g transform="translate(2 0)">
        <Tassel y={46} />
      </g>
      <path
        d="M-17 28Q-28 8-42 9-46 14-37 21-41 27-37 34-47 42-42 47-28 47-17 30z"
        fill="url(#trungthu-yellow)"
      />
      <path
        d="M-22 26-39 13M-22 28-36 27M-22 30-39 43"
        stroke="#e2791f"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M-12 14Q-6 2 12 4 16 10 14 16z" fill="url(#trungthu-yellow)" />
      <path d="M30 28Q22 9 2 9-16 10-22 27-16 45 2 46 22 46 30 28z" fill="url(#trungthu-carp)" />
      <path d="M26 36Q14 47-2 45.5-14 44-19 35-4 41 8 38 18 34 26 36z" fill="#fff0b8" />
      <path
        d="M-12 18q5 5 0 10M-4 14q6 6 0 12M-4 27q6 6 0 12M-12 29q5 4 1 9M4 20q5 6 0 12"
        fill="none"
        stroke="#fff0b8"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M2 34q-6 10-14 10 0-8 6-13z" fill="url(#trungthu-yellow)" />
      <circle cx="18" cy="22" r="6" fill="#fff" />
      <circle cx="19.4" cy="22.5" r="3.6" fill="#2b1a2e" />
      <circle cx="18" cy="21" r="1.4" fill="#fff" />
      <path
        d="M29 30q-5 4-9 1"
        fill="none"
        stroke="#9c1c30"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="13" cy="31" r="2.8" fill="#ff8f9c" opacity="0.8" />
    </>
  );
}

/** Đèn thỏ trắng. */
function RabbitLantern() {
  return (
    <>
      <Tassel y={50} color="#ff7a5c" />
      <path d="M-4 18Q-19 6-16-3-8-8-3 15zM4 18Q19 6 16-3 8-8 3 15z" fill="url(#trungthu-white)" />
      <path d="M-6 14Q-14 6-13 1-8 0-6 14zM6 14Q14 6 13 1 8 0 6 14z" fill="#ff9ccb" />
      <path d="M-21 32Q-22 12 0 12T21 32Q20 51 0 51T-21 32z" fill="url(#trungthu-rabbit)" />
      <circle cx="-7.5" cy="29" r="3.2" fill="#d9304a" />
      <circle cx="7.5" cy="29" r="3.2" fill="#d9304a" />
      <circle cx="-8.5" cy="27.8" r="1.1" fill="#fff" />
      <circle cx="6.5" cy="27.8" r="1.1" fill="#fff" />
      <circle cx="-13.5" cy="35.5" r="3.6" fill="#ffa9c4" opacity="0.8" />
      <circle cx="13.5" cy="35.5" r="3.6" fill="#ffa9c4" opacity="0.8" />
      <path d="M-2 34h4l-2 2.4z" fill="#f0568f" />
      <path
        d="M0 36q-1 3.6-4.6 3M0 36q1 3.6 4.6 3"
        fill="none"
        stroke="#7d5a78"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path d="M0 47-10 43V53zM0 47 10 43V53z" fill="#f4473f" />
      <circle cy="48" r="2.8" fill="#ffd45c" />
    </>
  );
}

/** Đèn bươm bướm. */
function ButterflyLantern() {
  const wing = (
    <>
      <path d="M2 28Q10 4 28 5 37 9 33 22 28 33 2 32z" fill="url(#trungthu-pink)" />
      <path d="M2 31Q22 32 26 42 25 53 14 51 4 47 2 34z" fill="url(#trungthu-yellow)" />
      <path d="M8 27Q14 12 26 11 30 16 26 22 20 28 8 28z" fill="#ffe6f2" opacity="0.75" />
      <circle cx="23" cy="17" r="3.6" fill="#4f8dff" />
      <circle cx="16" cy="42" r="3.6" fill="#f4473f" />
    </>
  );
  return (
    <>
      <Tassel y={48} color="#6fdc8c" />
      {wing}
      <g transform="scale(-1 1)">{wing}</g>
      <path
        d="M-1 18Q-3 8-8 6M1 18Q3 8 8 6"
        fill="none"
        stroke="#7d4b30"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M-4 20a4 5 0 0 1 8 0L3.4 46Q0 50-3.4 46z" fill="#7d4b30" />
      <path d="M-3.7 27h7.4M-3.5 34h7M-3.4 41h6.8" stroke="#ffd45c" strokeWidth="2" />
    </>
  );
}

const PLEATS: Record<string, readonly [string, string]> = {
  red: ['#ff5a4a', '#ffd45c'],
  green: ['#3fc27e', '#fff0a8'],
  blue: ['#5c96ff', '#ffd9ee'],
  orange: ['#ff9a3d', '#fff0a8'],
};

/** Đèn xếp giấy tròn. */
function PleatedLantern({ color = 'red' }: { color?: string }) {
  const [base = '', stripe = ''] = PLEATS[color] ?? [];
  return (
    <>
      <Tassel y={46} />
      <ellipse cy="25" rx="21" ry="20" fill={base} />
      <path
        d="M-13 9.5Q-23 25-13 40.5L-6 44Q-13 25-6 6zM13 9.5Q23 25 13 40.5L6 44Q13 25 6 6z"
        fill={stripe}
        opacity="0.85"
      />
      <ellipse cy="25" rx="8" ry="14" fill="#fff6c8" opacity="0.65" />
      <path d="M-8 3H8L7 7.5H-7zM-8 47H8L7 42.5H-7z" fill="url(#trungthu-gold)" />
    </>
  );
}

export type LanternKind = 'star' | 'carp' | 'rabbit' | 'butterfly' | 'pleated';

/** Lồng đèn treo xuống từ gốc (0, 0), cao chừng 75. */
export function Lantern({
  kind,
  color,
  glow = true,
  ...place
}: ArtProps & { kind: LanternKind; color?: string; glow?: boolean }) {
  return (
    <g transform={at(place)}>
      {glow && <circle cy="29" r="50" fill="url(#trungthu-halo)" opacity="0.8" />}
      <path d="M0-1V6" stroke="#ffe6a3" strokeWidth="1.4" />
      {kind === 'star' && <StarLantern />}
      {kind === 'carp' && <CarpLantern />}
      {kind === 'rabbit' && <RabbitLantern />}
      {kind === 'butterfly' && <ButterflyLantern />}
      {kind === 'pleated' && <PleatedLantern color={color} />}
    </g>
  );
}

/** Bánh nướng nhìn nghiêng từ trên, mặt in hoa. */
export function Mooncake({ white = false, ...place }: ArtProps & { white?: boolean }) {
  const line = white ? '#e8b9c9' : '#a85a17';
  const petals = Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4;
    return [
      Math.round(Math.cos(a) * 15.5 * 10) / 10,
      Math.round(Math.sin(a) * 7 * 10) / 10,
    ] as const;
  });
  return (
    <g transform={at(place)}>
      <path
        d="M-22-14V-6Q-20 1-13 0-8 4-2 2 4 4 9 1 17 2 19-3 23-5 22-14z"
        fill={white ? '#e9d3d8' : '#b5661b'}
      />
      {petals.map(([x, y]) => (
        <ellipse
          key={`${x},${y}`}
          cx={x}
          cy={y - 14}
          rx="7.6"
          ry="4"
          fill={white ? '#fff7f4' : 'url(#trungthu-cake)'}
        />
      ))}
      <ellipse cy="-14" rx="18" ry="8" fill={white ? '#fffaf6' : '#f2b257'} />
      <ellipse cy="-14" rx="13" ry="5.4" fill="none" stroke={line} strokeWidth="1.4" />
      <path
        d="M0-14q-4-4 0-5 4 1 0 5 5-3 8-1 1 2-8 1 6 1 5 3.4-2 1.6-5-3.4-3 5-5 3.4-1-2.4 5-3.4-9 1-8-1 3-2 8 1z"
        fill={line}
        opacity="0.75"
      />
      <ellipse cy="-14" rx="3.2" ry="1.7" fill={white ? '#f7a8c4' : '#ffe07a'} />
    </g>
  );
}

const GRAPES: readonly Blob[] = [
  [-7, -20, 4.6],
  [1, -21, 4.6],
  [9, -20, 4.6],
  [-4, -13, 4.6],
  [5, -13, 4.6],
  [1, -6, 4.6],
];

/** Mâm cỗ trông trăng trên chiếu hoa: bánh nướng, bánh dẻo, chuối, hồng, nho, dưa hấu tỉa. */
export function Feast(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <path d="M-104 0-84-16H84L104 0 98 6H-98z" fill="#e8483f" />
      <path d="M-94-1-78-13H78L94-1z" fill="#ffd77a" />
      <path
        d="M-70-13-82-1M-46-13-54-1M-23-13-27-1M0-13V-1M23-13 27-1M46-13 54-1M70-13 82-1"
        stroke="#e8483f"
        strokeWidth="2.4"
        opacity="0.75"
      />
      <path d="M-48-26-54-3H-45L-38-26zM48-26 54-3H45L38-26z" fill="#8c1a2c" />
      <path d="M-66-34Q-64-22-40-22H40Q64-22 66-34z" fill="url(#trungthu-lacquer)" />
      <ellipse cy="-35" rx="67" ry="11" fill="#f2564a" />
      <ellipse cy="-35.5" rx="60" ry="8.4" fill="#ffcf62" />
      <ellipse cy="-35.5" rx="57" ry="7.4" fill="#fff0c4" />

      <path d="M-50-37Q-58-58-47-70L-42-72-40-66Q-46-56-38-38z" fill="url(#trungthu-yellow)" />
      <path d="M-42-37Q-48-60-40-71L-36-70Q-37-55-28-38z" fill="#ffd95c" />
      <path d="M-34-37Q-38-58-37-71H-33Q-27-56-19-40z" fill="url(#trungthu-yellow)" />
      <path d="M-46-70-35-73-32-69-43-66z" fill="#6f8a2e" />
      <path
        d="M-46-64Q-51-54-45-40M-38-64Q-42-54-35-40"
        fill="none"
        stroke="#d98a1c"
        strokeWidth="1.3"
        opacity="0.7"
      />

      <path d="M10-44Q8-76 30-76T50-44Q40-35 30-35T10-44z" fill="url(#trungthu-melon)" />
      <path
        d="M11-52 17-60 21-52 26-62 31-52 36-62 40-52 45-60 49.5-52Q50-46 48-42 40-35 30-35T12-42Q10-46 11-52z"
        fill="#fff3ea"
      />
      <path
        d="M14-50 18-56 22-49 26-58 31-49 36-58 40-49 44-56 47-50Q47-45 45-42 39-37 30-37T15-42Q14-46 14-50z"
        fill="#ff5468"
      />
      <path
        d="M21-46v3M28-47v3M35-46v3M41-46v3M25-41v2M32-41v2M38-41v2"
        stroke="#4a1626"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M20-73q2 4 0 8M30-76v9M40-73q-2 4 0 8"
        stroke="#175a34"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />

      <Mooncake x={-6} y={-49} s={0.72} white />
      <Mooncake x={-16} y={-34} s={0.8} />
      <Mooncake x={8} y={-31} s={0.8} />
      <circle cx="-44" cy="-37" r="8" fill="url(#trungthu-persimmon)" />
      <path d="M-49-44q5 3 10 0-3-3-5-1-2-2-5 1z" fill="#4c9a3f" />
      <circle cx="-31" cy="-33.5" r="7.4" fill="url(#trungthu-persimmon)" />
      <path d="M-35.6-40q4.6 3 9.2 0-3-3-4.6-1-1.6-2-4.6 1z" fill="#4c9a3f" />
      <g transform="translate(42 -26) scale(0.86)">
        <path d={blobs(GRAPES)} fill="#8a52d6" />
        {GRAPES.map(([x, y]) => (
          <circle key={`${x},${y}`} cx={x - 1.5} cy={y - 1.5} r="1.4" fill="#e2cbff" />
        ))}
        <path d="M1-24q5-6 11-4-2 6-11 4z" fill="#4c9a3f" />
      </g>
    </g>
  );
}

/** Đình làng mái cong, cột sơn đỏ, đèn lồng treo hiên. */
export function Communal(place: ArtProps) {
  const columns = [-90, -54, -20, 20, 54, 90];
  return (
    <g transform={at(place)}>
      <path d="M-118-10H118L124 2H-124z" fill="url(#trungthu-stone)" />
      <path d="M-104-18H104V-10H-104z" fill="#b9c0de" />
      <path d="M-94-66H94V-18H-94z" fill="#7a2a2c" />
      <path
        d="M-86-58H-58V-18H-86zM-50-58H-24V-18H-50zM24-58H50V-18H24zM58-58H86V-18H58z"
        fill="url(#trungthu-wood)"
      />
      <path d="M-16-58H16V-18H-16z" fill="#ffd77a" />
      <path
        d="M-82-52h20v14h-20zM-47-52h20v14h-20zM27-52h20v14h-20zM62-52h20v14h-20z"
        fill="#ffe08a"
      />
      <path
        d="M-72-52v14M-37-52v14M37-52v14M72-52v14M-82-45h20M-47-45h20M27-45h20M62-45h20"
        stroke="#8a4a2a"
        strokeWidth="1.8"
      />
      <path d="M-9-18V-34Q0-46 9-34V-18z" fill="#c9243a" />
      <path d={star(5, 2.1, 0, -29)} fill="#ffe07a" />
      {columns.map((x) => (
        <g key={x}>
          <path d={`M${x - 4.5}-66h9V-18h-9z`} fill="url(#trungthu-red)" />
          <path d={`M${x - 6.5}-20h13v5h-13z`} fill="url(#trungthu-stone)" />
        </g>
      ))}
      <path
        d="M-142-92Q-118-70-98-84L-74-124H74L98-84Q118-70 142-92 138-62 112-60H-112Q-138-62-142-92z"
        fill="url(#trungthu-roof)"
      />
      <path
        d="M-60-122-76-62M-38-122-48-62M-16-122-19-62M16-122 19-62M38-122 48-62M60-122 76-62M-82-106H82M-96-88H96M-116-74H116"
        stroke="#7a2420"
        strokeWidth="1.8"
        opacity="0.45"
      />
      <path
        d="M-140-90Q-134-64-111-61H111Q134-64 140-90"
        fill="none"
        stroke="#ffd45c"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M-78-130H78V-122H-78z" fill="#8c2a26" />
      <path
        d="M-78-130Q-92-132-90-146-82-140-70-138L-62-130zM78-130Q92-132 90-146 82-140 70-138L62-130z"
        fill="url(#trungthu-gold)"
      />
      <circle cy="-139" r="10" fill="url(#trungthu-gold)" />
      <path d="M-12-131q-10-1-14-9 8 2 13 0M12-131q10-1 14-9-8 2-13 0" fill="#ffb93a" />
      {[-37, 37].map((x) => (
        <Lantern key={x} kind="pleated" x={x} y={-62} s={0.38} />
      ))}
      <Lantern kind="star" y={-64} s={0.4} />
    </g>
  );
}

const AWNING = [-72, -48, -24, 0, 24, 48];

/** Sạp bán đồ chơi: mái sọc, lồng đèn treo kín, mặt nạ giấy bồi và trống ếch trên quầy. */
export function ToyStall(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <path d="M-68-104h7V0h-7zM61-104h7V0h-7z" fill="url(#trungthu-wood)" />
      <path d="M-62-100H62V-40H-62z" fill="#5a2c3a" />
      <path d="M-74-42H74V-32H-74z" fill="url(#trungthu-wood)" />
      <path d="M-70-32H70V0H-70z" fill="url(#trungthu-red)" />
      <path d="M-70-32H70V-27H-70z" fill="#7d1a2c" opacity="0.4" />
      {[-48, -16, 16, 48].map((x, i) => (
        <path key={x} d={star(9, 3.8, x, -14)} fill={i % 2 ? '#ffe9a0' : '#ffd45c'} />
      ))}
      <Lantern kind="star" x={-44} y={-90} s={0.5} glow={false} />
      <Lantern kind="rabbit" x={-15} y={-88} s={0.48} glow={false} />
      <Lantern kind="butterfly" x={16} y={-89} s={0.5} glow={false} />
      <Lantern kind="carp" x={46} y={-89} s={0.46} glow={false} />
      <g transform="translate(-46 -45)">
        <circle cy="-8" r="10" fill="#ffa53d" />
        <circle cx="-8" cy="-16" r="3.6" fill="#ffa53d" />
        <circle cx="8" cy="-16" r="3.6" fill="#ffa53d" />
        <path
          d="M-3-17v4M0-17.5V-12M3-17v4M-9.5-8h4M9.5-8h-4"
          stroke="#5a2c1c"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <ellipse cy="-4" rx="5" ry="3.6" fill="#fff6dc" />
        <path d="M-5.6-10.5h3M5.6-10.5h-3M-1.5-6h3" stroke="#2b1a2e" strokeWidth="2.2" />
      </g>
      <g transform="translate(-20 -43)">
        <path d="M-12-3Q-12-15 0-15T12-3z" fill="url(#trungthu-red)" />
        <ellipse cy="-15" rx="12" ry="4" fill="#fff6dc" />
        <path d="M-6-18 6-22M4-13 14-20" stroke="#d99a4e" strokeWidth="2" strokeLinecap="round" />
      </g>
      <g transform="translate(10 -44)">
        <circle cy="-9" r="10" fill="#ffd9c2" />
        <path d="M-10-10Q-8-20 0-20T10-10Q0-14-10-10z" fill="#2f2233" />
        <circle cx="-5.5" cy="-6" r="2.6" fill="#ff7f8e" />
        <circle cx="5.5" cy="-6" r="2.6" fill="#ff7f8e" />
        <path
          d="M-6-9.5q2-2 4 0M2-9.5q2-2 4 0M-3.5-4.5q3.5 3.6 7 0"
          fill="none"
          stroke="#2b1a2e"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>
      <g transform="translate(42 -43)">
        <path d="M-1.5 0H1.5V-20H-1.5z" fill="#d99a4e" />
        <path
          d="M0-22 0-35Q9-33 0-22 13-22 11-13 4-13 0-22 0-9-9-11-9-18 0-22-13-22-11-31-4-31 0-22z"
          fill="#4f8dff"
        />
        <circle cy="-22" r="2.8" fill="#ffd45c" />
      </g>
      {AWNING.map((x, i) => (
        <path
          key={x}
          d={`M${x * 0.86}-126H${(x + 24) * 0.86}L${(x + 24) * 1.1}-100q0 11-${13.2} 11-${13.2} 0-${13.2}-11z`}
          fill={i % 2 ? '#fff6dc' : '#ffb62e'}
        />
      ))}
      <path d="M-64-130H64V-123H-64z" fill="url(#trungthu-wood)" />
    </g>
  );
}

const CROWN: { back: readonly Blob[]; front: readonly Blob[]; light: readonly Blob[] } = {
  back: [
    [-84, -104, 26],
    [-54, -92, 26],
    [-20, -94, 28],
    [18, -94, 28],
    [54, -92, 26],
    [84, -106, 25],
    [-60, -132, 34],
    [62, -132, 33],
    [0, -128, 48],
  ],
  front: [
    [-72, -118, 25],
    [-48, -108, 22],
    [-16, -112, 25],
    [20, -110, 24],
    [50, -110, 23],
    [74, -122, 24],
    [-52, -142, 28],
    [54, -144, 27],
    [-20, -154, 29],
    [18, -156, 28],
    [0, -132, 36],
  ],
  light: [
    [-50, -148, 15],
    [-20, -162, 16],
    [14, -166, 14],
    [-72, -122, 11],
    [44, -154, 11],
  ],
};

/** Tán lá đa xum xuê, tâm ở khoảng (0, -128). */
export function BanyanCrown() {
  return (
    <>
      <path d={blobs(CROWN.back)} fill="url(#trungthu-banyan-back)" />
      <path d={blobs(CROWN.front)} fill="url(#trungthu-banyan)" />
      <path d={blobs(CROWN.light)} fill="#c4f08a" opacity="0.45" />
      <path
        d="M-64-114q4 6 8 0 4 6 8 0M-30-128q4 6 8 0 4 6 8 0M8-120q4 6 8 0 4 6 8 0M42-124q4 6 8 0 4 6 8 0M-46-150q4 6 8 0 4 6 8 0M0-152q4 6 8 0 4 6 8 0M32-148q4 6 8 0 4 6 8 0M-90-110q4 6 8 0 4 6 8 0M66-108q4 6 8 0 4 6 8 0M-12-104q4 6 8 0 4 6 8 0"
        fill="none"
        stroke="#17624a"
        strokeWidth="2.6"
        strokeLinecap="round"
        opacity="0.55"
      />
    </>
  );
}

const BANYAN_BOX: Box = [-114, -188, 228, 192];

/** Cây đa đầu làng, rễ buông; `children` là phần treo dưới cành (xích đu). */
export function PlacedBanyan({ children, ...props }: ActorProps & { children?: ReactNode }) {
  const box = BANYAN_BOX;
  return (
    <Place {...props} box={box} className={props.className}>
      <Piece box={box}>
        <path
          d="M-46 2Q-26-4-24-30-22-64-50-90L-40-98Q-20-84-8-66-6-84-12-104L10-106Q8-84 12-66 26-84 62-94L68-86Q30-66 26-34 26-6 48 2 32 4 22-4 14 4 4-2-8 6-16-2-28 6-46 2z"
          fill="url(#trungthu-trunk)"
        />
        <path
          d="M-10-6Q-14-36-10-58M4-8Q0-34 4-60M15-10Q12-34 18-54"
          fill="none"
          stroke="#53301f"
          strokeWidth="2.6"
          strokeLinecap="round"
          opacity="0.55"
        />
        <path
          d="M-36-88Q-40-66-37-48M-44-90Q-50-70-48-60M-28-80Q-30-62-28-54"
          fill="none"
          stroke="#8a5a3c"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </Piece>
      {children}
      <Piece box={box} pivot={[0, -80]} className="theme-rock trungthu-crown">
        <BanyanCrown />
      </Piece>
    </Place>
  );
}

const BANANA_BOX: Box = [-62, -132, 124, 136];

const BANANA_LEAF = 'M0 0Q8-34 40-46 56-46 62-30 46-32 34-22 14-12 0 0z';

const BANANA_LEAVES = [
  { x: 0, y: -74, turn: -66, s: 0.95, back: true },
  { x: 0, y: -74, turn: -112, s: 0.86, back: true },
  { x: 2, y: -74, turn: 6, s: 0.88, back: true },
  { x: -1, y: -72, turn: -36, s: 0.94 },
  { x: 0, y: -70, turn: 22, s: 0.7 },
  { x: 1, y: -70, turn: -4, s: 0.8, mirror: true },
] as const;

/** Bụi chuối, tàu lá đung đưa. */
export function PlacedBanana({ flip = false, ...props }: ActorProps & { flip?: boolean }) {
  const box = BANANA_BOX;
  const leaf = (back: boolean) => (
    <g transform={flip ? 'scale(-1 1)' : undefined}>
      {BANANA_LEAVES.filter((l) => 'back' in l === back).map(({ x, y, turn, s, ...l }) => (
        <g
          key={turn}
          transform={`translate(${x} ${y}) scale(${'mirror' in l ? -s : s} ${s}) rotate(${turn})`}
        >
          <path d={BANANA_LEAF} fill={back ? '#2b8a50' : 'url(#trungthu-leaf)'} />
          <path
            d="M2-2Q14-26 56-38M14-16 18-32M24-24 32-40M22-22 36-22M34-30 46-28"
            fill="none"
            stroke={back ? '#1f6b40' : '#d6f29a'}
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.7"
          />
        </g>
      ))}
    </g>
  );
  return (
    <Place {...props} box={box} className={props.className}>
      <Piece box={box} pivot={[0, -20]} className="theme-rock trungthu-sway">
        {leaf(true)}
      </Piece>
      <Piece box={box}>
        <path d="M-9 2Q-7-40-5-78H6Q8-40 10 2z" fill="#9cc65c" />
        <path d="M-9 2Q-7-40-5-78H0Q-3-40-2 2z" fill="#7dac48" />
        <path d="M-9 0q10-26 13-54M10-4Q8-24 3-40" fill="none" stroke="#5f8f38" strokeWidth="1.8" />
        <path d="M-22 3q4-14 8-18 0 8 4 14 3-8 8-12 0 10 4 16z" fill="#4fb35c" />
      </Piece>
      <Piece box={box} pivot={[0, -40]} className="theme-rock trungthu-sway" delay={-3.3}>
        {leaf(false)}
      </Piece>
    </Place>
  );
}

/** Lá sen nổi trên mặt ao. */
export function LotusLeaf(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <path d="M-22 0Q-22-8 0-8T22 0 4 8L1 1-6 8Q-22 7-22 0z" fill="url(#trungthu-leaf)" />
      <path
        d="M1 1-14-4M1 1 0-7M1 1 14-4M1 1 17 3M1 1-16 4"
        stroke="#2b7d48"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.7"
      />
    </g>
  );
}

/** Bông sen và búp sen mọc cao cạnh ao. */
export function LotusStems(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <path
        d="M0 0Q-6-20 0-42M14 0Q18-14 14-28M-14 0Q-20-14-18-26"
        fill="none"
        stroke="#3a9a5a"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path d="M-36-28Q-20-38-2-28-8-20-19-21-30-20-36-28z" fill="url(#trungthu-leaf)" />
      <path
        d="M0-40Q-18-42-18-56-10-54-6-50-8-60 0-68 8-60 6-50 10-54 18-56 18-42 0-40z"
        fill="url(#trungthu-lotus)"
      />
      <path d="M0-40Q-8-52 0-64 8-52 0-40z" fill="#ffe3ef" />
      <path d="M14-26Q7-34 14-44 21-34 14-26z" fill="url(#trungthu-lotus)" />
    </g>
  );
}

const LAMP_BOX: Box = [-34, -44, 68, 56];

/** Hoa đăng: bông sen giấy có nến, bập bềnh trên nước. */
export function PlacedLotusLamp(props: ActorProps) {
  const box = LAMP_BOX;
  return (
    <Place {...props} box={box} className={`theme-rock trungthu-float ${props.className ?? ''}`}>
      <Piece box={box} pivot={[0, -14]} className="trungthu-glow">
        <circle cy="-15" r="30" fill="url(#trungthu-halo)" />
      </Piece>
      <Piece box={box}>
        <ellipse cy="4" rx="22" ry="3" fill="#ffe08a" opacity="0.45" />
        <path d="M-2.5-26h5V-8h-5z" fill="#fff7ea" />
        <path d="M0-38Q5-30 0-26-5-30 0-38z" fill="#ffb62e" />
        <path
          d="M0 4Q-24 4-24-14-14-13-9-7-13-18-6-25 1-18 1-6 6-18 11-22 14-14 9-6 14-13 24-14 24 4 0 4z"
          fill="url(#trungthu-lotus)"
        />
        <path d="M0 4Q-11-4-9-17 0-12 0 0 0-12 9-17 11-4 0 4z" fill="#ffe3ef" />
      </Piece>
    </Place>
  );
}

const CAROUSEL_BOX: Box = [-34, -112, 68, 116];

/** Đèn kéo quân: thân đèn sáng, bóng thỏ, cá, sao và trăng chạy vòng quanh. */
export function PlacedCarousel(props: ActorProps) {
  const box = CAROUSEL_BOX;
  const shades = (
    <>
      <path d="M-14-46Q-16-58-10-60-8-56-9-51-5-58 0-57-2-50-6-47 2-46 3-39L3-34H-13Q-17-38-14-46z" />
      <path d="M22-46Q30-55 40-49L48-54Q46-46 48-39L40-44Q30-38 22-46z" />
      <path d={star(9, 3.8, 66, -46)} />
      <path d="M94-56a10 10 0 1 0 5 18 12 12 0 0 1-5-18z" />
    </>
  );
  return (
    <Place {...props} box={box} className={props.className}>
      <Piece box={box} pivot={[0, -46]} className="trungthu-glow">
        <circle cy="-46" r="54" fill="url(#trungthu-halo)" opacity="0.9" />
      </Piece>
      <Piece box={box}>
        <path d="M-24-74H24V-20H-24z" fill="#ffe08a" />
        <path d="M-10-74H10V-20H-10z" fill="#fff6c8" />
      </Piece>
      {/* Bóng hình chạy ngang trong khung cửa đèn; khung cắt bằng `overflow: hidden` của thẻ div. */}
      <div
        className="absolute overflow-hidden"
        style={{ left: '14.7%', top: '32.7%', width: '70.6%', height: '46.6%' }}
      >
        <svg viewBox="-24 -74 48 54" className="trungthu-shades size-full overflow-visible">
          <g fill="#b8402f">
            {shades}
            <g transform="translate(110 0)">{shades}</g>
          </g>
        </svg>
      </div>
      <Piece box={box}>
        <path
          d="M-26-76h4v58h-4zM22-76h4v58h-4zM-9.5-76h2.6v58h-2.6zM7-76h2.6v58H7z"
          fill="url(#trungthu-red)"
        />
        <path d="M-32-74Q-22-78-17-92H17Q22-78 32-74V-70H-32z" fill="url(#trungthu-red)" />
        <path d="M-32-72H32" stroke="#ffd45c" strokeWidth="3" strokeLinecap="round" />
        <path d="M-13-92H13L8-99H-8z" fill="url(#trungthu-gold)" />
        <circle cy="-103" r="4.6" fill="#f4473f" />
        <path d="M-29-22H29V-14H-29z" fill="url(#trungthu-gold)" />
        <path d="M-24-14h6L-22 2h-6zM24-14h-6L22 2h6z" fill="url(#trungthu-red)" />
        <path d="M-30-70v10M30-70v10" stroke="#ffd45c" strokeWidth="2.4" strokeLinecap="round" />
      </Piece>
    </Place>
  );
}

/** Hòn đá và cụm cỏ. */
export function Rock(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <path d="M-30 4Q-34-14-14-20 6-27 22-15 34-6 30 4z" fill="url(#trungthu-stone)" />
      <path
        d="M-20-10q10-8 22-5"
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.5"
      />
    </g>
  );
}

/** Mây tròn, dưới đáy phẳng. */
export function Cloud({ fill, shade }: { fill: string; shade: string }) {
  return (
    <svg viewBox="0 0 200 74" className="w-full">
      <path
        d="M14 66a14 14 0 0 1 2-27 24 24 0 0 1 38-14 31 31 0 0 1 56-4 25 25 0 0 1 38 15 20 20 0 0 1 36 12 9.5 9.5 0 0 1 2 18z"
        fill={fill}
      />
      <path
        d="M40 54q8 8 18 0M84 50q10 9 22 0M132 54q8 7 17 0"
        fill="none"
        stroke={shade}
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Đèn trời bằng giấy, lửa hắt sáng từ dưới lên. */
export function SkyLantern({ tone }: { tone: 'amber' | 'rose' }) {
  return (
    <svg viewBox="-36 -44 72 88" className="w-full overflow-visible">
      <circle cy="4" r="42" fill="url(#trungthu-halo)" opacity="0.7" />
      <path
        d="M-17 24Q-27-8-20-20-12-31 0-31T20-20Q27-8 17 24z"
        fill={`url(#trungthu-sky-${tone})`}
      />
      <path
        d="M-6 24Q-11-8-7-30M6 24Q11-8 7-30"
        fill="none"
        stroke="#fff"
        strokeWidth="1.6"
        opacity="0.5"
      />
      <ellipse cy="24" rx="17" ry="4" fill="#b8481f" />
      <path d="M0 14Q6 21 0 27-6 21 0 14z" fill="#fffbe0" />
    </svg>
  );
}

/** Hộp bánh trung thu treo dưới chiếc dù lá sen. */
export function CakeParachute() {
  return (
    <>
      <path d="M-38 26-13 68M-14 30-7 68M14 30 7 68M38 26 13 68" stroke="#e2b26a" strokeWidth="2" />
      <path
        d="M-42 28Q-40 0 0-4 40 0 42 28 34 22 28 30 20 24 14 32 6 26 0 33-6 26-14 32-20 24-28 30-34 22-42 28z"
        fill="url(#trungthu-leaf)"
      />
      <path
        d="M0-3Q-20 6-28 29M0-3Q-8 10-14 31M0-3V32M0-3Q8 10 14 31M0-3Q20 6 28 29"
        fill="none"
        stroke="#1f7f52"
        strokeWidth="1.6"
        opacity="0.6"
      />
      <path d="M-22 66H22V96Q22 100 18 100H-18Q-22 100-22 96z" fill="url(#trungthu-red)" />
      <path d="M-25 64H25V73H-25z" fill="#ff7a5c" />
      <circle cy="85" r="9.5" fill="url(#trungthu-gold)" />
      <path
        d="M-4.5 89Q-6 83-2 82-3 77-1 76 1 78 .6 81 3 77 4.5 78 4 82 2.5 83 6 86 4 89z"
        fill="#c9243a"
      />
    </>
  );
}

/** Bóng cau ở xa, cũng dùng cho phong nền tối. */
export function PalmShadow({ x = 0, y = 0, s = 1, fill }: ArtProps & { fill: string }) {
  return (
    <g transform={at({ x, y, s })} fill={fill}>
      <path d="M-3 2Q-1-60-2-120H3Q4-60 4 2z" />
      {[-160, -128, -92, -52, -20, 12].map((turn) => (
        <path
          key={turn}
          d="M0 0Q18-14 40-6 46 0 50 12 42 6 36 6 38 10 38 14 30 6 24 5 25 9 24 12 12 2 0 0z"
          transform={`translate(0 -118) rotate(${turn})${Math.abs(turn) > 90 ? ' scale(1 -1)' : ''}`}
        />
      ))}
    </g>
  );
}
