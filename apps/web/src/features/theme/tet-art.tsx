import { type ActorProps, type Box, Gradient, Piece, Place } from './rig';

/**
 * Cảnh vật của theme Tết, mỗi hình đứng trên gốc (0, 0). Hình tĩnh đặt trong <svg>; các hình `Placed*`
 * ghép từ nhiều mảnh cử động. Màu chuyển (`url(#tet-…)`) và bông hoa khai báo một lần trong `ArtDefs`.
 * Nhân vật nằm trong tet-actors.tsx.
 */

type Stops = readonly (readonly [offset: number, color: string])[];
const two = (from: string, to: string): Stops => [
  [0, from],
  [1, to],
];

const VERTICAL: Record<string, Stops> = {
  red: [
    [0, '#ff6152'],
    [0.55, '#e02a35'],
    [1, '#a51729'],
  ],
  gold: [
    [0, '#ffeb9c'],
    [0.5, '#fdc42f'],
    [1, '#da8a0a'],
  ],
  leaf: [
    [0, '#7fcf68'],
    [0.5, '#3f9d4d'],
    [1, '#1f6b3d'],
  ],
  hide: [
    [0, '#ffe88f'],
    [0.35, '#fdc63a'],
    [0.75, '#ef9d1a'],
  ],
  banh: [
    [0, '#5fae52'],
    [1, '#2c6f3c'],
  ],
  wood: two('#a5623a', '#63331e'),
  roof: [
    [0, '#e27a4b'],
    [0.6, '#bf4e30'],
    [1, '#8c3222'],
  ],
  wall: two('#fff0c9', '#eebd7c'),
  window: two('#fff6bf', '#ffb431'),
  pot: two('#59505c', '#27212d'),
  blue: two('#5fb4ee', '#2766ac'),
  green: two('#58c283', '#1f7d52'),
  fur: two('#ffffff', '#f1dcc8'),
  cream: two('#fff7de', '#f0cf93'),
  orange: two('#ffb04d', '#ea6d16'),
  flame: [
    [0, '#ff5a1f'],
    [0.6, '#ffa51f'],
    [1, '#ffe873'],
  ],
  sky: two('#ffd98a', '#f0632e'),
};

const ACROSS: Record<string, Stops> = {
  'red-side': [
    [0, '#b31b2c'],
    [0.45, '#ee3f42'],
    [1, '#b81d2e'],
  ],
  'gold-side': [
    [0, '#e09a17'],
    [0.45, '#ffdf72'],
    [1, '#dd9211'],
  ],
  trunk: [
    [0, '#9a6a48'],
    [1, '#54301f'],
  ],
  bamboo: [
    [0, '#a9d36a'],
    [0.5, '#6aa845'],
    [1, '#3c7a35'],
  ],
  ceramic: [
    [0, '#d5e1ee'],
    [0.35, '#ffffff'],
    [1, '#b3c5d8'],
  ],
  lantern: [
    [0, '#c01f28'],
    [0.5, '#ff7b4a'],
    [1, '#c01f28'],
  ],
};

const ROUND: Record<string, Stops> = {
  skin: two('#ffe3cc', '#f3b58e'),
  mask: two('#ffd9cc', '#f29a86'),
  kumquat: [
    [0, '#ffd27a'],
    [0.5, '#ff9a1c'],
    [1, '#dc6503'],
  ],
  scale: [
    [0, '#ffe88f'],
    [0.6, '#f9b62a'],
    [1, '#d07a0c'],
  ],
  pearl: [
    [0, '#ffffff'],
    [0.6, '#bdeaff'],
    [1, '#5fb0e6'],
  ],
};

const PETALS = [0, 72, 144, 216, 288];

/** Bông năm cánh, dùng qua `<use href="#tet-dao">`. */
function Blossom({
  id,
  petal,
  edge,
  heart,
}: {
  id: string;
  petal: string;
  edge: string;
  heart: string;
}) {
  return (
    <g id={id}>
      {PETALS.map((a) => (
        <path
          key={a}
          transform={`rotate(${a})`}
          d="M0-1C-5-3-5.4-9.4-1.4-10.2L0-9l1.4-1.2C5.4-9.4 5-3 0-1z"
          fill={petal}
          stroke={edge}
          strokeWidth="0.6"
        />
      ))}
      <circle r="2.4" fill={heart} />
      {PETALS.map((a) => (
        <circle key={a} transform={`rotate(${a + 36})`} cy="-3.7" r="0.8" fill="#fff3b0" />
      ))}
    </g>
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
        {Object.entries(VERTICAL).map(([id, stops]) => (
          <Gradient key={id} id={`tet-${id}`} stops={stops} />
        ))}
        {Object.entries(ACROSS).map(([id, stops]) => (
          <Gradient key={id} id={`tet-${id}`} flat stops={stops} />
        ))}
        {Object.entries(ROUND).map(([id, stops]) => (
          <Gradient key={id} id={`tet-${id}`} radial stops={stops} />
        ))}
        <radialGradient id="tet-halo">
          <stop offset="0" stopColor="#ffd98a" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ff9a3c" stopOpacity="0" />
        </radialGradient>
        <Blossom id="tet-dao" petal="#ff9dba" edge="#ea5f8c" heart="#d92e63" />
        <Blossom id="tet-dao-light" petal="#ffc6d6" edge="#f283a6" heart="#e2487a" />
        <Blossom id="tet-mai" petal="#ffd83d" edge="#eda50c" heart="#e2701a" />
        <Blossom id="tet-mai-light" petal="#ffe978" edge="#f0b423" heart="#e98a22" />
      </defs>
    </svg>
  );
}

const round = (n: number) => Math.round(n * 10) / 10;

/** Rải `n` điểm đều trong một vòng tròn bán kính `r`: `[x, y, cỡ]`. */
function spray(cx: number, cy: number, r: number, n: number) {
  return Array.from({ length: n }, (_, k) => {
    const angle = k * 2.4 + cx;
    const reach = r * Math.sqrt((k + 0.5) / n);
    return [
      round(cx + reach * Math.cos(angle)),
      round(cy + reach * 0.85 * Math.sin(angle)),
      0.62 + ((k * 7 + Math.abs(cy)) % 5) * 0.08,
    ] as const;
  });
}

/** Phong bao lì xì. */
export function LiXi({
  x = 0,
  y = 0,
  s = 1,
  turn = 0,
}: {
  x?: number;
  y?: number;
  s?: number;
  turn?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}>
      <rect x="-11" y="-32" width="22" height="32" rx="2.5" fill="url(#tet-red)" />
      <path
        d="M-11-30q0-2 2.5-2h17q2.5 0 2.5 2v5Q0-15-11-25z"
        fill="#ff7a63"
        stroke="#b51d2c"
        strokeWidth="0.8"
      />
      <circle cy="-20" r="4.6" fill="url(#tet-gold)" stroke="#c77a08" strokeWidth="0.7" />
      <path d="M-1.7-21.7h3.4v3.4h-3.4z" fill="#b51d2c" />
      <path
        d="M-7-9q3.5-4 7 0 3.5 4 7 0M-7-5q3.5-4 7 0 3.5 4 7 0"
        fill="none"
        stroke="#ffd45c"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </g>
  );
}

/** Bánh chưng gói lá dong buộc lạt, dán giấy đỏ. */
export function BanhChung({ x = 0, y = 0, s = 1 }: { x?: number; y?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-20-24 14-28 24-22V-2L-14 1-20-3z" fill="#245c33" />
      <rect x="-20" y="-24" width="35" height="24" rx="3" fill="url(#tet-banh)" />
      <path d="M-20-22 -9-29 24-28 15-22z" fill="#84c96d" />
      <path d="M15-22 24-28V-6L15 0z" fill="#23582f" />
      <path
        d="M-10-23V0M5-23V0M-20-15.5h35M-20-7h35M15-15.5l9-6M15-7l9-6M-10-23l10-6M5-23l10-6"
        stroke="#f6e3a4"
        strokeWidth="1.5"
      />
      <path d="M-2.5-19.5 5.5-11.5-2.5-3.5-10.5-11.5z" fill="url(#tet-red)" />
      <circle cx="-2.5" cy="-11.5" r="2.6" fill="#ffd45c" />
    </g>
  );
}

/** Quả dưa hấu dán giấy đỏ. */
export function Melon({ x = 0, y = 0, s = 1 }: { x?: number; y?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cy="-13" rx="17" ry="14" fill="url(#tet-leaf)" />
      <path
        d="M-10-24q-6 11 0 22M0-27q-3 14 0 28M10-24q6 11 0 22"
        fill="none"
        stroke="#17502c"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M0-23 9-13 0-3-9-13z" fill="url(#tet-red)" stroke="#ffd45c" strokeWidth="1.3" />
      <circle cy="-13" r="3" fill="#ffd45c" />
      <path d="M0-27q1-5 5-6" stroke="#5d7a35" strokeWidth="2" strokeLinecap="round" fill="none" />
    </g>
  );
}

function HangingLantern({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cy="13" r="17" fill="url(#tet-halo)" opacity="0.75" />
      <path d="M0 0v5M0 21v10" stroke="#ffcf52" strokeWidth="1.6" />
      <ellipse cy="13" rx="10" ry="8" fill="url(#tet-lantern)" />
      <path
        d="M-4 5.5q-5 7.5 0 15M4 5.5q5 7.5 0 15"
        stroke="#ffd05a"
        strokeWidth="0.9"
        fill="none"
      />
      <path d="M-4.5 4h9v2.4h-9zM-4.5 19.8h9v2.4h-9z" fill="url(#tet-gold)" />
      <path d="M-1.8 25h3.6l1 8h-5.6z" fill="#e8333a" />
    </g>
  );
}

const TILE_ROWS = [-70, -62, -54];

/** Nhà ngói ba gian: mái cong, cửa sáng đèn, câu đối đỏ và đèn lồng hai bên. */
export function House({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cy="5" rx="104" ry="15" fill="url(#tet-halo)" opacity="0.7" />
      <path d="M-74 0h148l4 7h-156z" fill="#a98a7d" />
      <path d="M-74 0h148v2.5h-148z" fill="#d1b5a5" />
      <path d="M-66-46h132V0h-132z" fill="url(#tet-wall)" />
      {[-42, 0, 42].map((dx) => (
        <g key={dx} transform={`translate(${dx} 0)`}>
          <circle cy="-20" r="25" fill="url(#tet-halo)" opacity="0.5" />
          <rect x="-15" y="-37" width="30" height="37" rx="1.5" fill="url(#tet-window)" />
          <path
            d="M-15-37h30V0h-30zM0-37V0M-7.5-37v21M7.5-37v21M-15-26.5h30M-15-16h30"
            fill="none"
            stroke="#7a3b20"
            strokeWidth="1.9"
          />
          <path d="M-14-15h13V-1h-13zM1-15h13V-1H1z" fill="url(#tet-wood)" />
        </g>
      ))}
      {[-64, -21, 21, 64].map((px, i) => (
        <g key={px}>
          <path d={`M${px - 3.5}-46h7V0h-7z`} fill="url(#tet-wood)" />
          {(i === 1 || i === 2) && (
            <>
              <path d={`M${px - 4}-39h8v31h-8z`} fill="url(#tet-red-side)" />
              <path d={`M${px}-35v2.5m0 4v2.5m0 4v2.5m0 4v2.5`} stroke="#ffd45c" strokeWidth="3" />
            </>
          )}
        </g>
      ))}
      <path
        d="M-86-47Q-70-49-60-80H60Q70-49 86-47q4-1 6-5 0 12-13 13H-79q-13-1-13-13 2 4 6 5z"
        fill="url(#tet-roof)"
      />
      {TILE_ROWS.map((ty, row) => (
        <path
          key={ty}
          d={Array.from({ length: 15 + row }, (_, i) => {
            const half = 59 + row * 5.5;
            const step = (half * 2) / (15 + row);
            return `M${round(-half + i * step)} ${ty}q${round(step / 2)} 5 ${round(step)} 0`;
          }).join('')}
          fill="none"
          stroke="#7f2c1d"
          strokeWidth="1.3"
          opacity="0.65"
        />
      ))}
      <path d="M-80-41H80" stroke="#7a2a1c" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M-60-79H60q8-1 10-9 2 14-10 14H-60q-12 0-10-14 2 8 10 9z" fill="#a4442b" />
      <path d="M-11-82Q0-94 11-82z" fill="url(#tet-gold)" />
      <HangingLantern x={-73} y={-40} s={0.85} />
      <HangingLantern x={73} y={-40} s={0.85} />
    </g>
  );
}

const LEAF = 'M0 0Q9-5 20 1 9 4 0 0z';
/** Chùm ba lá. */
const LEAVES =
  'M0 0Q4.7-9.2 17.1-10.4 9.7-1.7 0 0zM0 0Q9.2-4.7 20 1.7 8.9 4.3 0 0zM0 0Q10.3.9 16 12 5.2 8.3 0 0z';

const STALKS = [
  [-16, -92, -10],
  [-7, -116, -5],
  [2, -124, 5],
  [10, -104, 13],
  [18, -80, 22],
] as const;

/** Khóm tre. */
export function Bamboo({
  x = 0,
  y = 0,
  s = 1,
  tone = 'url(#tet-bamboo)',
  leaf = 'url(#tet-leaf)',
}: {
  x?: number;
  y?: number;
  s?: number;
  tone?: string;
  leaf?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {STALKS.map(([base, top, lean]) => (
        <g key={base}>
          <path
            d={`M${base * 0.5} 2Q${base * 0.7} ${top * 0.6} ${base + lean} ${top}`}
            fill="none"
            stroke={tone}
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          {[0.45, 0.66, 0.84, 1].map((t, i) => {
            const lx = base * (0.6 + t * 0.4) + lean * t * t;
            const flip = (i + (base > 0 ? 1 : 0)) % 2 ? -1 : 1;
            return (
              <path
                key={t}
                transform={`translate(${round(lx)} ${round(top * t)}) scale(${flip} 1)`}
                d={LEAVES}
                fill={leaf}
              />
            );
          })}
        </g>
      ))}
    </g>
  );
}

const FRONDS = [-164, -138, -108, -74, -42, -16, 14, 166];

/** Cây cau: thân mảnh, ngọn xòe. */
export function Areca({
  x = 0,
  y = 0,
  s = 1,
  tone = 'url(#tet-trunk)',
  leaf = 'url(#tet-leaf)',
}: {
  x?: number;
  y?: number;
  s?: number;
  tone?: string;
  leaf?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-3.5 2Q-1-60 1-112h4Q4-50 4 2z" fill={tone} />
      <path d="M0-114h6l1 14h-7z" fill={leaf} />
      {FRONDS.map((a) => (
        <path
          key={a}
          transform={`translate(3 -114) rotate(${a}) scale(1 ${a < -90 || a > 90 ? -1 : 1})`}
          d="M0 0Q18-14 40 5q-6-2-8 1-4-5-8-1-4-5-8-1-4-4-7-1-4-4-9-3z"
          fill={leaf}
        />
      ))}
    </g>
  );
}

/** Cành cây `[đường, độ dày]`, từ thân ra ngọn. */
const BRANCHES = [
  ['M0 2C-5-24 11-38 5-64S-8-98 2-124', 9],
  ['M4-56Q26-64 44-98', 5.5],
  ['M4-72Q-20-80-42-112', 5.5],
  ['M20-68Q42-68 60-82', 3.4],
  ['M-18-85Q-40-80-58-88', 3.4],
  ['M0-102Q12-128 30-138', 3.8],
  ['M0-106Q-12-132-24-146', 3.8],
  ['M34-82Q44-108 40-124', 2.6],
] as const;

const TUFTS = [
  [44, -98, 17, 11],
  [60, -80, 13, 8],
  [-42, -110, 18, 12],
  [-57, -88, 13, 8],
  [30, -136, 17, 10],
  [-24, -144, 16, 10],
  [3, -122, 18, 12],
  [38, -122, 12, 6],
  [18, -96, 13, 6],
  [-16, -98, 13, 6],
] as const;

const FLOWERS = TUFTS.flatMap(([x, y, r, n]) => spray(x, y, r, n));

const CHARMS = [
  [46, -78, 0],
  [-46, -92, 1],
  [26, -118, 1],
  [-20, -122, 0],
  [62, -66, 1],
  [-60, -74, 0],
] as const;

const BLOSSOM_BOX: Box = [-80, -168, 160, 172];

/** Cây đào hoặc cây mai: tán hoa trên cành cong, treo lì xì và đèn lồng nhỏ đung đưa. */
function BlossomTree({ kind }: { kind: 'dao' | 'mai' }) {
  const box = BLOSSOM_BOX;
  return (
    <>
      <Piece box={box}>
        <ellipse cy="1" rx="24" ry="4" fill="#2a0610" opacity="0.28" />
        {TUFTS.map(([x, y, r]) => (
          <circle
            key={`${x}${y}`}
            cx={x}
            cy={y}
            r={r}
            fill={kind === 'dao' ? '#f0688f' : '#eeb11d'}
            opacity="0.34"
          />
        ))}
        {BRANCHES.map(([d, width]) => (
          <path
            key={d}
            d={d}
            fill="none"
            stroke="url(#tet-trunk)"
            strokeWidth={width}
            strokeLinecap="round"
          />
        ))}
        {TUFTS.map(([x, y, r]) => (
          <path
            key={`${x}${y}`}
            transform={`translate(${x} ${y + r * 0.7}) rotate(${x > 0 ? 24 : 150}) scale(0.62)`}
            d={LEAF}
            fill="#7cc35c"
          />
        ))}
        {FLOWERS.map(([x, y, s], i) => (
          <use
            key={i}
            href={`#tet-${kind}${i % 3 === 0 ? '-light' : ''}`}
            transform={`translate(${x} ${y}) rotate(${(i * 47) % 72}) scale(${round(s * 8.8) / 10})`}
          />
        ))}
      </Piece>
      {[0, 1].map((group) => (
        <Piece
          key={group}
          box={box}
          pivot={[0, -120]}
          className="theme-rock tet-charms"
          delay={group * -1.7}
        >
          {CHARMS.map(([x, y, lantern], i) =>
            i % 2 === group ? (
              <g key={x}>
                <path d={`M${x} ${y - 8}v8`} stroke="#ffcf52" strokeWidth="1" />
                {lantern ? (
                  <HangingLantern x={x} y={y} s={0.62} />
                ) : (
                  <LiXi x={x} y={y + 19} s={0.62} />
                )}
              </g>
            ) : null,
          )}
        </Piece>
      ))}
    </>
  );
}

const FRUITS = [
  [0, -104],
  [-9, -92],
  [10, -90],
  [-1, -80],
  [-19, -74],
  [17, -74],
  [-8, -66],
  [8, -63],
  [-26, -56],
  [27, -57],
  [-15, -51],
  [1, -49],
  [16, -48],
  [-31, -40],
  [-6, -36],
  [32, -41],
  [22, -34],
  [-20, -35],
  [9, -34],
] as const;

const BUSH = [
  [0, -106, 11],
  [-9, -92, 12],
  [9, -92, 12],
  [-17, -76, 14],
  [0, -78, 15],
  [17, -76, 14],
  [-25, -57, 15],
  [-5, -58, 16],
  [12, -58, 16],
  [26, -57, 15],
  [-30, -39, 13],
  [-14, -38, 14],
  [3, -38, 14],
  [18, -38, 14],
  [31, -39, 13],
] as const;

/** Cây quất sai quả trong chậu sứ, thắt nơ đỏ. */
export function Kumquat({ x = 0, y = 0, s = 1 }: { x?: number; y?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cy="0" rx="26" ry="4" fill="#2a0610" opacity="0.28" />
      <path d="M-3-36h6v14h-6z" fill="url(#tet-trunk)" />
      {BUSH.map(([bx, by, r]) => (
        <circle key={`${bx}${by}`} cx={bx} cy={by} r={r} fill="#256f3d" />
      ))}
      {BUSH.map(([bx, by, r]) => (
        <circle key={`${bx}${by}`} cx={bx - 2} cy={by - 3} r={r * 0.72} fill="#3f9a4b" />
      ))}
      {BUSH.map(([bx, by, r], i) => (
        <path
          key={`${bx}${by}`}
          transform={`translate(${bx} ${by - r * 0.4}) rotate(${i * 61}) scale(0.55)`}
          d={LEAF}
          fill="#8ed16b"
        />
      ))}
      {FRUITS.map(([fx, fy]) => (
        <g key={`${fx}${fy}`}>
          <circle cx={fx} cy={fy} r="4.9" fill="url(#tet-kumquat)" />
          <circle cx={fx - 1.6} cy={fy - 1.8} r="1.2" fill="#fff" opacity="0.8" />
        </g>
      ))}
      <path d="M-21-26h42q-1 17-7 25-14 4-28 0-6-8-7-25z" fill="url(#tet-ceramic)" />
      <path
        d="M-17-9q4-5 8.5 0t8.5 0 8.5 0 8 0"
        fill="none"
        stroke="#3f7fc4"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <rect x="-24" y="-29" width="48" height="6" rx="3" fill="url(#tet-ceramic)" />
      <path d="M-20.5-20h41l-.8 5.5h-39.4z" fill="url(#tet-red-side)" />
      <path
        d="M0-17q-10-8-11-1t11 1q10-8 11-1T0-17zl-6 9M0-17l6 9"
        fill="#ff5a52"
        stroke="#a51729"
        strokeWidth="1"
      />
      <circle cy="-17" r="2.4" fill="#ffd45c" />
    </g>
  );
}

const NEU_BOX: Box = [-44, -214, 88, 218];

/** Cây nêu: thân tre ngọn cong, cờ hội năm màu, dải chữ chúc mừng và chuông. */
function NeuPole() {
  const box = NEU_BOX;
  return (
    <>
      <Piece box={box}>
        <path
          d="M0 2Q3-120 1-168-2-204-26-206"
          fill="none"
          stroke="url(#tet-bamboo)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path d="M-1-30h6M-1-62h6M-1-94h6M-1-126h6M-1-156h6" stroke="#33692f" strokeWidth="1.4" />
        {[-20, 14, 48, 170, 204].map((a) => (
          <path
            key={a}
            transform={`translate(-12 -201) rotate(${a}) scale(0.9)`}
            d={LEAF}
            fill="url(#tet-leaf)"
          />
        ))}
        <path d="M-12 4q14-9 28 0z" fill="#8f6b4c" />
      </Piece>
      <Piece box={box} pivot={[2, -150]} className="theme-rock tet-flag" delay={-3}>
        {[
          ['#2f7fd0', 0],
          ['#ffd23d', 5],
          ['#e8333a', 10],
        ].map(([fill, inset]) => (
          <path
            key={fill}
            transform={`translate(3 -152) translate(${Number(inset)} ${Number(inset) * 0.9}) scale(${1 - Number(inset) / 18} ${1 - Number(inset) / 16})`}
            d="M0 0q10-4 19 0t18 0l3 4-3 4 3 4-3 4 3 4-3 4 3 4-3 4q-9 4-18 0t-19 0z"
            fill={String(fill)}
          />
        ))}
      </Piece>
      <Piece box={box} pivot={[-26, -204]} className="theme-rock tet-banner" delay={-1.5}>
        <path d="M-26-206v8" stroke="#ffcf52" strokeWidth="1.3" />
        <path d="M-40-198h28v100l-14 9-14-9z" fill="url(#tet-red-side)" />
        <path
          d="M-37.5-195h23v95.5l-11.5 7-11.5-7z"
          fill="none"
          stroke="#ffcf52"
          strokeWidth="1.2"
        />
        <g
          fill="#ffe27a"
          fontSize="9"
          fontWeight="800"
          textAnchor="middle"
          fontFamily="'Be Vietnam Pro', system-ui, sans-serif"
        >
          {['Chúc', 'mừng', 'năm', 'mới'].map((word, i) => (
            <text key={word} x="-26" y={-176 + i * 20}>
              {word}
            </text>
          ))}
        </g>
        <path d="M-42-200h32v4h-32z" fill="url(#tet-gold)" />
      </Piece>
    </>
  );
}

const POT_BOX: Box = [-46, -84, 92, 90];

/** Nồi bánh chưng trên bếp củi, lửa bập bùng. */
function CookingPot() {
  const box = POT_BOX;
  return (
    <>
      <Piece box={box} pivot={[0, -10]} className="tet-glow">
        <circle cy="-10" r="42" fill="url(#tet-halo)" />
      </Piece>
      <Piece box={box}>
        <path d="M-32 3 30-5M-30-5 32 3" stroke="#6b3a20" strokeWidth="6" strokeLinecap="round" />
        <path d="M-34 4l3-.5M28-5l4-.5" stroke="#d99a5e" strokeWidth="5" strokeLinecap="round" />
      </Piece>
      {[
        [-13, 0.9],
        [12, 0.95],
        [0, 1.25],
      ].map(([x = 0, s = 1], i) => (
        <Piece key={x} box={box} pivot={[x, 2]} className="tet-flame" delay={i * -0.7}>
          <g transform={`translate(${x} 2) scale(${s})`}>
            <path
              d="M0 0Q-13-3-10-13-8-19-4-22-4-16 0-15 0-24 5-29 4-20 9-15 14-5 0 0z"
              fill="url(#tet-flame)"
            />
            <path d="M0 0Q-6-2-5-8L0-15q7 9 5 12Q3 0 0 0z" fill="#fff2a8" />
          </g>
        </Piece>
      ))}
      <Piece box={box}>
        <path d="M-36 4v-22h11V4zM25 4v-22h11V4z" fill="#b0573a" />
        <path d="M-36-11h11M25-11h11M-36-4h11M25-4h11" stroke="#7a3526" strokeWidth="1.3" />
        <path d="M-32-62h64l-4 38q-5 8-28 8t-28-8z" fill="url(#tet-pot)" />
        <path
          d="M-25-55l3 28"
          stroke="#8d8494"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M-32-50q-9 0-9 6t10 5M32-50q9 0 9 6t-10 5"
          fill="none"
          stroke="#443b4a"
          strokeWidth="3.5"
        />
        <BanhChung x={-10} y={-60} s={0.68} />
        <BanhChung x={14} y={-59} s={0.62} />
        <path d="M-35-66h70v6h-70z" fill="#6d6472" />
      </Piece>
    </>
  );
}

export function PlacedPeachTree(props: ActorProps) {
  return (
    <Place {...props} box={BLOSSOM_BOX} className={`tet-tree ${props.className ?? ''}`}>
      <BlossomTree kind="dao" />
    </Place>
  );
}

export function PlacedApricotTree(props: ActorProps) {
  return (
    <Place {...props} box={BLOSSOM_BOX} className={`tet-tree ${props.className ?? ''}`}>
      <div className="absolute inset-0 -scale-x-100">
        <BlossomTree kind="mai" />
      </div>
    </Place>
  );
}

export function PlacedNeuPole(props: ActorProps) {
  return (
    <Place {...props} box={NEU_BOX} className={`tet-neu ${props.className ?? ''}`}>
      <NeuPole />
    </Place>
  );
}

export function PlacedCookingPot(props: ActorProps) {
  return (
    <Place {...props} box={POT_BOX} className={props.className}>
      <CookingPot />
    </Place>
  );
}

const BAMBOO_BOX: Box = [-50, -136, 100, 140];

export function PlacedBamboo({
  tone,
  leaf,
  ...props
}: ActorProps & { tone?: string; leaf?: string }) {
  return (
    <Place {...props} box={BAMBOO_BOX} className={`tet-bamboo ${props.className ?? ''}`}>
      <Piece box={BAMBOO_BOX}>
        <Bamboo tone={tone} leaf={leaf} />
      </Piece>
    </Place>
  );
}

const FIREWORK_BOX: Box = [-64, -64, 128, 128];

/** Một vòng tia: vệt nhỏ dần về tâm, đầu tia có đốm sáng. Cả vòng chỉ gồm bốn nét vẽ. */
function Sparks({
  count,
  from,
  to,
  color,
  turn = 0,
}: {
  count: number;
  from: number;
  to: number;
  color: string;
  turn?: number;
}) {
  const rays = Array.from({ length: count }, (_, i) => {
    const angle = ((i * 360) / count + turn) * (Math.PI / 180);
    const at = (r: number, side = 0) =>
      `${round(r * Math.sin(angle) + side * Math.cos(angle))} ${round(-r * Math.cos(angle) + side * Math.sin(angle))}`;
    // Tia dài ngắn khác nhau cho tự nhiên.
    return { at, end: to - ((i * 5) % 7) * (to / 45) };
  });
  const dots = (gap: number) => rays.map(({ at, end }) => `M${at(end + gap)}h.01`).join('');
  return (
    <g fill={color} stroke={color} strokeWidth="0" strokeLinecap="round">
      <path
        d={rays.map(({ at, end }) => `M${at(from)}L${at(end, -1)}L${at(end, 1)}z`).join('')}
        opacity="0.7"
      />
      <path d={dots(2.5)} strokeWidth="3.4" />
      <path d={dots(2.5)} strokeWidth="1.6" stroke="#fff" />
      <path d={dots(8)} strokeWidth="1.6" opacity="0.8" />
    </g>
  );
}

/** Một chùm pháo hoa; cha đặt vị trí và cỡ. */
export function Firework({
  colors: [outer, inner],
  delay,
}: {
  colors: readonly [string, string];
  delay: number;
}) {
  const box = FIREWORK_BOX;
  return (
    <>
      <Piece box={box} className="tet-burst" delay={delay}>
        <circle r="60" fill="url(#tet-halo)" opacity="0.22" />
        <Sparks count={26} from={22} to={50} color={outer} />
        <Sparks count={18} from={14} to={33} color={outer} turn={9} />
      </Piece>
      <Piece box={box} className="tet-burst tet-burst-inner" delay={delay}>
        <Sparks count={14} from={6} to={20} color={inner} turn={5} />
        <Sparks count={16} from={30} to={40} color={inner} turn={12} />
        <circle r="2.4" fill="#fff" />
      </Piece>
    </>
  );
}

/** Mây cuộn kiểu tranh dân gian. */
export function Cloud({ fill, line }: { fill: string; line: string }) {
  return (
    <svg viewBox="0 0 170 62" className="w-full overflow-visible">
      <path
        d="M10 54Q-2 54 0 45T14 37Q12 22 28 21 34 21 38 25 42 6 62 5 80 4 86 20 98 12 108 20 116 26 113 36 126 30 134 38 138 44 134 48H160q8 0 8 3t-8 3z"
        fill={fill}
      />
      <path
        d="M22 44q-8-2-6-9t13-6q9 2 7 10-2 5-7 4t-3-6M52 40q-10-4-7-16T63 13q14 3 12 15-3 9-12 7t-5-10q3-4 7-1M92 42q-7-3-4-11t11-6q8 3 5 10-3 5-7 3t-2-6"
        fill="none"
        stroke={line}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Đèn trời. */
export function SkyLantern() {
  return (
    <svg viewBox="-22 -36 44 48" className="w-full overflow-visible">
      <circle cy="-10" r="22" fill="url(#tet-halo)" opacity="0.8" />
      <path d="M-11-22Q-9-31 0-31t11 9L7 1H-7z" fill="url(#tet-sky)" />
      <path
        d="M-4-30Q-6-16-3 1M4-30Q6-16 3 1"
        stroke="#c84a22"
        strokeWidth="0.8"
        fill="none"
        opacity="0.6"
      />
      <ellipse cy="1" rx="7" ry="2" fill="#fff1b0" />
    </svg>
  );
}
