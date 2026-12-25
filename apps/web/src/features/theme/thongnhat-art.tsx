import { FLAG, flagStar } from './quockhanh-shapes';
import { TurtleTower } from './quockhanh-art';
import { type ActorProps, Gradient, Piece, PieceGroup, Place } from './rig';
import { CRANE_BOX, gear, KITE_BOX } from './thongnhat-shapes';
import { blobs, rays } from './trungthu-shapes';

/**
 * Cảnh vật của theme 30/4 - 1/5, tất cả tự vẽ; đứng trên gốc (0, 0). Lá cờ, mây, cây và chim bồ câu dùng
 * lại của theme Quốc khánh nên nền phải đặt `ArtDefs` của cả hai theme.
 */

type Stops = readonly (readonly [offset: number, color: string, opacity?: number])[];

const two = (from: string, to: string): Stops => [
  [0, from],
  [1, to],
];

const VERTICAL: Record<string, Stops> = {
  helmet: two('#ffe04a', '#f7a81a'),
  helmetwhite: two('#ffffff', '#cfdcec'),
  helmetred: two('#ff6a4c', '#cc1f1c'),
  vest: two('#ff9a3c', '#f06a1c'),
  coat: two('#ffffff', '#dbe7f4'),
  overall: two('#4f93e6', '#2560b4'),
  sky: two('#a8e2ff', '#5ab6f0'),
  brown: two('#b07848', '#7c4c2c'),
  navy: two('#4a5c88', '#2a3760'),
  greenwear: two('#6cc68a', '#2f8f5e'),
  red: two('#ff5a44', '#cc1a1c'),
  gold: two('#ffec8a', '#f4a81c'),
  cream: two('#fffaf0', '#ecdcc0'),
  glass: two('#9adcf4', '#3f8fc0'),
  window: two('#fff6cc', '#ffd98a'),
  blue: two('#4fa4ee', '#1f62b8'),
  teal: two('#4fd0b4', '#1c8a7c'),
  steel: two('#f4f8ff', '#a9bcd6'),
  concrete: two('#e6e9f0', '#b4bccc'),
  brick: two('#f08a5c', '#c4552f'),
  water: two('#9be6fa', '#3fa2dc'),
  leaf: two('#86d568', '#2f8c4e'),
  flame: two('#ff7a3c', '#e22a24'),
  rice: two('#ffe46a', '#e8ac24'),
  buffalo: two('#8a86a4', '#55506e'),
};

/** Màu chuyển dùng chung; đặt một lần ở đầu mỗi nền, không đặt trong phần tử `display: none`. */
export function ArtDefs() {
  return (
    <svg className="absolute size-0">
      <defs>
        {Object.entries(VERTICAL).map(([id, stops]) => (
          <Gradient key={id} id={`thongnhat-${id}`} stops={stops} />
        ))}
        <radialGradient id="thongnhat-halo">
          <stop offset="0" stopColor="#fff0a0" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#ffc05a" stopOpacity="0.42" />
          <stop offset="1" stopColor="#ff9a5a" stopOpacity="0" />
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

/** Mặt trời bình minh, các tia dài ngắn xen kẽ. */
export function SunRays({ tone }: { tone: 'night' | 'day' }) {
  const [disc, beam] = tone === 'day' ? ['#ffe27a', '#ffd04a'] : ['#ffdc6a', '#ffb648'];
  return (
    <>
      <path d={rays(24, 72, 98, 2)} stroke={beam} strokeWidth="8" strokeLinecap="round" />
      <path d={rays(24, 72, 84, 2, 1)} stroke={beam} strokeWidth="6" strokeLinecap="round" />
      <circle r="62" fill={disc} />
      <circle r="52" fill="#fff2ae" opacity="0.6" />
    </>
  );
}

/** Hàng cột có đốt như lóng tre, nét riêng của mặt tiền Dinh. */
const bamboo = (from: number, to: number, step: number, top: number, bottom: number) =>
  Array.from(
    { length: Math.floor((to - from) / step) + 1 },
    (_, i) => `M${from + i * step} ${top}V${bottom}`,
  ).join('');

/** Dinh Độc Lập, rộng 316, cao 186 tính cả cán cờ; lá cờ đặt riêng bằng `PlacedFlag`. */
export function Palace({ dim, ...place }: ArtProps & { dim?: string }) {
  const wall = dim ?? 'url(#thongnhat-cream)';
  const slab = dim ?? '#ffffff';
  const glass = dim ?? 'url(#thongnhat-glass)';
  return (
    <g transform={at(place)}>
      <path d="M0-128V-186" stroke={dim ?? '#fff3d6'} strokeWidth="3.600" strokeLinecap="round" />
      <circle cy="-187" r="3.800" fill={dim ?? '#ffd43c'} />
      <path d="M-34-108H34V-128H-34z" fill={wall} />
      <path d="M-42-126H42V-133H-42z" fill={slab} />
      <path d="M-118-80H118V-104H-118z" fill={wall} />
      <path d="M-126-102H126V-110H-126z" fill={slab} />
      <path d="M-146-38H146V-76H-146z" fill={glass} />
      <path d="M-156-74H156V-83H-156z" fill={slab} />
      <path d="M-146 0H146V-36H-146z" fill={wall} />
      <path d="M-156-33H156V-42H-156z" fill={slab} />
      <path d="M-164 0H164V-7H-164z" fill={slab} />
      {!dim && (
        <>
          <path d="M-26-110H26V-125H-26zM-110-83H110V-100H-110z" fill={glass} />
          <path
            d="M-13-125v15M0-125v15M13-125v15M-92-100v17M-74-100v17M-56-100v17M-38-100v17M-20-100v17M0-100v17M20-100v17M38-100v17M56-100v17M74-100v17M92-100v17"
            stroke="#ffffff"
            strokeWidth="3"
          />
          <path
            d={bamboo(-140, 140, 11.6, -72, -44)}
            stroke="#ffffff"
            strokeWidth="6.600"
            strokeLinecap="round"
            strokeDasharray="4 5.300"
          />
          <path
            d="M-136-7V-31H-116V-7zM-106-7V-31H-86V-7zM-76-7V-31H-56V-7zM136-7V-31H116V-7zM106-7V-31H86V-7zM76-7V-31H56V-7z"
            fill="#7a5c4a"
          />
          <path
            d="M-136-19H-116M-106-19H-86M-76-19H-56M136-19H116M106-19H86M76-19H56"
            stroke="#ffe6b0"
            strokeWidth="2.400"
          />
          <path d="M-44-33H44V-86H-44z" fill={wall} />
          <path d="M-36-44H36V-78H-36z" fill={glass} />
          <path d="M-24-78V-44M-8-78V-44M8-78V-44M24-78V-44" stroke="#ffffff" strokeWidth="5" />
          <path d="M-48-84H48V-91H-48zM-50-36H50V-45H-50z" fill={slab} />
          <path d="M-38 0V-36H38V0z" fill="#6b4a3c" />
          <path d="M-24-4V-30H24V-4z" fill="#ffdf9a" />
          <path d="M-38-36V0M-13-36V0M13-36V0M38-36V0" stroke="#ffffff" strokeWidth="5.600" />
          <path
            d="M-156-42H156M-156-74H156M-126-102H126"
            stroke="#d8c4a0"
            strokeWidth="1.600"
            opacity="0.8"
          />
        </>
      )}
    </g>
  );
}

/** Cầu Hiền Lương: nửa phía bắc sơn xanh, nửa phía nam sơn vàng. Rộng 260. */
export function HienLuong({ dim, ...place }: ArtProps & { dim?: string }) {
  const half = (side: 1 | -1, fill: string, line: string) => (
    <g transform={`scale(${side} 1)`} fill="none" stroke={dim ?? fill}>
      <path d="M0-4L130 2" strokeWidth="8" />
      <path d="M0-26L130-20" strokeWidth="4" />
      <path
        d={Array.from({ length: 6 }, (_, i) => {
          const x = i * 21.6;
          return `M${x} ${-26 + i}V-4M${x} ${-26 + i}L${x + 21.6} -4M${x + 21.6} ${-25 + i}L${x} -4`;
        }).join('')}
        stroke={dim ?? line}
        strokeWidth="2.400"
      />
      <path d="M118 4V-46M132 4V-46M114-46H136" strokeWidth="4.600" strokeLinecap="round" />
    </g>
  );
  return (
    <g transform={at(place)}>
      {!dim && (
        <>
          <path d="M-176 22Q0 6 176 22V40H-176z" fill="url(#thongnhat-water)" />
          <path
            d="M-120 24h30M-34 20h26M50 24h34M110 28h22"
            stroke="#ecfcff"
            strokeWidth="2.200"
            strokeLinecap="round"
            opacity="0.85"
          />
        </>
      )}
      <path
        d="M-92 0V24M-46 0V24M0-4V24M46 0V24M92 0V24"
        stroke={dim ?? '#8f8a9a'}
        strokeWidth="6"
        strokeLinecap="round"
      />
      {half(-1, '#2f86e0', '#7cc0ff')}
      {half(1, '#ffc22e', '#ffe48a')}
    </g>
  );
}

/** Hồ Gươm: Tháp Rùa giữa hồ và cầu Thê Húc đỏ. Rộng 330. */
export function SwordLake(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <path
        d="M-166 4Q-164-13-70-13H90Q168-13 168 5 160 22 0 22T-166 4z"
        fill="#e9d9b4"
        opacity="0.9"
      />
      <path
        d="M-158 4Q-156-9-70-9H88Q160-9 160 4 152 17 0 17T-158 4z"
        fill="url(#thongnhat-water)"
      />
      <path
        d="M-120-1h34M-20 10h40M96 8h34"
        stroke="#ecfcff"
        strokeWidth="2.400"
        strokeLinecap="round"
        opacity="0.9"
      />
      <ellipse cx="-58" cy="1" rx="54" ry="8" fill="url(#thongnhat-leaf)" />
      <TurtleTower x={-58} y={-3} s={1.62} fill="url(#quockhanh-stone)" light="#6f5a50" />
      <path
        d="M10-2Q80-46 152-6"
        fill="none"
        stroke="#cc1f1c"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M10-15Q80-59 152-19M22-8v-15M40-17v-15M58-24v-15M78-27v-15M98-25v-15M116-20v-15M134-13v-14"
        fill="none"
        stroke="#ff6a4c"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M36-14V8M60-22V11M84-24V12M108-20V11M130-12V9"
        stroke="#a8161a"
        strokeWidth="3.600"
        strokeLinecap="round"
      />
    </g>
  );
}

/** Ruộng bậc thang trên sườn đồi, rộng 300. */
export function Terraces({ colors, ...place }: ArtProps & { colors: readonly string[] }) {
  return (
    <g transform={at(place)}>
      {colors.map((fill, i) => {
        const w = 150 - i * 25;
        const y = -i * 14;
        const lean = i * 7;
        return (
          <path
            key={i}
            d={`M${-w + lean} ${y + 12}Q${-w * 0.7 + lean} ${y - 13} ${-w * 0.1 + lean} ${y - 9}T${w * 0.62 + lean} ${y - 10} ${w + lean} ${y + 12}z`}
            fill={fill}
            stroke="#ffffff"
            strokeOpacity="0.28"
            strokeWidth="2"
          />
        );
      })}
    </g>
  );
}

/** Tuabin gió trên đồi, cánh quay; cao chừng 100. */
export function Turbine({ fill, ...props }: ActorProps & { fill: string }) {
  const box = [-50, -120, 100, 124] as const;
  return (
    <Place {...props} box={box}>
      <Piece box={box}>
        <path d="M-3.500 0L-1.600-72H1.600L3.500 0z" fill={fill} />
      </Piece>
      <Piece box={box} pivot={[0, -72]} className="thongnhat-spin">
        {[0, 120, 240].map((turn) => (
          <path
            key={turn}
            transform={`translate(0 -72) rotate(${turn})`}
            d="M-2 0Q-7-14-1-42 5-14 2 0z"
            fill={fill}
          />
        ))}
        <circle cy="-72" r="4" fill={fill} />
      </Piece>
    </Place>
  );
}

/** Tòa nhà đang xây: khung bê tông, giàn giáo, vài chú thợ ló đầu ra. Rộng 170, cao 150. */
export function BuildingSite(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <path d="M-74 0V-112H40V-78H78V0z" fill="#5f7fb0" opacity="0.55" />
      <path d="M-74-2H-20V-40H-74zM22-40H78V-78H22z" fill="url(#thongnhat-brick)" />
      <path
        d="M-74-30H-20M-74-20H-20M-74-10H-20M22-68H78M22-58H78M22-48H78M-62-40V-30M-46-30V-20M-62-20V-10M-32-20V-10M36-78V-68M56-68V-58M36-58V-48"
        stroke="#ffd0a8"
        strokeWidth="1.500"
        opacity="0.8"
      />
      <path
        d="M-79 0V-120H-69V0zM-25 0V-120H-15V0zM17 0V-118H27V0zM73 0V-82H83V0z"
        fill="#c3cad9"
      />
      <path d="M-84-40H86V-47H-84zM-84-78H86V-85H-84zM-84-116H44V-123H-84z" fill="#e6e9f0" />
      <path
        d="M-78-124v-14M-73-124v-11M-24-124v-14M-18-124v-11M18-118v-14M25-118v-11M75-86v-13M80-86v-10"
        stroke="#c46a3c"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M-15 0V-34H17V0z" fill="#3f5a8c" opacity="0.6" />
      <path
        d="M-94 4V-104M-94-20H-79M-94-60H-79M-94-98H-79M-94-20L-79-60M-94-60L-79-98"
        fill="none"
        stroke="#ffc22e"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {[
        [-47, -85, '#ffd24a'],
        [1, -123, '#ff8a3c'],
        [52, -85, '#ffffff'],
      ].map(([x, y, hat]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M-9 0Q-9-9 0-9T9 0z" fill="#ff9a3c" />
          <circle cy="-15" r="8" fill="#fcd2aa" />
          <path d="M-9.500-16Q-9-26 0-26T9.500-16z" fill={hat as string} />
          <path d="M-11-16H11" stroke={hat as string} strokeWidth="2.600" strokeLinecap="round" />
          <circle cx="-3" cy="-12.500" r="1.300" fill="#3a2436" />
          <circle cx="3" cy="-12.500" r="1.300" fill="#3a2436" />
          <path d="M8-4L17-15" stroke="#ff9a3c" strokeWidth="4" strokeLinecap="round" />
          <circle cx="17.500" cy="-16" r="2.600" fill="#fcd2aa" />
        </g>
      ))}
      <rect x="28" y="-34" width="42" height="26" rx="4" fill="#ffc22e" />
      <path d={gear(8.5)} transform="translate(49 -21)" fill="#1f62b8" />
      <circle cx="49" cy="-21" r="3" fill="#ffc22e" />
    </g>
  );
}

/** Cần cẩu tháp có mặt cười, móc cẩu đung đưa tấm biển 1 - 5. */
export function PlacedCrane(props: ActorProps) {
  const box = CRANE_BOX;
  return (
    <Place {...props} box={box}>
      <Piece box={box}>
        <path d="M-18 0H18V-8H-18z" fill="url(#thongnhat-concrete)" />
        <path
          d={`M-9-6V-150M9-6V-150${Array.from({ length: 9 }, (_, i) => `M-9 ${-6 - i * 16}L9 ${-22 - i * 16}M9 ${-6 - i * 16}L-9 ${-22 - i * 16}`).join('')}`}
          fill="none"
          stroke="#f5a81c"
          strokeWidth="3"
        />
      </Piece>
      <PieceGroup box={box} pivot={[0, -152]} className="theme-rock thongnhat-crane">
        <Piece box={box}>
          <path
            d="M0-190L-52-164M0-190L74-164M0-190L122-164"
            stroke="#8a94ac"
            strokeWidth="1.800"
          />
          <path
            d={`M-58-164H132M-58-154H126${Array.from({ length: 15 }, (_, i) => `M${-58 + i * 12.6}-154l6.300-10 6.300 10`).join('')}`}
            fill="none"
            stroke="#ffc22e"
            strokeWidth="2.800"
            strokeLinejoin="round"
          />
          <path d="M-5-164L0-192 5-164z" fill="#f5a81c" />
          <path d="M-62-166H-40V-142H-62z" fill="url(#thongnhat-concrete)" />
          <rect x="-15" y="-166" width="32" height="30" rx="8" fill="url(#thongnhat-red)" />
          <rect x="-10" y="-162" width="22" height="18" rx="5" fill="#dff6ff" />
          <ellipse cx="-3" cy="-154" rx="2.600" ry="3.600" fill="#3a2436" />
          <ellipse cx="6" cy="-154" rx="2.600" ry="3.600" fill="#3a2436" />
          <path
            d="M-4-142Q1-137 7-142"
            fill="none"
            stroke="#ffe9c0"
            strokeWidth="2.400"
            strokeLinecap="round"
          />
        </Piece>
        <Piece box={box} pivot={[92, -154]} className="theme-rock thongnhat-load">
          <path d="M86-158H98V-150H86z" fill="#5a6684" />
          <path d="M92-152V-112M92-112L66-96M92-112L118-96" stroke="#5a6684" strokeWidth="2.200" />
          <rect
            x="58"
            y="-97"
            width="68"
            height="36"
            rx="7"
            fill="url(#thongnhat-red)"
            stroke="#ffe27a"
            strokeWidth="3"
          />
          <text
            x="92"
            y="-70.500"
            textAnchor="middle"
            fontSize="25"
            fontWeight="800"
            fill="#fff3a0"
            textLength="50"
            lengthAdjust="spacingAndGlyphs"
          >
            1 - 5
          </text>
        </Piece>
      </PieceGroup>
    </Place>
  );
}

/** Nhà máy mái răng cưa, tấm pin mặt trời, hai ống khói sọc. Rộng 260, cao 150. */
export function Factory(place: ArtProps) {
  return (
    <g transform={at(place)}>
      {[72, 100].map((x, i) => (
        <g key={x}>
          <path d={`M${x - 9}-40L${x - 7} ${-140 + i * 18}H${x + 7}L${x + 9}-40z`} fill="#ffffff" />
          <path
            d={`M${x - 7.4} ${-128 + i * 18}h14.800v13h-15.200zM${x - 8} ${-100 + i * 18}h16v13h-16.300z`}
            fill="#ff5a44"
          />
        </g>
      ))}
      <path d="M-126 0V-62H126V0z" fill="url(#thongnhat-cream)" />
      <path d="M-130-60L-130-92-78-60-78-92-26-60-26-92 26-60z" fill="url(#thongnhat-blue)" />
      <path
        d="M-124-64V-80L-98-64zM-72-64V-80L-46-64zM-20-64V-80L6-64z"
        fill="url(#thongnhat-window)"
      />
      <path d="M30-60L44-84H128L122-60z" fill="#24508c" />
      <path
        d="M37-72H125M58-84L48-60M80-84L74-60M102-84L100-60"
        stroke="#8fd0ff"
        strokeWidth="1.800"
      />
      <path d="M-130-62H130V-55H-130z" fill="#2560b4" />
      {[-104, -68, 74, 104].map((x) => (
        <g key={x}>
          <rect x={x - 12} y="-44" width="24" height="20" rx="4" fill="url(#thongnhat-window)" />
          <path d={`M${x}-44v20M${x - 12}-34h24`} stroke="#c98f5c" strokeWidth="2" />
        </g>
      ))}
      <path d="M-34 0V-38Q-34-46-26-46H26Q34-46 34-38V0z" fill="#2560b4" />
      <path d="M-28 0V-34H28V0z" fill="url(#thongnhat-window)" />
      <path d="M-28-24H28M-28-14H28" stroke="#e8b45c" strokeWidth="2" />
      <path d={gear(19, 9)} transform="translate(0 -62)" fill="url(#thongnhat-gold)" />
      <circle cy="-62" r="10" fill="#cc1a1c" />
      <path d={flagStar(7.5, 0, -61.5)} fill="#ffeb00" />
    </g>
  );
}

const FLAME_LEAVES = blobs([
  [-44, -78, 20],
  [-20, -86, 24],
  [10, -88, 26],
  [40, -80, 22],
  [0, -74, 26],
]);
const FLAME_BLOOMS = blobs([
  [-50, -84, 13],
  [-32, -98, 15],
  [-8, -106, 16],
  [18, -106, 16],
  [40, -94, 14],
  [54, -80, 10],
  [-18, -82, 10],
  [14, -84, 11],
]);

/** Cây phượng nở đỏ, tán xòe rộng 130. */
export function FlameTree(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <path
        d="M-7 0Q-2-26-5-48L-30-74M5-50L30-76M7 0Q3-26 5-50L0-78"
        fill="none"
        stroke="#8a5a3a"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path d="M-8 0Q-3-24-5-50H6Q3-24 9 0z" fill="#8a5a3a" />
      <path d={FLAME_LEAVES} fill="url(#thongnhat-leaf)" />
      <path d={FLAME_BLOOMS} fill="url(#thongnhat-flame)" />
      <path
        d={rays(5, 0.5, 4)}
        transform="translate(-34 -100)"
        stroke="#ffc85a"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d={rays(5, 0.5, 4)}
        transform="translate(6 -108)"
        stroke="#ffc85a"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d={rays(5, 0.5, 4)}
        transform="translate(38 -92)"
        stroke="#ffc85a"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </g>
  );
}

/** Tường gạch đang xây dở, chỗ thợ xây trát vữa. Rộng 64. */
export function BrickWall(place: ArtProps) {
  const row = (y: number, from: number, count: number) =>
    Array.from({ length: count }, (_, i) => `M${from + i * 16.4} ${y}h15v-8.600h-15z`).join('');
  return (
    <g transform={at(place)}>
      <ellipse cx="1" rx="38" ry="3.600" fill="#0d2a4a" opacity="0.25" />
      <path d="M-33 0V-37H-16V-46H16V-37H33V0z" fill="#e9e2d6" />
      <path
        d={`${row(-1, -32, 4)}${row(-19.4, -32, 4)}${row(-37.6, -15.5, 2)}`}
        fill="url(#thongnhat-brick)"
      />
      <path d="M-32-10.200h7v-8.600h-7zM24.500-10.200h7.500v-8.600h-7.500z" fill="#d9683e" />
      <path
        d={`${row(-10.2, -23.7, 3)}M-32-28.600h7v-8.600h-7zM24.500-28.600h7.500v-8.600h-7.500z${row(-28.6, -23.7, 3)}`}
        fill="#e67a4e"
      />
    </g>
  );
}

/** Bồn hoa xếp chữ giữa quảng trường, rộng 190. */
export function FlowerSign(place: ArtProps) {
  const dots = ['#ffd43c', '#ff6a8c', '#ffffff', '#ff8a3c'];
  return (
    <g transform={at(place)}>
      <ellipse rx="100" ry="5" fill="#0d2a4a" opacity="0.22" />
      <path d="M-88 0L-80-38Q0-46 80-38L88 0z" fill="url(#thongnhat-red)" />
      <text
        y="-10"
        textAnchor="middle"
        fontSize="27"
        fontWeight="800"
        fill="#ffee7a"
        textLength="136"
        lengthAdjust="spacingAndGlyphs"
      >
        30 - 4 • 1 - 5
      </text>
      <path
        d={blobs(
          Array.from({ length: 17 }, (_, i) => [
            -84 + i * 10.5,
            -39 - (1 - Math.abs(i - 8) / 8) * 4,
            6,
          ]),
        )}
        fill="url(#thongnhat-leaf)"
      />
      {Array.from({ length: 17 }, (_, i) => (
        <circle
          key={i}
          cx={-84 + i * 10.5}
          cy={-41 - (1 - Math.abs(i - 8) / 8) * 4}
          r="3.600"
          fill={dots[i % 4]}
        />
      ))}
      <path
        d="M-94 3Q0-5 94 3"
        fill="none"
        stroke="#4fb060"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </g>
  );
}

type KiteKind = 'diamond' | 'fish' | 'moon';

/** Cánh diều; đuôi là mảnh riêng, uốn chậm hơn thân. */
export function Kite({ kind }: { kind: KiteKind }) {
  const box = KITE_BOX;
  return (
    <>
      <Piece box={box} pivot={[0, 24]} className="theme-rock thongnhat-tail">
        {kind === 'moon' ? (
          <path
            d="M-10 6Q-18 40-6 66M10 6Q18 40 6 66"
            fill="none"
            stroke="#ffe27a"
            strokeWidth="3.600"
            strokeLinecap="round"
          />
        ) : (
          <>
            <path
              d="M0 26Q14 46 0 64T2 100"
              fill="none"
              stroke="#fff6e0"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {[
              [8, 46, '#ffd43c'],
              [-3, 68, '#ff7a94'],
              [0, 92, '#5cd0f0'],
            ].map(([x, y, fill]) => (
              <path
                key={y}
                transform={`translate(${x} ${y})`}
                d="M0 0L-10-5V5zM0 0L10-5V5z"
                fill={fill as string}
              />
            ))}
          </>
        )}
      </Piece>
      <Piece box={box}>
        {kind === 'diamond' && (
          <>
            <path d="M0-38L28-6 0 28-28-6z" fill="#ffd43c" />
            <path d="M0-38L28-6H0zM0 28L-28-6H0z" fill="#ff5a44" />
            <path d="M0-38V28M-28-6H28" stroke="#fff6e0" strokeWidth="1.800" />
            <circle cx="-6.500" cy="-8" r="3" fill="#3a2436" />
            <circle cx="6.500" cy="-8" r="3" fill="#3a2436" />
            <path
              d="M-5 0Q0 5 5 0"
              fill="none"
              stroke="#3a2436"
              strokeWidth="2.400"
              strokeLinecap="round"
            />
          </>
        )}
        {kind === 'fish' && (
          <>
            <path d="M0 12L-15 34H15z" fill="#ff8a3c" />
            <path d="M0-36Q24-20 20 4 12 22 0 24-12 22-20 4-24-20 0-36z" fill="#3fc0e8" />
            <path
              d="M-17-2Q-8 6 0-2 8 6 17-2M-13 10Q-6 17 0 10 6 17 13 10"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.600"
              strokeLinecap="round"
            />
            <path d="M-19-10L-36 4-18 6zM19-10L36 4 18 6z" fill="#ffd43c" />
            <circle cx="-8" cy="-16" r="5" fill="#fff" />
            <circle cx="8" cy="-16" r="5" fill="#fff" />
            <circle cx="-7.500" cy="-15" r="2.600" fill="#3a2436" />
            <circle cx="7.500" cy="-15" r="2.600" fill="#3a2436" />
          </>
        )}
        {kind === 'moon' && (
          <>
            <path
              d="M-38-14Q-22 8 0 8T38-14Q36 0 27 9 15 22 0 22T-27 9Q-36 0-38-14z"
              fill="#ff5a44"
            />
            <path d="M0-34Q14-20 9 14H-9Q-14-20 0-34z" fill="#ffd43c" />
            <path d="M-20-20Q0-34 20-20" fill="none" stroke="#fff6e0" strokeWidth="3.600" />
            <circle cx="-3.600" cy="-6" r="2" fill="#3a2436" />
            <circle cx="3.600" cy="-6" r="2" fill="#3a2436" />
            <path d={flagStar(5, 0, 7)} fill="#ff5a44" />
          </>
        )}
      </Piece>
    </>
  );
}

/** Mũ bảo hộ, vành ở y = 0, rộng 50. */
export function Helmet({
  tone = 'helmet',
  shade = '#e08a12',
  ...place
}: ArtProps & { tone?: 'helmet' | 'helmetwhite' | 'helmetred'; shade?: string }) {
  return (
    <g transform={at(place)}>
      <path d="M-21 0Q-22-26 0-26T21 0z" fill={`url(#thongnhat-${tone})`} />
      <path d="M-6-25.500Q0-26.200 6-25.500L7.500-2H-7.500z" fill="#fff" opacity="0.42" />
      <path d="M-15-8Q-14-18-9-21M15-8Q14-18 9-21" fill="none" stroke={shade} strokeWidth="1.800" />
      <path d="M-26 2Q-25-3-20-4 0-9 20-4 25-3 26 2 26 5 22 4 0-3-22 4-26 5-26 2z" fill={shade} />
    </g>
  );
}

/** Bó lúa chín, buộc ở gốc (0, 0). */
export function RiceSheaf(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <path
        d="M0 12L-8 20M0 12L0 22M0 12L8 20"
        stroke="#c98f2c"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M0 4Q-6-16-22-26M0 4Q-3-20-10-34M0 4Q1-22 4-36M0 4Q5-18 18-30M0 4Q9-10 28-18"
        fill="none"
        stroke="#d9a52c"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M-22-26Q-32-26-33-15M-10-34Q-19-38-24-30M4-36Q11-44 18-37M18-30Q28-34 32-25M28-18Q37-17 37-8"
        fill="none"
        stroke="url(#thongnhat-rice)"
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray="0.1 5"
      />
      <path d="M-6 2H6V9H-6z" fill={FLAG.red} />
    </g>
  );
}
