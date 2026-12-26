import {
  DRUM_BOX,
  drumStar,
  EGGS_BOX,
  FOLK_BOX,
  flagTeeth,
  LAC_BOX,
  LAC_GLYPH,
  PALM_BOX,
  palmFan,
  teeth,
} from './hungvuong-shapes';
import { type ActorProps, Gradient, Piece, PieceGroup, Place } from './rig';
import { blobs, rays } from './trungthu-shapes';

/**
 * Cảnh vật của theme Giỗ Tổ Hùng Vương, tất cả tự vẽ; đứng trên gốc (0, 0). Mây, cây tròn và bồn hoa dùng
 * lại của theme Quốc khánh nên nền phải đặt `ArtDefs` của cả hai theme.
 */

type Stops = readonly (readonly [offset: number, color: string, opacity?: number])[];

const two = (from: string, to: string): Stops => [
  [0, from],
  [1, to],
];

const VERTICAL: Record<string, Stops> = {
  bronze: two('#f0c878', '#a8682c'),
  bronzedark: two('#b87a3c', '#6e3f1c'),
  patina: two('#8fd0b4', '#3f8a78'),
  gold: two('#ffeb94', '#f2a51e'),
  red: two('#f7543f', '#bc1f1c'),
  green: two('#8ed066', '#3a8c4c'),
  leaf: two('#a4dc62', '#3a9250'),
  leafdark: two('#5cae54', '#22683f'),
  trunk: two('#c08a58', '#7a4c2c'),
  wood: two('#c98a4e', '#7f4a28'),
  tile: two('#d9683c', '#943a24'),
  thatch: two('#f0cc78', '#b98438'),
  wall: two('#fff0c4', '#efc77c'),
  stone: two('#f0e4d0', '#b8a48c'),
  water: two('#7fdcee', '#2f94c4'),
  wave: two('#c4f4ff', '#3aa0d8'),
  tunic: two('#e8783c', '#b04a20'),
  olive: two('#a8c858', '#5c8a34'),
  blue: two('#6cc0f4', '#2a6cc0'),
  silk: two('#ffa8c0', '#e85c88'),
  ink: two('#4c4058', '#271f33'),
  ivory: two('#fffdf4', '#ecdcba'),
  egg: two('#fffef6', '#f6dcae'),
  steel: two('#f0f4fc', '#8c9cb8'),
  steeldark: two('#a8b4cc', '#5c6a88'),
  elephant: two('#b4b8d0', '#7c809e'),
  horse: two('#ffffff', '#dcd4e4'),
  rock: two('#c0a488', '#7a5e4c'),
  flame: two('#ffe04a', '#f0461e'),
  feather: two('#ffffff', '#f4d9a0'),
};

/** Màu chuyển dùng chung; đặt một lần ở đầu mỗi nền, không đặt trong phần tử `display: none`. */
export function ArtDefs() {
  return (
    <svg className="absolute size-0">
      <defs>
        {Object.entries(VERTICAL).map(([id, stops]) => (
          <Gradient key={id} id={`hungvuong-${id}`} stops={stops} />
        ))}
        <radialGradient id="hungvuong-halo">
          <stop offset="0" stopColor="#ffe48a" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#ffae48" stopOpacity="0.42" />
          <stop offset="1" stopColor="#ff8a3c" stopOpacity="0" />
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

/** Mặt trống đồng làm mặt trời, quay chậm sau đỉnh Nghĩa Lĩnh. */
export function DrumFace({ tone }: { tone: 'night' | 'day' }) {
  const [disc, ring, mark] =
    tone === 'day' ? ['#ffe08a', '#ffd062', '#d98a2c'] : ['#ffd470', '#f7bc4a', '#b8641e'];
  return (
    <>
      <circle r="100" fill={ring} />
      <circle r="84" fill={disc} />
      <circle r="52" fill={ring} />
      <circle r="40" fill={disc} />
      <g fill="none" stroke={mark} strokeWidth="2.200">
        <circle r="98" />
        <circle r="84" />
        <circle r="52" />
        <circle r="40" />
      </g>
      <path d={teeth(40, 86, 96)} fill={mark} />
      {Array.from({ length: 10 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${i * 36}) translate(0 -68) scale(1.12)`}
          d={LAC_GLYPH}
          fill={mark}
        />
      ))}
      <path d={rays(30, 43, 49)} stroke={mark} strokeWidth="2.600" strokeLinecap="round" />
      <path d={drumStar(14, 38, 14)} fill={mark} />
      <circle r="8" fill={disc} />
    </>
  );
}

/** Mái ngói đầu đao cong vút: rộng `w` mỗi bên, nóc `top`, cao `h`. */
const eaves = (w: number, top: number, h: number) =>
  `M${-w - 8}-9Q${-w * 0.84} ${-h * 0.16} ${-top} ${-h}H${top}Q${w * 0.84} ${-h * 0.16} ${w + 8}-9Q${w * 0.92} 3 ${w * 0.7} 2H${-w * 0.7}Q${-w * 0.92} 3 ${-w - 8}-9z`;

function Roof({
  y,
  w,
  top,
  h,
  dim,
}: {
  y: number;
  w: number;
  top: number;
  h: number;
  dim?: string;
}) {
  return (
    <g transform={`translate(0 ${y})`}>
      <path d={eaves(w, top, h)} fill={dim ?? 'url(#hungvuong-tile)'} />
      {!dim && (
        <>
          <path
            d={[-0.6, -0.3, 0, 0.3, 0.6]
              .map((k) => `M${top * k * 1.4} ${-h + 2}L${w * k * 1.1} 0`)
              .join('')}
            stroke="#7c2e1a"
            strokeWidth="1.500"
            opacity="0.45"
          />
          <path
            d={`M${-top - 2} ${-h}H${top + 2}M${-w * 0.7} 1.500H${w * 0.7}`}
            stroke="#ffd98a"
            strokeWidth="2.400"
            strokeLinecap="round"
          />
        </>
      )}
    </g>
  );
}

/** Một ngôi đền: `tiers` 2 là hai tầng mái. Rộng chừng 100, cao 56 hoặc 76. */
function Shrine({ tiers = 1, dim, ...place }: ArtProps & { tiers?: 1 | 2; dim?: string }) {
  return (
    <g transform={at(place)}>
      <path d="M-48 0H48V-5H-48z" fill={dim ?? 'url(#hungvuong-stone)'} />
      <path d="M-40-5V-30H40V-5z" fill={dim ?? 'url(#hungvuong-wall)'} />
      {!dim && (
        <>
          <path d="M-10-5V-25H10V-5zM-31-5V-24H-17V-5zM17-5V-24H31V-5z" fill="#7a2c1a" />
          <path d="M-7-5V-22H7V-5zM-28-10V-21H-20V-10zM20-10V-21H28V-10z" fill="#ffd866" />
          <path
            d="M-38-5V-30M-13.500-5V-30M13.500-5V-30M38-5V-30"
            stroke="#c4301f"
            strokeWidth="4"
          />
        </>
      )}
      <Roof y={-28} w={50} top={30} h={22} dim={dim} />
      {tiers === 2 && (
        <>
          <path d="M-24-48V-58H24V-48z" fill={dim ?? 'url(#hungvuong-wall)'} />
          {!dim && <path d="M-16-50V-56H-6V-50zM6-50V-56H16V-50z" fill="#c4301f" />}
          <Roof y={-56} w={32} top={19} h={18} dim={dim} />
        </>
      )}
    </g>
  );
}

const STEPS = 34;
/** Bậc đá uốn nhẹ từ cổng lên đền Thượng: `t` từ 0 (chân núi) tới 1 (đỉnh). */
const stair = (t: number) => {
  const x = Math.sin(t * Math.PI * 1.5) * 15 * (1 - t * 0.4);
  return { x, y: -2 - t * 102, half: 15 - t * 8.5 };
};
const STAIR_POINTS = Array.from({ length: STEPS + 1 }, (_, i) => stair(i / STEPS));
const fixed = (n: number) => n.toFixed(1);
const STAIR = `M${STAIR_POINTS.map(({ x, y, half }) => `${fixed(x - half)} ${fixed(y)}`).join('L')}L${[
  ...STAIR_POINTS,
]
  .reverse()
  .map(({ x, y, half }) => `${fixed(x + half)} ${fixed(y)}`)
  .join('L')}z`;
const TREADS = STAIR_POINTS.slice(1)
  .map(({ x, y, half }) => `M${fixed(x - half + 1)} ${fixed(y)}H${fixed(x + half - 1)}`)
  .join('');

const DOME = 'M-330 0C-262-8-236-50-178-68S-92-114 0-116 112-98 172-70 262-8 330 0z';

/** Cổng đền: vòm giữa cao, hai trụ hai bên. */
function Gate({ dim }: { dim?: string }) {
  return (
    <g>
      <path d="M-34 0V-36H-24V0zM24 0V-36H34V0z" fill={dim ?? 'url(#hungvuong-stone)'} />
      <path d="M-19 0V-40H19V0H9V-20Q9-30 0-30T-9-20V0z" fill={dim ?? 'url(#hungvuong-wall)'} />
      <path d="M-24-22H-19M19-22H24" stroke={dim ?? '#efc77c'} strokeWidth="8" />
      <Roof y={-39} w={22} top={13} h={13} dim={dim} />
      <path d="M-13-51V-58H13V-51z" fill={dim ?? 'url(#hungvuong-wall)'} />
      <Roof y={-57} w={16} top={8} h={11} dim={dim} />
      <path d="M-37-36H-21L-29-46zM21-36H37L29-46z" fill={dim ?? 'url(#hungvuong-tile)'} />
      {!dim && (
        <>
          <path d="M-12-39H12V-32H-12z" fill="#c4301f" />
          <path d="M-8-35.500H8" stroke="#ffe27a" strokeWidth="2.600" strokeDasharray="3 1.600" />
          <path d="M-29-28V-8M29-28V-8" stroke="#c4301f" strokeWidth="4" />
        </>
      )}
    </g>
  );
}

/** [x, y, cỡ] của cọ trên sườn núi. */
const SLOPE_PALMS = [
  [-214, -26, 0.3],
  [-182, -48, 0.32],
  [-138, -66, 0.32],
  [-104, -84, 0.3],
  [104, -86, 0.3],
  [142, -68, 0.32],
  [186, -46, 0.32],
  [220, -24, 0.3],
] as const;

const SLOPE_TREES = blobs([
  [-204, -16, 11],
  [-188, -22, 14],
  [-170, -14, 12],
  [-146, -38, 13],
  [-130, -30, 15],
  [-112, -36, 12],
  [-116, -10, 14],
  [-98, -16, 12],
  [-104, -66, 11],
  [-90, -72, 13],
  [90, -72, 13],
  [104, -66, 11],
  [112, -36, 12],
  [130, -30, 15],
  [146, -38, 13],
  [98, -8, 12],
  [116, -12, 14],
  [170, -14, 12],
  [188, -22, 14],
  [204, -16, 11],
]);

/** Núi Nghĩa Lĩnh với cổng đền, đền Hạ, đền Trung và đền Thượng dọc theo bậc đá; rộng 660, cao 190. */
export function TempleHill({
  fill,
  tree,
  dim,
  ...place
}: ArtProps & { fill: string; tree: string; dim?: string }) {
  return (
    <g transform={at(place)}>
      <path d={DOME} fill={fill} />
      <path d={SLOPE_TREES} fill={tree} />
      {SLOPE_PALMS.map(([x, y, s]) =>
        dim ? (
          <PalmShadow key={x} x={x} y={y} s={s} fill={tree} />
        ) : (
          <Palm key={x} x={x} y={y} s={s} />
        ),
      )}
      <path d={STAIR} fill={dim ?? '#f2e2c2'} />
      <path d={TREADS} stroke={dim ? '#00000022' : '#b0906a'} strokeWidth="1.200" />
      <Shrine x={3} y={-108} s={0.92} tiers={2} dim={dim} />
      <Shrine x={-52} y={-70} s={0.66} dim={dim} />
      <Shrine x={58} y={-40} s={0.74} dim={dim} />
      <Gate dim={dim} />
    </g>
  );
}

const FANS = [
  [-2, 4, -118, 0.96],
  [2, 4, 118, 0.96],
  [0, 0, 2, 1.12],
  [-1, 2, -78, 1.06],
  [1, 2, 78, 1.06],
  [-1, 6, -36, 1.02],
  [1, 6, 40, 1.02],
] as const;

function PalmCrown() {
  return FANS.map(([x, y, turn, s], i) => (
    <g key={turn} transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}>
      <path d="M0 0V-14" stroke="#4f8a3a" strokeWidth="2.600" />
      <g transform="translate(0 -10)">
        <path
          d={palmFan(27)}
          fill={i < 3 ? 'url(#hungvuong-leafdark)' : 'url(#hungvuong-leaf)'}
          stroke="#2a7444"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          d="M0 0L-19-8M0 0L-11-18M0 0V-21M0 0L11-18M0 0L19-8"
          stroke="#2a7444"
          strokeWidth="1.200"
          opacity="0.55"
        />
      </g>
    </g>
  ));
}

const PALM_TRUNK = 'M-5 2Q-2-50-3-98H3Q4-50 6 2z';

const fanPlace = ([x, y, turn, s]: (typeof FANS)[number]) =>
  `translate(${x} ${y - 98}) rotate(${turn}) translate(0 ${-10 * s}) scale(${s})`;

/** Cây cọ ở xa, đứng yên, lá xòe như quạt; cao 130. Vẽ ít nét vì cả cảnh có hơn chục cây nhỏ. */
export function Palm(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <path d={PALM_TRUNK} fill="url(#hungvuong-trunk)" />
      {FANS.map((fan, i) => (
        <path
          key={fan[2]}
          d={palmFan(27)}
          transform={fanPlace(fan)}
          fill={i < 3 ? 'url(#hungvuong-leafdark)' : 'url(#hungvuong-leaf)'}
          stroke="#2a7444"
          strokeWidth="1"
        />
      ))}
    </g>
  );
}

export function PalmShadow({ fill, ...place }: ArtProps & { fill: string }) {
  return (
    <g transform={at(place)} fill={fill}>
      <path d={PALM_TRUNK} />
      {FANS.map((fan) => (
        <path key={fan[2]} d={palmFan(27)} transform={fanPlace(fan)} />
      ))}
    </g>
  );
}

/** Cây cọ gần, tán lá đung đưa. */
export function PlacedPalm(props: ActorProps) {
  const box = PALM_BOX;
  return (
    <Place {...props} box={box}>
      <Piece box={box}>
        <ellipse rx="22" ry="4" fill="#3a2410" opacity="0.24" />
        <path d={PALM_TRUNK} fill="url(#hungvuong-trunk)" />
        <path
          d="M-3-14H5M-3-30H5M-2-46H4M-2-62H4M-2-78H3"
          stroke="#6b4224"
          strokeWidth="1.800"
          opacity="0.6"
        />
        <path d="M-14 2Q-8-10-2 0 4-12 10 0 14-6 18 2z" fill="#5cae54" />
      </Piece>
      <Piece box={box} pivot={[0, -98]} className="theme-rock hungvuong-crown">
        <g transform="translate(0 -98)">
          <PalmCrown />
        </g>
      </Piece>
    </Place>
  );
}

const TEA_HILL = 'M-130 0Q-104-58-34-64 0-70 36-62 104-56 130 0z';

/** Đồi chè, các luống uốn theo sườn đồi; rộng 260, cao 68. */
export function TeaHill({ colors, ...place }: ArtProps & { colors: readonly [string, string] }) {
  return (
    <g transform={at(place)}>
      <path d={TEA_HILL} fill={colors[0]} />
      <path
        d="M-122-14Q0-34 122-14M-112-28Q0-50 112-28M-96-41Q0-62 96-41M-70-53Q0-68 70-53"
        fill="none"
        stroke={colors[1]}
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray="9 3.500"
      />
    </g>
  );
}

/** Nhà sàn mái cong hình thuyền như trên mặt trống; rộng 156, cao 116. */
export function StiltHouse({ dim, ...place }: ArtProps & { dim?: string }) {
  const wood = dim ?? 'url(#hungvuong-wood)';
  return (
    <g transform={at(place)}>
      <path
        d="M-46 0V-32M-18 0V-32M18 0V-32M46 0V-32"
        stroke={dim ?? '#8a5430'}
        strokeWidth="5.600"
        strokeLinecap="round"
      />
      <path d="M-50-28L-54-54H54L50-28z" fill={wood} />
      <path d="M-58-26H58V-33H-58z" fill={dim ?? '#a8683a'} />
      {!dim && (
        <>
          <path d="M-9-33V-52H9V-33z" fill="#ffd866" />
          <path d="M-40-38V-49H-24V-38zM24-38V-49H40V-38z" fill="#5a3018" />
          <path d="M-36-38V-49M-28-38V-49M28-38V-49M36-38V-49" stroke="#d9a05c" strokeWidth="2" />
          <path
            d="M-14 0L-7-28M2 0L5-28M-13-6H1M-11-13H2.500M-9-20H4"
            stroke="#e0a868"
            strokeWidth="2.600"
          />
        </>
      )}
      <path
        d="M-78-112Q-44-82 0-80T78-112Q70-74 60-48 0-38-60-48-70-74-78-112z"
        fill={dim ?? 'url(#hungvuong-thatch)'}
      />
      {!dim && (
        <>
          <path
            d="M-58-90L-48-50M-34-82L-28-47M-11-79L-9-46M11-79L9-46M34-82L28-47M58-90L48-50"
            stroke="#a06c2c"
            strokeWidth="1.800"
            opacity="0.65"
          />
          <path
            d="M-78-112Q-44-82 0-80T78-112"
            fill="none"
            stroke="#8a5430"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path d={LAC_GLYPH} transform="translate(2 -88) scale(1.1)" fill="#8a5430" />
        </>
      )}
    </g>
  );
}

/** Bánh chưng gói lá dong, buộc lạt; rộng 40. */
export function BanhChung(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <path d="M-18-26L-9-33H24L15-26z" fill="#a4dc7a" />
      <path d="M15-26L24-33V-7L15 0z" fill="#2c7040" />
      <rect x="-18" y="-26" width="33" height="26" rx="2.500" fill="url(#hungvuong-green)" />
      <path
        d="M-7-26V0M5-26V0M-18-17.500H15M-18-8.500H15M-7-26L1.500-33M5-26L13.500-33M15-17.500L24-24M15-8.500L24-15"
        stroke="#fff0b4"
        strokeWidth="1.700"
      />
    </g>
  );
}

/** Đĩa bánh giầy trắng tròn. */
export function BanhGiay(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <path d="M-19-6Q-20-18 0-18T19-6Q19 0 0 0T-19-6z" fill="url(#hungvuong-ivory)" />
      <path
        d="M-13-12Q-8-15.500 0-15.500"
        fill="none"
        stroke="#fff"
        strokeWidth="2.600"
        strokeLinecap="round"
      />
      <path
        d="M-22-2Q0 5 22-2"
        fill="none"
        stroke="#3f9a50"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </g>
  );
}

/** Mâm lễ: chồng bánh chưng bánh giầy trên án gỗ phủ vải đỏ; rộng 100. */
export function OfferingTable(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <ellipse rx="52" ry="5" fill="#3a2410" opacity="0.24" />
      <path d="M-42 0L-38-28H38L42 0H33L31-18H-31L-33 0z" fill="url(#hungvuong-wood)" />
      <path d="M-46-26H46V-34H-46z" fill="url(#hungvuong-bronzedark)" />
      <path
        d="M-36-34H36V-20L27-14 18-20 9-14 0-20-9-14-18-20-27-14-36-20z"
        fill="url(#hungvuong-red)"
      />
      <path
        d="M-36-20L-27-14-18-20-9-14 0-20 9-14 18-20 27-14 36-20"
        fill="none"
        stroke="#ffd43c"
        strokeWidth="2.200"
      />
      <BanhChung x={-24} y={-34} s={0.82} />
      <BanhChung x={8} y={-34} s={0.82} />
      <BanhChung x={-8} y={-58} s={0.78} />
      <BanhGiay x={36} y={-34} s={0.62} />
      <BanhGiay x={36} y={-44} s={0.54} />
    </g>
  );
}

/** Cờ hội năm màu, viền răng cưa; góc trên bên trái ở gốc, cạnh 40. */
export function FestivalFlag({ flip = false, ...place }: ArtProps & { flip?: boolean }) {
  return (
    <g transform={`${at(place)}${flip ? ' scale(-1 1)' : ''}`}>
      <path d={flagTeeth(40, 5)} fill="#2f7fd0" />
      <path d="M0 0H40V40H0z" fill="#2f7fd0" />
      <path d="M0 5H35V35H0z" fill="#3fa050" />
      <path d="M0 10H30V30H0z" fill="#fff6dc" />
      <path d="M0 14.500H25.500V25.500H0z" fill="#ffcf2e" />
      <path d="M0 18H21V22H0z" fill="#e0301f" />
    </g>
  );
}

/** Cờ hội trên cán cao, lá cờ là mảnh riêng nên phấp phới. */
export function PlacedFestivalFlag({ flip = false, ...props }: ActorProps & { flip?: boolean }) {
  const box = FOLK_BOX;
  return (
    <Place {...props} box={box}>
      <Piece box={box}>
        <path d="M0 2V-118" stroke="#a8683a" strokeWidth="3.600" strokeLinecap="round" />
        <path d="M-3-118L0-128 3-118z" fill="#ffd43c" />
      </Piece>
      <Piece box={box} pivot={[0, -96]} className="theme-rock hungvuong-flag">
        <FestivalFlag x={flip ? -1 : 1} y={-114} s={0.94} flip={flip} />
      </Piece>
    </Place>
  );
}

/** Lọng vàng che kiệu, cán ở gốc. */
export function Parasol(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <path d="M0 0V-86" stroke="#c4301f" strokeWidth="3.400" strokeLinecap="round" />
      <path d="M-34-72Q-28-92 0-94T34-72Q0-80-34-72z" fill="url(#hungvuong-gold)" />
      <path d="M-34-72Q0-80 34-72L33-58Q0-67-33-58z" fill="url(#hungvuong-red)" />
      <path
        d="M-33-59v6M-22-62v6M-11-64v6M0-64.500v6M11-64v6M22-62v6M33-59v6"
        stroke="#ffd43c"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cy="-96" r="3.400" fill="#ffd43c" />
    </g>
  );
}

/** Trống đồng dựng đứng; mặt trống ở trên, tang phình, lưng thắt, chân choãi. Rộng 112, cao 82. */
export function BronzeDrum(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <ellipse rx="54" ry="7" fill="#3a2410" opacity="0.28" />
      <path
        d="M-50-70Q-62-54-46-44-34-36-35-22L-46-2Q0 9 46-2L35-22Q34-36 46-44 62-54 50-70z"
        fill="url(#hungvuong-bronze)"
      />
      <path
        d="M20-70Q30-44 22-22L28 2Q40 1 46-2L35-22Q34-36 46-44 62-54 50-70z"
        fill="#6e3f1c"
        opacity="0.24"
      />
      <path
        d="M-53-57Q0-44 53-57M-44-43Q0-32 44-43M-35-24Q0-15 35-24M-43-7Q0 3 43-7"
        fill="none"
        stroke="#8a5424"
        strokeWidth="2.200"
      />
      <path
        d="M-40-33Q0-22 40-33"
        fill="none"
        stroke="#8a5424"
        strokeWidth="6"
        strokeDasharray="2.400 4"
        opacity="0.7"
      />
      {[-32, -11, 11, 32].map((x) => (
        <path
          key={x}
          d={LAC_GLYPH}
          transform={`translate(${x} ${-49.5 + 0.0036 * (900 - x * x)}) scale(0.62)`}
          fill="#8a5424"
        />
      ))}
      <path
        d="M-46-44q-10 2-11 9M46-44q10 2 11 9"
        fill="none"
        stroke="url(#hungvuong-bronzedark)"
        strokeWidth="4.600"
        strokeLinecap="round"
      />
      <ellipse cy="-70" rx="52" ry="16" fill="#8a5424" />
      <ellipse cy="-72" rx="52" ry="15.500" fill="#ffdf94" />
      <g transform="translate(0 -72) scale(1 0.3)">
        <circle r="45" fill="none" stroke="#a8682c" strokeWidth="3" />
        <path d={teeth(28, 33, 42)} fill="#a8682c" />
        <circle r="31" fill="none" stroke="#a8682c" strokeWidth="3" />
        <path d={drumStar(12, 27, 10)} fill="#a8682c" />
      </g>
    </g>
  );
}

/** Vòng âm thanh lan từ mặt trống. */
export function DrumSound() {
  return (
    <Piece box={DRUM_BOX} pivot={[0, -72]} className="hungvuong-sound">
      <ellipse cy="-72" rx="58" ry="19" fill="none" stroke="#ffe27a" strokeWidth="3.400" />
    </Piece>
  );
}

/** Vỏ trứng dựng đứng, tâm đáy ở gốc, cao 40. */
const EGG = 'M0 0C-12 0-16.500-9-15.500-17S-7-40 0-40 14-26 15.500-17 12 0 0 0z';
/** Nửa vỏ dưới với mép nứt. */
const SHELL =
  'M-15.500-17L-10-22-5-16 0-22 5-16 10-22 15.500-17C16.500-9 12 0 0 0S-16.500-9-15.500-17z';
const CAP =
  'M-14-23L-9.500-19-4.500-25 0.500-19 5.500-25 10-19 14-23C12-32 6-40 0-40S-12-32-14-23z';

function BabyHead({ hair }: { hair: 'tuft' | 'buns' | 'spike' }) {
  return (
    <>
      <circle cy="-30" r="14.500" fill="#33222e" />
      {hair === 'buns' && (
        <path
          d={blobs([
            [-11, -43, 5.5],
            [11, -43, 5.5],
          ])}
          fill="#33222e"
        />
      )}
      {hair === 'tuft' && <path d="M-4-43Q-6-52 2-54 0-49 6-50 6-45 4-42z" fill="#33222e" />}
      {hair === 'spike' && <path d="M-9-41L-8-49-2-45 1-52 5-45 10-48 9-40z" fill="#33222e" />}
      <path d="M-13-29Q-13-39 0-39T13-29Q13-16 0-16T-13-29z" fill="#ffdcb8" />
      <path d="M-13-29Q-13-44 0-44T13-29Q9-37 4-38-3-34-9-37-12-34-13-29z" fill="#33222e" />
      <ellipse cx="-5" cy="-27.500" rx="2.300" ry="3" fill="#3a2436" />
      <ellipse cx="5" cy="-27.500" rx="2.300" ry="3" fill="#3a2436" />
      <circle cx="-5.800" cy="-28.700" r="0.900" fill="#fff" />
      <circle cx="4.200" cy="-28.700" r="0.900" fill="#fff" />
      <circle cx="-9" cy="-23" r="2.500" fill="#ff8f86" opacity="0.65" />
      <circle cx="9" cy="-23" r="2.500" fill="#ff8f86" opacity="0.65" />
      <path d="M-4-23Q0-21.500 4-23 3-18 0-18T-4-23z" fill="#a8243a" />
    </>
  );
}

const EGG_KIDS = [
  { x: -42, y: -10, turn: -10, hair: 'tuft', delay: 0 },
  { x: 2, y: -26, turn: 3, hair: 'buns', delay: -2.2 },
  { x: 45, y: -10, turn: 12, hair: 'spike', delay: -4.4 },
] as const;

const EGGS_BACK = [
  [-24, -20, -8],
  [25, -20, 9],
  [-62, -8, -20],
  [64, -8, 20],
] as const;

/** Bọc trăm trứng: các bé tí ló đầu khỏi vỏ trứng, vài quả còn lắc lư. */
export function PlacedEggs(props: ActorProps) {
  const box = EGGS_BOX;
  return (
    <Place {...props} box={box}>
      <Piece box={box}>
        <ellipse rx="80" ry="6" fill="#3a2410" opacity="0.24" />
        <path d="M-78-14Q-84-2-66 0H66Q84-2 78-14 0-34-78-14z" fill="#bc1f1c" />
      </Piece>
      {EGGS_BACK.map(([x, y, turn], i) => (
        <Piece
          key={x}
          box={box}
          pivot={[x, y]}
          className="theme-rock hungvuong-egg"
          delay={i * -1.7}
        >
          <g transform={`translate(${x} ${y}) rotate(${turn}) scale(0.92)`}>
            <path d={EGG} fill="url(#hungvuong-egg)" stroke="#e0b878" strokeWidth="1" />
            <path
              d="M-7-26Q-6-32-2-34"
              fill="none"
              stroke="#fff"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        </Piece>
      ))}
      {EGG_KIDS.map(({ x, y, turn, hair, delay }) => (
        <PieceGroup
          key={x}
          box={box}
          pivot={[x, y]}
          className="theme-rock hungvuong-egg"
          delay={delay}
        >
          <Piece box={box} pivot={[x, y - 10]} className="hungvuong-peek" delay={delay}>
            <g transform={`translate(${x} ${y}) rotate(${turn})`}>
              <g transform="translate(0 -2)">
                <BabyHead hair={hair} />
                <path
                  d={CAP}
                  transform="translate(2 -21) rotate(9) scale(0.84)"
                  fill="url(#hungvuong-egg)"
                  stroke="#e0b878"
                  strokeWidth="1"
                />
              </g>
            </g>
          </Piece>
          <Piece box={box}>
            <g transform={`translate(${x} ${y}) rotate(${turn}) scale(1.16 1)`}>
              <path d={SHELL} fill="url(#hungvuong-egg)" stroke="#e0b878" strokeWidth="1" />
            </g>
          </Piece>
        </PieceGroup>
      ))}
      <Piece box={box}>
        <path
          d="M-80-12Q-60-4-40-11-20-2 0-11 20-2 40-11 60-4 80-12 86 2 66 4H-66Q-86 2-80-12z"
          fill="url(#hungvuong-red)"
        />
        <path
          d="M-80-12Q-60-4-40-11-20-2 0-11 20-2 40-11 60-4 80-12"
          fill="none"
          stroke="#ffd43c"
          strokeWidth="2.600"
        />
      </Piece>
    </Place>
  );
}

const LAC_COLORS = {
  gold: ['#ffd866', '#ffeaa0', '#c8781e'],
  white: ['#fff4dc', '#ffffff', '#d99a4c'],
} as const;

/** Chim Lạc mỏ dài, mào dài, đuôi xòe như hình trên mặt trống đồng; bay sang phải. */
export function LacBird({
  color = 'gold',
  delay,
}: {
  color?: keyof typeof LAC_COLORS;
  delay?: number;
}) {
  const box = LAC_BOX;
  const [body, wing, line] = LAC_COLORS[color];
  return (
    <>
      <Piece box={box} pivot={[2, -2]} className="theme-beat quockhanh-flap-far" delay={delay}>
        <path d="M12-4Q10-28-10-40-8-32-14-34-10-26-18-26-12-20-18-16-8-10-6 0z" fill={line} />
      </Piece>
      <Piece box={box}>
        <path
          d="M-10-2L-52-12-44-4-54 0-43 4-50 12-10 7z"
          fill={body}
          stroke={line}
          strokeWidth="1.400"
          strokeLinejoin="round"
        />
        <path d="M-16 0L-44-6M-16 2.500L-45 1.500M-16 5L-42 8" stroke={line} strokeWidth="1.200" />
        <path
          d="M-14-3Q0-9 12-7 20-16 28-15 34-14 36-10L54-6 35-4Q28-1 22 5 8 12-6 9-14 7-14-3z"
          fill={body}
          stroke={line}
          strokeWidth="1.400"
          strokeLinejoin="round"
        />
        <path d="M28-14Q14-26-2-26 8-20 12-16 6-17 2-16 14-10 24-10z" fill={line} />
        <circle cx="28.500" cy="-9.500" r="2.300" fill="#3a2436" />
        <circle cx="28" cy="-10.300" r="0.800" fill="#fff" />
      </Piece>
      <Piece box={box} pivot={[2, 0]} className="theme-beat quockhanh-flap" delay={delay}>
        <path
          d="M14-1Q8-28-16-42-12-33-20-34-15-26-24-25-17-19-25-15-15-11-17-4-8-1-6 5 6 7 14-1z"
          fill={wing}
          stroke={line}
          strokeWidth="1.400"
          strokeLinejoin="round"
        />
        <path
          d="M6-3Q0-20-14-32M2 0Q-6-14-18-24M-2 2Q-8-7-19-14"
          fill="none"
          stroke={line}
          strokeWidth="1.300"
        />
      </Piece>
    </>
  );
}

/** Bụi dưa hấu của Mai An Tiêm; rộng 110. */
export function MelonPatch(place: ArtProps) {
  const melon = (x: number, y: number, s: number) => (
    <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cy="-14" rx="22" ry="14.500" fill="url(#hungvuong-leaf)" />
      <path
        d="M-20-18l5-3 5 3 6-4 5 4 6-4 5 3 6-1M-21.500-11l6-2 5 3 6-4 5 4 6-4 5 3 9-1M-16-4l5-2 5 3 6-3 5 3 6-3 5 1"
        fill="none"
        stroke="#1f6b3c"
        strokeWidth="3"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d="M-13-23Q-6-27 2-27"
        stroke="#e8ffc4"
        strokeWidth="2.400"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M19-20q5-3 4-9"
        stroke="#6a8a3a"
        strokeWidth="2.800"
        fill="none"
        strokeLinecap="round"
      />
    </g>
  );
  return (
    <g transform={at(place)}>
      <ellipse rx="58" ry="5" fill="#3a2410" opacity="0.2" />
      <path
        d="M-56-2Q-40-20-24-6-8-22 8-6 26-20 40-6 52-14 58-1"
        fill="none"
        stroke="#4a9a48"
        strokeWidth="3"
      />
      {melon(-32, 0, 0.9)}
      {melon(26, -1, 1)}
      <g transform="translate(-4 4) scale(0.86)">
        <path d="M-19-14Q-17 1 0 1T19-14z" fill="#3a8c4c" />
        <ellipse cy="-14" rx="19" ry="8" fill="#f4ffd8" />
        <ellipse cy="-14" rx="16.500" ry="6.200" fill="#ff4f54" />
        <path
          d="M-9-15h.1M-3-12h.1M3-16h.1M9-13h.1M-3-17h.1"
          stroke="#3a1c24"
          strokeWidth="2.400"
          strokeLinecap="round"
        />
      </g>
      <path
        d="M-58 0q2-12 12-12 0 8-6 13zM44 0q2-14 14-13 1 9-6 14zM6-2q0-10 9-11 2 8-3 12z"
        fill="#6cc25c"
      />
    </g>
  );
}

/** Biển đá giữa sân: ngày giỗ Tổ; rộng 190. */
export function FeastSign(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <ellipse rx="104" ry="5" fill="#3a2410" opacity="0.24" />
      <path d="M-94 2L-86-8H86L94 2z" fill="url(#hungvuong-bronzedark)" />
      <path
        d="M-84-8V-40Q-84-46-78-46H-40Q-28-62 0-62T40-46H78Q84-46 84-40V-8z"
        fill="url(#hungvuong-red)"
        stroke="#ffd43c"
        strokeWidth="3"
      />
      <g transform="translate(0 -47)">
        <circle r="11.500" fill="#ffdf7a" />
        <circle r="10" fill="none" stroke="#a8541c" strokeWidth="1.400" />
        <path d={drumStar(8, 8, 3)} fill="#a8541c" />
      </g>
      <text
        y="-16"
        textAnchor="middle"
        fontSize="19"
        fontWeight="800"
        fill="#ffee9a"
        textLength="146"
        lengthAdjust="spacingAndGlyphs"
      >
        MÙNG 10 THÁNG 3
      </text>
      {[-70, 70].map((x) => (
        <path
          key={x}
          d={LAC_GLYPH}
          transform={`translate(${x * 0.84} -38) scale(${x < 0 ? 0.76 : -0.76} 0.76)`}
          fill="#ffd43c"
        />
      ))}
    </g>
  );
}

/** Mũ lông chim, đặt tâm vành mũ ở gốc; cao 46. */
export function FeatherFan({ colors }: { colors: readonly string[] }) {
  return colors.map((fill, i) => {
    const turn = (i - (colors.length - 1) / 2) * (124 / colors.length);
    return (
      <g key={i} transform={`rotate(${turn.toFixed(1)})`}>
        <path
          d="M-3.500-8Q-8-28 0-42 8-28 3.500-8z"
          fill={fill}
          stroke="#8a4a20"
          strokeWidth="0.900"
        />
        <path d="M0-10V-34" stroke="#8a4a20" strokeWidth="1.100" opacity="0.6" />
      </g>
    );
  });
}
