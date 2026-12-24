import { type Box, Piece, PieceGroup, Place } from './rig';

/**
 * Hình vẽ của theme Giáng sinh, mỗi hình đứng trên gốc (0, 0). `Tree`, `Gift`, `Cabin` là hình tĩnh
 * đặt trong <svg>; các hình còn lại ghép từ nhiều mảnh và lấp đầy khung `*_BOX` của mình. Màu
 * chuyển (`url(#xm-…)`) khai báo một lần trong `ArtDefs`.
 */

function Gradient({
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

/**
 * Bảng màu chuyển dùng chung. Thẻ này không được nằm trong phần tử `display: none`, nếu không mọi
 * hình dùng nó sẽ mất màu.
 */
export function ArtDefs() {
  return (
    <svg className="absolute size-0">
      <defs>
        <Gradient
          id="xm-red"
          stops={[
            [0, '#f4555a'],
            [0.55, '#d92f38'],
            [1, '#a81c2b'],
          ]}
        />
        <Gradient
          id="xm-red-side"
          flat
          stops={[
            [0, '#b51f2d'],
            [0.45, '#e8414a'],
            [1, '#c02632'],
          ]}
        />
        <Gradient
          id="xm-gold"
          stops={[
            [0, '#ffe58a'],
            [0.5, '#fbc02d'],
            [1, '#d98c0b'],
          ]}
        />
        <Gradient
          id="xm-fur"
          stops={[
            [0, '#ffffff'],
            [1, '#d3e2ec'],
          ]}
        />
        <Gradient
          id="xm-skin"
          radial
          stops={[
            [0, '#ffe0c7'],
            [1, '#f1b48c'],
          ]}
        />
        <Gradient
          id="xm-boot"
          stops={[
            [0, '#4a4f5e'],
            [1, '#1b1e28'],
          ]}
        />
        <Gradient
          id="xm-sack"
          radial
          stops={[
            [0, '#d9a066'],
            [0.6, '#b0713c'],
            [1, '#7c4a22'],
          ]}
        />
        <Gradient
          id="xm-snowball"
          radial
          stops={[
            [0, '#ffffff'],
            [0.6, '#eaf4fa'],
            [1, '#b4cfe0'],
          ]}
        />
        <Gradient
          id="xm-leaf"
          flat
          stops={[
            [0, '#4aa873'],
            [0.5, '#25835a'],
            [1, '#125640'],
          ]}
        />
        <Gradient
          id="xm-pine"
          flat
          stops={[
            [0, '#3b8d74'],
            [0.5, '#1f6a5a'],
            [1, '#0f4746'],
          ]}
        />
        <Gradient
          id="xm-pine-soft"
          flat
          stops={[
            [0, '#8fc7b1'],
            [0.5, '#67ab95'],
            [1, '#4b8f80'],
          ]}
        />
        <Gradient
          id="xm-wood"
          stops={[
            [0, '#a8683c'],
            [1, '#6b3b20'],
          ]}
        />
        <Gradient
          id="xm-coat"
          stops={[
            [0, '#cc8b57'],
            [0.6, '#ad6c3d'],
            [1, '#8a4f2a'],
          ]}
        />
        <Gradient
          id="xm-green"
          stops={[
            [0, '#4cc07f'],
            [1, '#1d7c50'],
          ]}
        />
        <Gradient
          id="xm-blue"
          stops={[
            [0, '#6cc0f5'],
            [1, '#2674b8'],
          ]}
        />
        <Gradient
          id="xm-purple"
          stops={[
            [0, '#b78bf0'],
            [1, '#6f42b8'],
          ]}
        />
        <Gradient
          id="xm-window"
          stops={[
            [0, '#fff3b0'],
            [1, '#ffb52e'],
          ]}
        />
        <Gradient
          id="xm-glow"
          radial
          stops={[
            [0, '#ffe9a3', 0.9],
            [1, '#ffd35c', 0],
          ]}
        />
        <radialGradient id="xm-halo">
          <stop offset="0" stopColor="#ffe9a3" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ffd35c" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

/** Một tầng lá: đỉnh nhọn, mép dưới lượn sóng. */
function tierPath(top: number, bottom: number, w: number, waves = 4) {
  const step = (w * 2) / waves;
  let d = `M0 ${top}Q${w * 0.3} ${top + (bottom - top) * 0.62} ${w} ${bottom}`;
  for (let i = 0; i < waves; i++) {
    const x = w - step * i;
    d += `Q${x - step / 2} ${bottom + 8} ${x - step} ${bottom + (i === waves - 1 ? 0 : 1.5)}`;
  }
  return `${d}Q${-w * 0.3} ${top + (bottom - top) * 0.62} 0 ${top}z`;
}

/** Tuyết phủ trên một tầng lá, mép dưới chảy xuống không đều. */
function snowPath(top: number, bottom: number, w: number, reach = 0.56) {
  const y = top + (bottom - top) * reach;
  const e = w * reach * 0.72;
  return `M0 ${top - 2}Q${e * 0.42} ${top + (y - top) * 0.55} ${e} ${y}q${-e * 0.16} 5 ${-e * 0.38} -1q${-e * 0.2} 11 ${-e * 0.5} 1.5q${-e * 0.24} 6 ${-e * 0.44} -0.5q${-e * 0.2} 9 ${-e * 0.42} 0q${-e * 0.14} 4 ${-e * 0.26} 0Q${-e * 0.42} ${top + (y - top) * 0.55} 0 ${top - 2}z`;
}

const TIERS = [
  [-58, -10, 38],
  [-84, -36, 31],
  [-108, -63, 23],
] as const;

export function Tree({
  x = 0,
  y = 0,
  s = 1,
  tone = 'url(#xm-pine)',
  snow = '#eef7fb',
}: {
  x?: number;
  y?: number;
  s?: number;
  tone?: string;
  /** `null`: chỉ có bóng cây, dùng cho rừng ở xa. */
  snow?: string | null;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-5-12h10l1 14H-6z" fill={snow ? 'url(#xm-wood)' : tone} />
      {TIERS.map(([top, bottom, w]) => (
        <g key={top}>
          <path d={tierPath(top, bottom, w)} fill={tone} />
          {snow && <path d={snowPath(top, bottom, w)} fill={snow} />}
        </g>
      ))}
    </g>
  );
}

const NOEL_TIERS = [
  [-78, -12, 55],
  [-106, -44, 46],
  [-128, -74, 35],
  [-146, -102, 23],
] as const;

const BAUBLES = [
  [-6, -112, '#ff5a60'],
  [8, -106, '#5bb8ff'],
  [-17, -85, '#ffc93c'],
  [3, -80, '#ff5a60'],
  [20, -84, '#c792ff'],
  [-29, -56, '#5bb8ff'],
  [-10, -52, '#ffc93c'],
  [12, -51, '#ff5a60'],
  [31, -55, '#ffc93c'],
  [-41, -22, '#ff5a60'],
  [-22, -18, '#c792ff'],
  [0, -17, '#5bb8ff'],
  [22, -18, '#ffc93c'],
  [41, -22, '#ff5a60'],
] as const;

const NOEL_TREE_BOX: Box = [-60, -172, 120, 178];

/** Cây thông trang trí: ngôi sao, dây kim tuyến, hai nhóm đèn nháy lệch nhau. */
function NoelTree() {
  return (
    <>
      <Piece box={NOEL_TREE_BOX}>
        <path d="M-8-14H8l2 16h-20z" fill="url(#xm-wood)" />
        <path d="M-15-3h30l-3 9h-24z" fill="url(#xm-red-side)" />
        {NOEL_TIERS.map(([top, bottom, w]) => (
          <g key={top}>
            <path d={tierPath(top, bottom, w, 5)} fill="url(#xm-leaf)" />
            <path d={snowPath(top, bottom, w, 0.34)} fill="#f5fbfe" opacity="0.92" />
          </g>
        ))}
        <path
          d="M-15-104Q2-94 17-103M-26-78Q4-60 28-77M-38-47Q4-26 40-46"
          fill="none"
          stroke="url(#xm-gold)"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        <path
          d="M-15-104Q2-94 17-103M-26-78Q4-60 28-77M-38-47Q4-26 40-46"
          fill="none"
          stroke="#fff6cf"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="0.4 5"
        />
        {BAUBLES.map(([x, y, fill]) => (
          <g key={`${x}${y}`}>
            <circle cx={x} cy={y} r="4.4" fill={fill} />
            <path d={`M${x - 3} ${y + 2}a4 4 0 0 0 6 0`} fill="#000" opacity="0.18" />
            <circle cx={x - 1.4} cy={y - 1.6} r="1.3" fill="#fff" opacity="0.9" />
          </g>
        ))}
      </Piece>
      {[0, 1].map((group) => (
        <Piece key={group} box={NOEL_TREE_BOX} className="xmas-bulbs" delay={group * -1.1}>
          {BAUBLES.map(([x, y, fill], i) =>
            i % 2 === group ? (
              <g key={`${x}${y}`}>
                <circle cx={x} cy={y} r="10" fill={fill} opacity="0.22" />
                <circle cx={x} cy={y} r="6.6" fill={fill} opacity="0.4" />
                <circle cx={x} cy={y} r="2.6" fill="#fff" />
              </g>
            ) : null,
          )}
        </Piece>
      ))}
      <Piece box={NOEL_TREE_BOX} pivot={[0, -152]} className="xmas-star">
        <g transform="translate(0 -152)">
          <circle r="24" fill="url(#xm-halo)" />
          <path
            d="M0-14 4-4.6 14-4.2 6.2 2.2 8.8 12 0 6.4-8.8 12-6.2 2.2-14-4.2-4-4.6z"
            fill="url(#xm-gold)"
            stroke="#fff3bf"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </g>
      </Piece>
    </>
  );
}

const GIFT_COLORS = {
  red: ['url(#xm-red)', '#ffd95e'],
  gold: ['url(#xm-gold)', '#d92f38'],
  blue: ['url(#xm-blue)', '#ffffff'],
  green: ['url(#xm-green)', '#ffd95e'],
  purple: ['url(#xm-purple)', '#ffd95e'],
} as const;

export type GiftColor = keyof typeof GIFT_COLORS;

export function Gift({
  x = 0,
  y = 0,
  s = 1,
  color,
}: {
  x?: number;
  y?: number;
  s?: number;
  color: GiftColor;
}) {
  const [box, ribbon] = GIFT_COLORS[color];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-15" y="-23" width="30" height="23" rx="2.5" fill={box} />
      <path d="M5-23h10v20.5a2.5 2.5 0 0 1-2.5 2.5H5z" fill="#000" opacity="0.1" />
      <path d="M-3.4-23h6.8V0h-6.8z" fill={ribbon} />
      <path d="M-15-20h30v3h-30z" fill="#000" opacity="0.16" />
      <rect x="-17.5" y="-28" width="35" height="8.5" rx="2.5" fill={box} />
      <path d="M-15.5-27h31" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" opacity="0.5" />
      <path d="M-3.8-28h7.6v8.5h-7.6z" fill={ribbon} />
      <path
        d="M0-28C-6-40-17-39-15-32-13-27-5-27 0-28zM0-28C6-40 17-39 15-32 13-27 5-27 0-28z"
        fill={ribbon}
      />
      <path
        d="M-3-30q-5-5-8-2.5M3-30q5-5 8-2.5"
        stroke="#000"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
        opacity="0.22"
      />
      <circle cy="-29" r="3.1" fill={ribbon} stroke="#000" strokeOpacity="0.14" />
    </g>
  );
}

/** Nhà gỗ mái phủ tuyết dày, cửa sổ sáng đèn, vòng lá trên cửa. */
export function Cabin({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const lights = ['#ff5a60', '#ffc93c', '#5fd08f', '#5bb8ff'];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cy="4" rx="74" ry="13" fill="url(#xm-halo)" opacity="0.7" />
      <path d="M18-84h15v32H18z" fill="#8d4a3a" />
      <path d="M18-76h15M18-68h15M18-60h15" stroke="#6d3429" strokeWidth="1.4" />
      <path d="M15-86q1-7 10-6 11-1 11 6v3H15z" fill="#f7fcff" />
      <path d="M-39-42h78V3h-78z" fill="url(#xm-wood)" />
      <path
        d="M-39-32h78M-39-22h78M-39-12h78M-39-2h78"
        stroke="#5a2f18"
        strokeWidth="1.5"
        opacity="0.55"
      />
      <path d="M-39-42 0-76l39 34z" fill="#8a5230" />
      <circle cy="-54" r="6" fill="url(#xm-window)" stroke="#5a2f18" strokeWidth="2" />
      {[-24, 24].map((wx) => (
        <g key={wx} transform={`translate(${wx} -22)`}>
          <circle r="17" fill="url(#xm-halo)" opacity="0.55" />
          <rect x="-9" y="-9" width="18" height="18" rx="2" fill="url(#xm-window)" />
          <path d="M0-9V9M-9 0H9" stroke="#6b3b20" strokeWidth="1.8" />
          <rect
            x="-9"
            y="-9"
            width="18"
            height="18"
            rx="2"
            fill="none"
            stroke="#6b3b20"
            strokeWidth="2"
          />
          <path d="M-12 9h24q0 5-5 4-4 3-7 0-4 2-7 0-5 1-5-4z" fill="#f7fcff" />
        </g>
      ))}
      <path d="M-9 3v-26Q-9-33 0-33t9 10V3z" fill="#b22d35" stroke="#5a2f18" strokeWidth="2" />
      <circle cy="-19" r="5" fill="none" stroke="#3f9d68" strokeWidth="3.4" />
      <circle cy="-14" r="1.8" fill="#ffd95e" />
      <circle cx="5.5" cy="-8" r="1.2" fill="#ffd95e" />
      <path
        d="M0-90Q8-89 14-80L52-45q5 6-1 9-6 3-10-3-3 7-9 1-4 5-9-2-4 6-10-1-5 7-13-1-7 8-13 1-5 6-10 1-5 6-9 2-6 6-9-1-4 6-10 3-6-3-1-9l38-35Q-8-89 0-90z"
        transform="translate(0 6)"
        fill="url(#xm-fur)"
      />
      {[-36, -24, -12, 0, 12, 24, 36].map((lx, i) => (
        <circle key={lx} cx={lx} cy={-34 + (i % 2) * 2} r="2" fill={lights[i % 4]} />
      ))}
    </g>
  );
}

const SNOWMAN_BOX: Box = [-48, -122, 96, 126];

/** Người tuyết: vẫy tay, lắc đầu, chớp mắt, thỉnh thoảng mũ nảy lên. */
function Snowman() {
  const arm = {
    stroke: '#7d4f30',
    strokeWidth: 3.4,
    strokeLinecap: 'round',
    fill: 'none',
  } as const;
  const box = SNOWMAN_BOX;
  return (
    <>
      <Piece box={box} pivot={[17, -52]} className="xmas-wave">
        <path d="M17-52 35-64" {...arm} />
        <path d="M33-60q-1-8 5-10 3-7 7-3 5 1 2 8 2 7-5 9-6 2-9-4z" fill="url(#xm-red)" />
        <path d="m31-63 6 8" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" />
      </Piece>
      <Piece box={box}>
        <path d="M-17-52-33-38" {...arm} />
        <path d="M-31-42q-8 1-9 7-6 4-1 7 2 5 8 1 7 0 8-7-1-7-6-8z" fill="url(#xm-red)" />
        <path d="m-35-43 7 7" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" />
        <ellipse cy="0" rx="28" ry="4" fill="#0b3a4a" opacity="0.18" />
        <circle cy="-22" r="25" fill="url(#xm-snowball)" />
        <circle cy="-55" r="19" fill="url(#xm-snowball)" />
        {[-56, -47, -30].map((cy) => (
          <circle key={cy} cy={cy} r="2.2" fill="#2b3340" />
        ))}
      </Piece>
      <PieceGroup box={box} pivot={[0, -68]} className="xmas-snowman-head">
        <Piece box={box}>
          <circle cy="-82" r="16" fill="url(#xm-snowball)" />
          <circle cx="-9" cy="-77" r="3" fill="#ff9d9d" opacity="0.55" />
          <circle cx="10" cy="-77" r="3" fill="#ff9d9d" opacity="0.55" />
          <path
            d="M-6-74q6 6 13 0"
            fill="none"
            stroke="#2b3340"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path d="M0-83q12 0 17 4-7 3-17 2-3-3 0-6z" fill="#ff8a2a" />
          <path d="M1-78q8 1 15-1-7 3-15 2z" fill="#c95a0c" opacity="0.6" />
        </Piece>
        <Piece box={box} pivot={[0, -87]} className="xmas-blink">
          <circle cx="-6" cy="-87" r="2.5" fill="#2b3340" />
          <circle cx="6" cy="-87" r="2.5" fill="#2b3340" />
          <circle cx="-6.8" cy="-88" r="0.8" fill="#fff" />
          <circle cx="5.2" cy="-88" r="0.8" fill="#fff" />
        </Piece>
        <Piece box={box} pivot={[0, -94]} className="xmas-snowman-hat">
          <path d="M-11-119q11-4 22 0l1 24h-24z" fill="url(#xm-boot)" />
          <ellipse cy="-95" rx="18" ry="4.2" fill="#2b2f3c" />
          <path d="M-11.6-103q11 4 23.2 0l.4 6q-12 4-24 0z" fill="url(#xm-red)" />
          <path d="M5-104q-1-7 7-7 0 7-7 7zM5-104q5-5 10 0-5 4-10 0z" fill="#3f9d68" />
          <circle cx="5" cy="-104" r="2.2" fill="#ff5a60" />
        </Piece>
      </PieceGroup>
      <Piece box={box}>
        <path d="M6-66q9 8 7 24l-10 1q1-14-4-23z" fill="url(#xm-red-side)" />
        <path d="M3-46.5l10-1M2.7-51l10-1" stroke="#fff" strokeWidth="2" opacity="0.85" />
        <path d="M-17-71q17 9 34 0 3 4 0 8-17 9-34 0-3-4 0-8z" fill="url(#xm-red)" />
        <path
          d="M-9-67.5l-1 7M0-66v7.5M9-67.5l1 7"
          stroke="#fff"
          strokeWidth="2.2"
          opacity="0.85"
        />
      </Piece>
    </>
  );
}

const SANTA_BOX: Box = [-58, -126, 116, 130];

/** Chân treo ở hông (x, -30). */
function Leg({ x, dark = false }: { x: number; dark?: boolean }) {
  return (
    <g transform={`translate(${x} -30)`}>
      <path d="M-8-4H8l-1 20H-7z" fill="url(#xm-red-side)" />
      <path d="M-7 14H7v9q9 1 10 7 0 2-2 2H-7q-2 0-2-2z" fill="url(#xm-boot)" />
      <path d="M-9 29h26" stroke="#0e1016" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="-9.5" y="11" width="19" height="6.5" rx="3.2" fill="url(#xm-fur)" />
      {dark && <path d="M-9-4H9v18H-9z" fill="#5a0c18" opacity="0.28" />}
    </g>
  );
}

const SACK = (
  <>
    <g transform="translate(-34 -78) rotate(-18) scale(0.62)">
      <Gift color="blue" />
    </g>
    <g transform="translate(-20 -84) rotate(12) scale(0.55)">
      <Gift color="green" />
    </g>
    <path
      d="M-14-82q-10 5-22-1-20 12-20 34 0 21 24 22 24 0 26-22 1-20-8-33z"
      fill="url(#xm-sack)"
    />
    <path d="M-37-84q12 7 24 1l2 6q-14 7-28 0z" fill="#8c5529" />
    <path
      d="M-48-54q3 14 12 18M-24-72q8 10 6 26"
      stroke="#6b3f1d"
      strokeWidth="1.8"
      strokeLinecap="round"
      fill="none"
      opacity="0.45"
    />
    <path
      d="M-44-50l9-3 3 9-9 3z"
      fill="#c9824a"
      stroke="#6b3f1d"
      strokeWidth="1.2"
      strokeDasharray="2 1.6"
    />
  </>
);

const SANTA_BODY = (
  <>
    <path d="M-23-32Q-31-58-13-73 4-82 20-73 37-58 30-32 4-22-23-32z" fill="url(#xm-red-side)" />
    <path d="M9-74q7 20 5 46h-9q3-24-3-46z" fill="url(#xm-fur)" />
    <path d="M-26-46Q4-36 33-46l-.5 8Q4-28-25.5-38z" fill="#23262f" />
    <rect x="2.5" y="-45.5" width="14" height="12" rx="2.6" fill="url(#xm-gold)" />
    <rect x="6" y="-42.5" width="7" height="6" rx="1.2" fill="#23262f" />
    <path
      d="M-25-34q4-2 7 0 4-1 7 2 4-2 8 1 4-2 8 0 4-2 8-1 4-3 7-2 4-3 7-2 5 0 5 5t-5 5q-4 3-8 1-4 3-8 1-4 3-8 0-4 3-8 0-4 2-8-1-4 1-7-2-6-1-3-7z"
      fill="url(#xm-fur)"
    />
  </>
);

const SANTA_HEAD = (
  <g transform="translate(9 -84)">
    <path d="M-16-4q-6 9-2 16-1 9 8 11 4 7 12 4 9 1 11-6 7-4 4-12 3-8-2-13z" fill="url(#xm-fur)" />
    <circle r="15" cy="-3" fill="url(#xm-skin)" />
    <path
      d="M-15-4q-4 8 0 15 3 9 12 10 4 5 9 1 9-2 11-10 3-8-1-16-1 9-8 10-7-3-14 0-8-1-9-10z"
      fill="url(#xm-fur)"
    />
    <circle cx="-6" cy="1" r="3.6" fill="#ff8f86" opacity="0.6" />
    <circle cx="13" cy="1" r="3.2" fill="#ff8f86" opacity="0.6" />
    <path d="M5 8q3 4 6 0z" fill="#8c1f2a" />
    <path
      d="M6 3q-4-3-9 0-3 3-7 2 3 6 9 4 5 0 7-3 3 4 7 3 5 1 7-4-4 0-6-2-4-3-8 0z"
      fill="#fff"
      stroke="#cddbe5"
      strokeWidth="0.8"
    />
    <ellipse cx="6.5" cy="0" rx="4" ry="3.5" fill="#f58a72" />
    <circle cx="5.3" cy="-1.2" r="1.1" fill="#fff" opacity="0.7" />
    <circle cx="0" cy="-5" r="2.2" fill="#2b2430" />
    <circle cx="11.5" cy="-5" r="2.2" fill="#2b2430" />
    <circle cx="-0.7" cy="-5.8" r="0.8" fill="#fff" />
    <circle cx="10.8" cy="-5.8" r="0.8" fill="#fff" />
    <path
      d="M-3.5-9.5q3-2.5 6-.5M9-10q3-2 5.5 0"
      stroke="#fff"
      strokeWidth="2.4"
      strokeLinecap="round"
      fill="none"
    />
  </g>
);

/** Ông già Noel vác bao quà, quay mặt sang phải: hai tư thế chạy và dừng phát quà. */
export function Santa() {
  const box = SANTA_BOX;
  const sleeve = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  return (
    <>
      <Piece box={box}>
        <ellipse cy="1" rx="38" ry="4.5" fill="#0b3a4a" opacity="0.2" />
      </Piece>
      <PieceGroup box={box} pivot={[0, 0]} className="xmas-santa-hop">
        <PieceGroup box={box} className="xmas-pose-run">
          <Piece box={box} pivot={[-7, -30]} className="xmas-leg xmas-leg-back">
            <Leg x={-7} dark />
          </Piece>
          <Piece box={box}>{SACK}</Piece>
          <Piece box={box} pivot={[10, -30]} className="xmas-leg">
            <Leg x={10} />
          </Piece>
          <Piece box={box}>
            {SANTA_BODY}
            <path d="M20-64Q32-54 18-50L-4-64" {...sleeve} stroke="#8f1826" strokeWidth="13" />
            <path d="M20-65Q31-56 18-52L-3-65" {...sleeve} stroke="#e03a44" strokeWidth="10" />
            <path d="m1-68-7 9" stroke="#f4fafd" strokeWidth="6" strokeLinecap="round" />
            <circle cx="-9" cy="-67" r="6" fill="url(#xm-green)" />
          </Piece>
        </PieceGroup>
        <Piece box={box} className="xmas-pose-stand">
          <Leg x={-9} dark />
          {SACK}
          <Leg x={12} />
          {SANTA_BODY}
          <path d="M22-63Q34-66 43-62" {...sleeve} stroke="#8f1826" strokeWidth="13" />
          <path d="M22-64Q34-67 42-63" {...sleeve} stroke="#e03a44" strokeWidth="10" />
          <path d="m44-69-2 11" stroke="#f4fafd" strokeWidth="6" strokeLinecap="round" />
          <circle cx="50" cy="-61" r="6" fill="url(#xm-green)" />
        </Piece>
        <Piece box={box}>{SANTA_HEAD}</Piece>
        <Piece box={box} pivot={[9, -98]} className="xmas-pompom">
          <path d="M-7-96Q-6-116 12-122 26-118 25-97 9-104-7-96z" fill="url(#xm-red)" />
          <path
            d="M12-122Q-12-122-20-104-23-97-21-91q5 1 8-1 0-10 9-15z"
            fill="url(#xm-red-side)"
          />
          <circle cx="-18" cy="-88" r="6.4" fill="url(#xm-snowball)" />
        </Piece>
        <Piece box={box}>
          <path
            d="M-9-101q3-4 7-3 4-4 9-2 5-3 9 0 5-1 8 2 5 0 5 5t-5 5q-4 2-8 0-4 2-9 0-5 2-9 0-4 2-7 0-6-1-5-4t5-3z"
            fill="url(#xm-fur)"
          />
        </Piece>
      </PieceGroup>
    </>
  );
}

const REINDEER_BOX: Box = [-36, -110, 100, 114];

function Reindeer({ lead = false }: { lead?: boolean }) {
  const box = REINDEER_BOX;
  // Chân sau và chân trước cùng bên đá ngược nhịp nhau.
  const leg = (x: number, back: boolean, far: boolean) => (
    <Piece box={box} pivot={[x, -32]} className={`xmas-gallop ${back ? 'xmas-gallop-back' : ''}`}>
      <g transform={`translate(${x} -32)`}>
        <path d="M-4.5-2h9q0 14-2.5 27h-4.5Q-4 12-4.5-2z" fill="url(#xm-coat)" />
        <path d="M-2.8 23h5.3l1.5 7h-8z" fill="#3b261a" />
        {far && <path d="M-4.5-2h9q0 14-2.5 27h-4.5Q-4 12-4.5-2z" fill="#3b1d0c" opacity="0.35" />}
      </g>
    </Piece>
  );
  return (
    <>
      {leg(-14, true, true)}
      {leg(18, false, true)}
      {leg(-8, false, false)}
      {leg(12, true, false)}
      <Piece box={box}>
        <path d="M-24-46q-9-2-9-10 8-2 13 5z" fill="#f7e8d6" />
        <path
          d="M-25-42q0-13 22-14 14 0 22-8l10 8q-2 10-6 16 1 14-9 15h-28q-11-1-11-17z"
          fill="url(#xm-coat)"
        />
        <path d="M12-52 20-74q8-8 18 0L30-46q-8 6-18-6z" fill="url(#xm-coat)" />
        <path
          d="M28-90Q20-96 20-108m1 9-9-4m14 10-6 0"
          stroke="#e9cfa8"
          strokeWidth="3.4"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M37-90q4-8 12-14m-7 7 9 1m-13 1 1-8"
          stroke="#f6e0bd"
          strokeWidth="3.4"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M21-82q-11-7-14 1 5 7 14 5z" fill="url(#xm-coat)" />
        <path d="M20-80q-6-4-9 0 4 3 9 2z" fill="#f3b9a0" />
        <path
          d="M20-78q1-14 15-13 9 1 13 9 11 1 11 9-1 8-13 8-6 3-13 2-13-2-13-15z"
          fill="url(#xm-coat)"
        />
        <path d="M46-80q12-1 13 7-1 7-12 7-7-3-1-14z" fill="#f0d4b4" />
        <circle cx="38" cy="-79" r="3.2" fill="#2b1a12" />
        <circle cx="37" cy="-80.2" r="1.2" fill="#fff" />
        <circle cx="34" cy="-71" r="3" fill="#ff9d8a" opacity="0.5" />
        <path
          d="M46-68q4 2 8-1"
          stroke="#7a4527"
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
        />
        {lead && <circle cx="57" cy="-76" r="12" fill="#ff4b50" opacity="0.28" />}
        <circle cx="57" cy="-76" r={lead ? 5.2 : 3.6} fill={lead ? '#ff3b45' : '#3b261a'} />
        <circle cx="55.5" cy="-77.6" r="1.3" fill="#fff" opacity="0.8" />
        <path d="M13-55q9 9 20 5l2-7Q24-52 16-62z" fill="url(#xm-red)" />
        <circle cx="24" cy="-49" r="4" fill="url(#xm-gold)" />
        <path d="M21.5-48h5" stroke="#9a5f06" strokeWidth="1.2" />
      </Piece>
    </>
  );
}

const SLEIGH_BOX: Box = [0, -112, 330, 116];

const SPARKLES = [
  [10, -34, 1.1],
  [24, -66, 0.7],
  [30, -14, 0.8],
  [4, -58, 0.6],
] as const;

/** Hai chú tuần lộc kéo xe trượt chở quà, chú lùn cầm cương, sao lấp lánh phía sau. */
export function Sleigh() {
  const box = SLEIGH_BOX;
  return (
    <>
      {[0, 1].map((group) => (
        <Piece key={group} box={box} className="xmas-bulbs" delay={group * -1.1}>
          {SPARKLES.map(([x, y, s], i) =>
            i % 2 === group ? (
              <path
                key={x}
                transform={`translate(${x} ${y}) scale(${s})`}
                d="M0-10Q1-1 10 0 1 1 0 10-1 1-10 0-1-1 0-10z"
                fill="#ffe27a"
              />
            ) : null,
          )}
        </Piece>
      ))}
      <Piece box={box}>
        <Gift x={60} y={-34} color="blue" />
        <Gift x={92} y={-36} color="gold" />
        <Gift x={75} y={-56} s={1.05} color="green" />
        <path
          d="M130-48Q190-40 212-52T286-52"
          fill="none"
          stroke="#8a4b1a"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        {/* Chú lùn */}
        <path d="M103-30q-3-26 13-28 17 2 15 28z" fill="url(#xm-green)" />
        <path d="M107-54q10 7 20 0l2 5q-12 8-24 0z" fill="#ffd95e" />
        <path d="M106-72q-12-3-13-11 10 0 15 6z" fill="url(#xm-skin)" />
        <circle cx="118" cy="-69" r="13.5" fill="url(#xm-skin)" />
        <circle cx="115" cy="-70" r="2" fill="#2b2430" />
        <circle cx="125" cy="-70" r="2" fill="#2b2430" />
        <circle cx="114.4" cy="-70.7" r="0.7" fill="#fff" />
        <circle cx="124.4" cy="-70.7" r="0.7" fill="#fff" />
        <circle cx="111" cy="-65" r="2.6" fill="#ff8f86" opacity="0.6" />
        <circle cx="128" cy="-65" r="2.6" fill="#ff8f86" opacity="0.6" />
        <path d="M116-63q4 5 9 0z" fill="#a83240" />
        <circle cx="121" cy="-66.5" r="1.9" fill="#f29a7c" />
        <path d="M104-75q2-22 0-31 24 6 29 31-14-7-29 0z" fill="url(#xm-red)" />
        <path d="M103-73q14-8 31 0l-1-6q-15-7-29 0z" fill="url(#xm-fur)" />
        <circle cx="103" cy="-106" r="5" fill="url(#xm-snowball)" />
        <path d="M118-48 134-49" stroke="#1d7c50" strokeWidth="8.5" strokeLinecap="round" />
        <circle cx="137" cy="-49" r="4.4" fill="url(#xm-skin)" />
        {/* Xe trượt */}
        <path d="M66-14v11m44-11v11" stroke="url(#xm-gold)" strokeWidth="4" strokeLinecap="round" />
        <path
          d="M36-2h108q17 0 17-15 0-7-6-6"
          fill="none"
          stroke="#f5b82e"
          strokeWidth="4.6"
          strokeLinecap="round"
        />
        <path
          d="M38-66q-9-1-9 7 0 7 6 6 2 42 40 43h46q32 0 32-30 0-9 8-10-2-10-12-8-11 3-13 15-2 9-12 9H80Q60-34 57-50 53-66 38-66z"
          fill="url(#xm-red)"
        />
        <path
          d="M39-60q10 1 13 13 5 19 28 19h45q17 0 19-15 1-7 6-9"
          fill="none"
          stroke="url(#xm-gold)"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        <path
          d="M44-34q8 18 32 18h42q14 0 20-8"
          fill="none"
          stroke="#ffd95e"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.8"
        />
        <path
          d="m92-26 2 4 4.5.5-3.3 3 .9 4.5-4.1-2.2-4.1 2.2.9-4.5-3.3-3 4.5-.5z"
          fill="#ffd95e"
        />
      </Piece>
      <Place scene={box} box={REINDEER_BOX} x={200} y={0}>
        <Reindeer />
      </Place>
      <Place scene={box} box={REINDEER_BOX} x={268} y={0}>
        <Reindeer lead />
      </Place>
    </>
  );
}

interface ActorProps {
  scene: Box;
  x: number;
  y: number;
  s?: number;
  delay?: number;
  className?: string;
}

export function PlacedSnowman(props: ActorProps) {
  return (
    <Place {...props} box={SNOWMAN_BOX} className={`xmas-snowman ${props.className ?? ''}`}>
      <Snowman />
    </Place>
  );
}

export function PlacedNoelTree(props: ActorProps) {
  return (
    <Place {...props} box={NOEL_TREE_BOX} className={`xmas-noel-tree ${props.className ?? ''}`}>
      <NoelTree />
    </Place>
  );
}

const TREE_BOX: Box = [-40, -112, 80, 116];

export function PlacedTree({ tone, ...props }: ActorProps & { tone?: string }) {
  return (
    <Place {...props} box={TREE_BOX} className={`xmas-tree ${props.className ?? ''}`}>
      <Piece box={TREE_BOX}>
        <Tree tone={tone} />
      </Piece>
    </Place>
  );
}
