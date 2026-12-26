import type { CSSProperties, ReactNode } from 'react';
import { DOVE_BOX, FLAG, flagStar } from './quockhanh-shapes';
import { type ActorProps, type Box, Gradient, Piece, Place } from './rig';
import { blobs, rays } from './trungthu-shapes';

/** Cảnh vật và đồ vật của theme Quốc khánh, tất cả tự vẽ; đứng trên gốc (0, 0). */

type Stops = readonly (readonly [offset: number, color: string, opacity?: number])[];

const two = (from: string, to: string): Stops => [
  [0, from],
  [1, to],
];

const VERTICAL: Record<string, Stops> = {
  red: two('#f8483a', '#c4161a'),
  gold: two('#ffef9a', '#f3a91c'),
  skin: two('#ffe6cc', '#f9c09a'),
  tan: two('#f7cfa4', '#e2a06e'),
  white: two('#ffffff', '#dfe6f3'),
  pink: two('#ffb3cb', '#ee5f8f'),
  petal: two('#ff86ad', '#ffe1ea'),
  petalback: two('#e5568a', '#ffb6cd'),
  green: two('#8fd46a', '#3c9150'),
  army: two('#7fa657', '#4a7238'),
  navy: two('#4a6fc4', '#27418c'),
  purple: two('#b07be6', '#7440b8'),
  ink: two('#4a4466', '#25203c'),
  straw: two('#fff3c9', '#e6bf74'),
  wood: two('#c9824a', '#7f4627'),
  lacquer: two('#d9402f', '#98201d'),
  tile: two('#e0703f', '#a53f28'),
  brick: two('#f2b272', '#cc7443'),
  cream: two('#fff4cf', '#f4d48c'),
  stone: two('#f3ece0', '#c3b7a8'),
  leaf: two('#7ed07a', '#2c8a56'),
  water: two('#8fdcf0', '#3a9fce'),
  steel: two('#ffffff', '#b9cbe2'),
  glass: two('#bff0ff', '#4fa9e0'),
  copter: two('#8cc06a', '#477f48'),
  crown: two('#86cf62', '#2f8a4c'),
  flame: two('#ffb03c', '#e8402a'),
};

const ROUND: Record<string, Stops> = {
  'ball-red': two('#ff8a7a', '#d8201e'),
  'ball-gold': two('#fff3a6', '#f7b01e'),
  'ball-blue': two('#a8e4ff', '#2f8fdc'),
  'ball-pink': two('#ffd0e2', '#f0609a'),
  'ball-green': two('#c9f7a0', '#4fb04a'),
};

/** Màu chuyển dùng chung; đặt một lần ở đầu mỗi nền, không đặt trong phần tử `display: none`. */
export function ArtDefs() {
  return (
    <svg className="absolute size-0">
      <defs>
        {Object.entries(VERTICAL).map(([id, stops]) => (
          <Gradient key={id} id={`quockhanh-${id}`} stops={stops} />
        ))}
        {Object.entries(ROUND).map(([id, stops]) => (
          <Gradient key={id} id={`quockhanh-${id}`} radial stops={stops} />
        ))}
        {(['red', 'gold'] as const).map((tone) => (
          <Gradient
            key={tone}
            id={`quockhanh-smoke-${tone}`}
            flat
            stops={
              tone === 'red'
                ? [
                    [0, '#ff5a48', 0],
                    [0.5, '#f5362c', 0.65],
                    [1, '#e8221e', 0.95],
                  ]
                : [
                    [0, '#ffe04a', 0],
                    [0.5, '#ffd21f', 0.7],
                    [1, '#ffc400', 1],
                  ]
            }
          />
        ))}
        <radialGradient id="quockhanh-halo">
          <stop offset="0" stopColor="#ffe27a" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#ffb03c" stopOpacity="0.42" />
          <stop offset="1" stopColor="#ff8a2c" stopOpacity="0" />
        </radialGradient>
        {/* Nếp gấp của lá cờ, tính theo tọa độ cả lá nên liền mạch giữa các dải. */}
        <linearGradient
          id="quockhanh-fold"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2={FLAG.width}
          y2="0"
        >
          {[0, 0.16, 0.34, 0.52, 0.7, 0.86, 1].map((offset, i) => (
            <stop
              key={offset}
              offset={offset}
              stopColor={i % 2 ? '#ffffff' : '#5c0000'}
              stopOpacity={i % 2 ? 0.16 : 0.2}
            />
          ))}
        </linearGradient>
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

const STRIPS = 8;
const STRIP = FLAG.width / STRIPS;
/** Mỗi dải trễ hơn dải trước một chút nên sóng chạy từ cán ra đuôi cờ. */
const STRIP_LAG = 0.33;

function FlagStrip({ index, still }: { index: number; still: boolean }) {
  // Phần thừa nằm dưới dải kế tiếp, đủ rộng để không hở khe khi lá cờ vẽ nhỏ.
  const wide = STRIP + (index < STRIPS - 1 ? 4 : 0);
  return (
    <div
      className={`absolute inset-0 origin-left ${still ? '' : 'theme-rock'} quockhanh-ripple`}
      style={
        {
          '--rest': `${Math.round(Math.sin(index * 1.03 + 0.9) * 90) / 10}deg`,
          animationDelay: `${(index * STRIP_LAG - 12).toFixed(2)}s`,
        } as CSSProperties
      }
    >
      <svg
        viewBox={`${index * STRIP} 0 ${wide} ${FLAG.height}`}
        preserveAspectRatio="none"
        className="absolute top-0 left-0 h-full max-w-none"
        style={{ width: `${(wide / STRIP) * 100}%` }}
      >
        <path d={`M0 0H${FLAG.width}V${FLAG.height}H0z`} fill={FLAG.red} />
        <path d={flagStar(30, 75, 50)} fill={FLAG.star} />
        <path d={`M0 0H${FLAG.width}V${FLAG.height}H0z`} fill="url(#quockhanh-fold)" />
      </svg>
      {index < STRIPS - 1 && (
        <div className="absolute inset-y-0 left-full w-full">
          <FlagStrip index={index + 1} still={still} />
        </div>
      )}
    </div>
  );
}

/**
 * Cờ Tổ quốc phất trong gió, cán ở bên trái. Lá cờ cắt thành các dải đứng lồng nhau, mỗi dải nghiêng thêm
 * một chút so với dải trước nên mép luôn liền và cả lá uốn thành sóng.
 */
export function WavingFlag({ still = false }: { still?: boolean }) {
  return (
    <div className="absolute inset-y-0 left-0" style={{ width: `${100 / STRIPS}%` }}>
      <FlagStrip index={0} still={still} />
    </div>
  );
}

/** Đặt lá cờ phất cao `h` vào cảnh, góc trên bên trái ở (x, y). */
export function PlacedFlag({
  scene,
  x,
  y,
  h,
  still,
  className,
}: {
  scene: Box;
  x: number;
  y: number;
  h: number;
  still?: boolean;
  className?: string;
}) {
  return (
    <Place
      scene={scene}
      box={[0, 0, FLAG.width, FLAG.height]}
      x={x}
      y={y}
      s={h / FLAG.height}
      className={className}
    >
      <WavingFlag still={still} />
    </Place>
  );
}

/** Cờ nhỏ cầm tay: (0, 0) là chỗ tay nắm; `flip` thì lá cờ bay về bên trái. */
export function HandFlag({
  size = 1,
  lift = 0,
  flip = false,
  ...place
}: ArtProps & { size?: number; lift?: number; flip?: boolean }) {
  const top = -34 - 26 * size - lift;
  return (
    <g transform={at(place)}>
      <path d={`M0 10V${top}`} stroke="#b9743c" strokeWidth="3" strokeLinecap="round" />
      <circle cy={top - 2} r="2.8" fill="#ffd43c" />
      <g transform={`translate(0 ${top}) scale(${(flip ? -1 : 1) * size} ${size})`}>
        <path
          d="M0 0Q12-6 22-1T45-3Q43 12 45 27 34 32 23 28T0 30z"
          fill={FLAG.red}
          stroke="#a81414"
          strokeWidth="0.8"
        />
        <path d={flagStar(9.4, 22.5, 14)} fill={FLAG.star} />
      </g>
    </g>
  );
}

/** Mặt trống đồng: ngôi sao nhiều cánh, các vành hoa văn. Quay chậm sau cột cờ như mặt trời. */
export function DrumSun({ tone }: { tone: 'night' | 'day' }) {
  const [disc, mark] = tone === 'day' ? ['#ffdf7a', '#f0a93a'] : ['#ffcf5a', '#e8842c'];
  return (
    <>
      <circle r="100" fill={disc} />
      <circle r="96" fill="none" stroke={mark} strokeWidth="2.4" opacity="0.8" />
      <circle r="82" fill="none" stroke={mark} strokeWidth="1.8" opacity="0.8" />
      <circle r="62" fill="none" stroke={mark} strokeWidth="1.8" opacity="0.8" />
      <circle r="44" fill="none" stroke={mark} strokeWidth="2.2" opacity="0.8" />
      <path
        d={rays(36, 85, 93)}
        stroke={mark}
        strokeWidth="3.4"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path d={rays(28, 48, 58)} stroke={mark} strokeWidth="2.4" opacity="0.7" />
      {/* Chim Lạc bay vòng quanh, vẽ giản lược. */}
      {Array.from({ length: 9 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${i * 40}) translate(0 -72)`}
          d="M-13 1Q-6-2-3-8 2-6 3-2 9-3 14 1 8 1 4 3L-1 7-3 3Q-8 3-13 1z"
          fill={mark}
          opacity="0.78"
        />
      ))}
      <path
        d={Array.from({ length: 14 }, (_, i) => {
          const p = (r: number, a: number) =>
            `${(r * Math.sin(a)).toFixed(1)} ${(-r * Math.cos(a)).toFixed(1)}`;
          const a = (i * Math.PI) / 7;
          return `${i ? 'L' : 'M'}${p(40, a)}L${p(15, a + Math.PI / 14)}`;
        }).join('')}
        fill={mark}
      />
      <circle r="9" fill={disc} />
    </>
  );
}

/** Cột cờ Hà Nội, cao 214 tính cả cán cờ; lá cờ đặt riêng bằng `PlacedFlag`. */
export function FlagTower({ dim, ...place }: ArtProps & { dim?: string }) {
  const wall = dim ?? 'url(#quockhanh-brick)';
  const line = dim ? '#00000022' : '#a9572f';
  return (
    <g transform={at(place)}>
      <path d="M0-138V-214" stroke={dim ?? '#fff3d6'} strokeWidth="3.4" strokeLinecap="round" />
      <circle cy="-215" r="3.6" fill={dim ?? '#ffd43c'} />
      <path d="M-68 0L-64-24H64L68 0z" fill={wall} />
      <path d="M-48-24L-45-47H45L48-24z" fill={wall} />
      <path d="M-32-47L-30-66H30L32-47z" fill={wall} />
      <path d="M-14-66L-10-124H10L14-66z" fill={wall} />
      <path d="M-13-124H13V-138H-13z" fill={wall} />
      <path d="M-17-138L-9-148H9L17-138z" fill={dim ?? 'url(#quockhanh-tile)'} />
      <path
        d="M-67-24H67M-48-47H48M-33-66H33M-15-124H15"
        stroke={dim ?? '#ffe0a8'}
        strokeWidth="4"
        strokeLinecap="round"
      />
      {!dim && (
        <>
          <path
            d="M14-66L10-124H2L4-66zM68 0L64-24H34L38 0zM48-24L45-47H24L27-24z"
            fill={line}
            opacity="0.22"
          />
          <path
            d="M-11 0V-13Q0-23 11-13V0zM-8-24V-35Q0-43 8-35V-24zM-5-47V-56Q0-62 5-56V-47z"
            fill="#8a3f28"
          />
          <path
            d="M-1.500-82h3v7h-3zM-1.500-98h3v7h-3zM-1.500-114h3v7h-3zM-7-134h5v7h-5zM2-134h5v7h-5z"
            fill="#8a3f28"
          />
          <path
            d="M-54-8h14M-48-15h12M40-8h14M34-15h12M-38-32h12M26-38h12M-26-54h9M17-58h9"
            stroke={line}
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.7"
          />
        </>
      )}
    </g>
  );
}

/** Mái ngói cong hai đầu: rộng `w` ở mép dưới, `top` ở nóc, cao `h`. */
const eaves = (w: number, top: number, h: number) =>
  `M${-w - 6}${-7}Q${-w * 0.86} ${-h * 0.18} ${-top} ${-h}H${top}Q${w * 0.86} ${-h * 0.18} ${w + 6}-7Q${w * 0.9} 4 ${w * 0.7} 3H${-w * 0.7}Q${-w * 0.9} 4 ${-w - 6}-7z`;

function TileRoof({ y, w, top, h }: { y: number; w: number; top: number; h: number }) {
  return (
    <g transform={`translate(0 ${y})`}>
      <path d={eaves(w, top, h)} fill="url(#quockhanh-tile)" />
      <path
        d={[-0.6, -0.3, 0, 0.3, 0.6]
          .map((k) => `M${top * k * 1.3} ${-h + 2}L${w * k * 1.1} 0`)
          .join('')}
        stroke="#8c3220"
        strokeWidth="1.6"
        opacity="0.5"
      />
      <path
        d={`M${-top - 5} ${-h - 5}Q${-top} ${-h + 1} ${-top + 5} ${-h}H${top - 5}Q${top} ${-h + 1} ${top + 5} ${-h - 5}`}
        fill="none"
        stroke="#7f2a1c"
        strokeWidth="4.4"
        strokeLinecap="round"
      />
    </g>
  );
}

/** Khuê Văn Các: gác gỗ trên bốn trụ, cửa sổ tròn tỏa nắng. */
export function StarPavilion(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <path d="M-122 0V-34H-60V0zM60 0V-34H122V0z" fill="url(#quockhanh-cream)" />
      <path d="M-126-34H-58V-41H-120zM58-34H126L120-41H58z" fill="url(#quockhanh-tile)" />
      <path d="M-104 0V-18Q-93-28-82-18V0zM82 0V-18Q93-28 104-18V0z" fill="#a5482c" />
      <path d="M-70 0H70V-8H-70zM-62-8H62V-14H-62z" fill="url(#quockhanh-stone)" />
      {[-27, 27].map((x) => (
        <path key={x} d={`M${x - 5}-14h10V-62h-10z`} fill="#d9a878" />
      ))}
      {[-46, 46].map((x) => (
        <g key={x}>
          <path d={`M${x - 9}-14h18V-64h-18z`} fill="url(#quockhanh-cream)" />
          <path d={`M${x - 4}-22v-34M${x + 4}-22v-34`} stroke="#dba55c" strokeWidth="1.6" />
        </g>
      ))}
      <path d="M-60-62H60V-70H-60z" fill="#7f2a1c" />
      <path d="M-52-70H52V-118H-52z" fill="url(#quockhanh-lacquer)" />
      <path
        d="M-52-76H-24M24-76H52M-52-84H-24M24-84H52M-46-84v14M-38-84v14M-30-84v14M30-84v14M38-84v14M46-84v14"
        stroke="#ffd27a"
        strokeWidth="2"
      />
      <circle cy="-94" r="21" fill="#ffe9a0" />
      <path d={rays(12, 6, 20)} transform="translate(0 -94)" stroke="#a5261d" strokeWidth="3" />
      <circle cy="-94" r="20.500" fill="none" stroke="#a5261d" strokeWidth="4" />
      <circle cy="-94" r="6.500" fill="#a5261d" />
      <TileRoof y={-114} w={66} top={46} h={22} />
      <path d="M-40-136H40V-148H-40z" fill="url(#quockhanh-lacquer)" />
      <path d="M-32-142H32" stroke="#ffd27a" strokeWidth="2.4" strokeDasharray="4 4" />
      <TileRoof y={-146} w={52} top={24} h={26} />
      <circle cy="-180" r="6" fill="url(#quockhanh-gold)" />
      <path
        d="M0-188v-6M8-184l5-4M-8-184l-5-4"
        stroke="#ffd43c"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </g>
  );
}

/** Chùa Một Cột trên hồ sen. */
export function PillarPagoda(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <path d="M-13 6V-44H13V6z" fill="url(#quockhanh-stone)" />
      <path d="M5 6V-44H13V6z" fill="#8f8272" opacity="0.35" />
      <path d="M-11-22L-42-52M11-22L42-52" stroke="#8a4a2a" strokeWidth="6" strokeLinecap="round" />
      <path d="M-54-50H54V-58H-54z" fill="url(#quockhanh-wood)" />
      <path d="M-40-58H40V-92H-40z" fill="url(#quockhanh-lacquer)" />
      <path d="M-13-58V-84H13V-58z" fill="#ffdf8a" />
      <path d="M0-84V-58M-13-71H13" stroke="#a5261d" strokeWidth="2" />
      <path
        d="M-52-68H-40M40-68H52M-52-58V-68M52-58V-68M-46-58V-68M46-58V-68"
        stroke="#d98a4c"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M-36-88V-60M36-88V-60M-22-88V-60M22-88V-60" stroke="#ffb86a" strokeWidth="3" />
      <TileRoof y={-90} w={58} top={26} h={36} />
      <circle cy="-133" r="6" fill="url(#quockhanh-gold)" />
      <path d="M0-140v-5" stroke="#ffd43c" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

/** Chợ Bến Thành: tháp đồng hồ ở giữa, hai dãy cửa vòm. */
export function Market(place: ArtProps) {
  return (
    <g transform={at(place)}>
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          <path d="M34 0H134V-46H34z" fill="url(#quockhanh-cream)" />
          <path d="M30-44H142L128-66H34z" fill="url(#quockhanh-tile)" />
          <path
            d="M52-64l-4 20M70-65l0 21M88-65l4 21M106-65l8 21"
            stroke="#8c3220"
            strokeWidth="1.6"
            opacity="0.5"
          />
          {[52, 82, 112].map((x) => (
            <path key={x} d={`M${x - 11} 0V-22a11 11 0 0 1 22 0V0z`} fill="#a5482c" />
          ))}
          {[52, 82, 112].map((x, i) => (
            <path
              key={x}
              d={`M${x - 12}-17h24l3 8h-30z`}
              fill={['#f8483a', '#ffcf3c', '#4fb6dc'][i]}
            />
          ))}
        </g>
      ))}
      <path d="M-38 0V-104H38V0z" fill="url(#quockhanh-cream)" />
      <path d="M-42-58H42M-42-104H42" stroke="#fffbe8" strokeWidth="6" strokeLinecap="round" />
      <path d="M-22 0V-26a22 22 0 0 1 44 0V0z" fill="#8f3a24" />
      <path d="M-15 0V-24a15 15 0 0 1 30 0V0z" fill="#ffcf7a" />
      <rect x="-35" y="-56.5" width="70" height="11.5" rx="3" fill="#c4161a" />
      <text
        y="-47.800"
        textAnchor="middle"
        fontSize="8.4"
        fontWeight="800"
        fill="#ffeb7a"
        textLength="60"
        lengthAdjust="spacingAndGlyphs"
      >
        CHỢ BẾN THÀNH
      </text>
      <circle cy="-82" r="17" fill="#8f3a24" />
      <circle cy="-82" r="14" fill="#fffdf4" />
      <path
        d={rays(12, 10.5, 12.5)}
        transform="translate(0 -82)"
        stroke="#5a4438"
        strokeWidth="1.6"
      />
      <path d="M0-82V-91M0-82L6-78" stroke="#3a2a24" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M-50-103H50L34-124H-34z" fill="url(#quockhanh-tile)" />
      <path d="M-26-124H26V-134H-26z" fill="url(#quockhanh-cream)" />
      <path d="M-34-133H34L6-154H-6z" fill="url(#quockhanh-tile)" />
      <path d="M0-154V-178" stroke="#fff3d6" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M0-177H27V-159H0z" fill={FLAG.red} />
      <path d={flagStar(5.4, 13.5, -168)} fill={FLAG.star} />
    </g>
  );
}

/** Nhà cao tầng nhìn từ xa: `[x, rộng, cao, kiểu nóc]`. */
const TOWERS: readonly (readonly [number, number, number, 'flat' | 'step' | 'spire' | 'pad'])[] = [
  [0, 26, 44, 'flat'],
  [30, 20, 66, 'step'],
  [54, 30, 38, 'flat'],
  [88, 22, 82, 'pad'],
  [114, 26, 52, 'flat'],
  [144, 24, 100, 'spire'],
  [172, 28, 60, 'step'],
  [204, 22, 42, 'flat'],
];

export function Skyline({ fill, light, ...place }: ArtProps & { fill: string; light: string }) {
  return (
    <g transform={at(place)}>
      {TOWERS.map(([x, w, h, top]) => (
        <g key={x} fill={fill}>
          <path d={`M${x} 14V${-h}h${w}V14z`} />
          {top === 'step' && <path d={`M${x + 5} ${-h}v-9h${w - 10}v9z`} />}
          {top === 'spire' && <path d={`M${x + 4} ${-h}v-12h4v-10h3l1-18 1 18h3v10h4v12z`} />}
          {top === 'pad' && (
            <path
              d={`M${x + 3} ${-h}Q${x + w / 2} ${-h - 20} ${x + w - 3} ${-h}zM${x + w} ${-h + 18}h10v4h-10z`}
            />
          )}
          <path
            d={Array.from({ length: Math.floor(h / 11) }, (_, r) =>
              Array.from({ length: Math.floor(w / 8) }, (_, c) =>
                (r * 3 + c * 5 + x) % 4
                  ? `M${x + 4 + c * 7.4} ${-h + 5 + r * 11}h3.600v5h-3.600z`
                  : '',
              ).join(''),
            ).join('')}
            fill={light}
            opacity="0.75"
          />
        </g>
      ))}
    </g>
  );
}

/** Cầu dây văng ở chân trời. */
export function CableBridge({ line, ...place }: ArtProps & { line: string }) {
  const tower = (x: number) =>
    `M${x - 9} 10L${x}-62 ${x + 9} 10M${[16, 30, 44, 58].map((d, i) => `${x}-${58 - i * 9}L${x - d} 0M${x}-${58 - i * 9}L${x + d} 0`).join('M')}`;
  return (
    <g transform={at(place)} fill="none" stroke={line}>
      <path d="M-190 2Q0-8 190 2" strokeWidth="5" />
      <path d={[-122, 0, 122].map(tower).join('')} strokeWidth="1.8" />
    </g>
  );
}

/** Tháp Rùa giữa hồ. */
export function TurtleTower({ fill, light, ...place }: ArtProps & { fill: string; light: string }) {
  return (
    <g transform={at(place)} fill={fill}>
      <ellipse cy="2" rx="40" ry="7" />
      <path d="M-24 0V-20H24V0zM-18-22V-38H18V-22zM-11-40V-54H11V-40z" />
      <path d="M-28-19H28L22-25H-22zM-21-37H21L15-43H-15zM-15-53Q-6-56 0-66 6-56 15-53z" />
      <path
        d="M-17 0V-9a4 4 0 0 1 8 0V0zM-4 0V-9a4 4 0 0 1 8 0V0zM9 0V-9a4 4 0 0 1 8 0V0zM-11-24v-5a3 3 0 0 1 6 0v5zM5-24v-5a3 3 0 0 1 6 0v5zM-3-42v-4a3 3 0 0 1 6 0v4z"
        fill={light}
        opacity="0.8"
      />
    </g>
  );
}

const CROWN = blobs([
  [0, -74, 26],
  [-22, -60, 20],
  [22, -60, 20],
  [-10, -48, 20],
  [12, -48, 20],
]);

/** Cây xanh tán tròn; `fill` thì vẽ một màu cho cây ở xa. */
export function RoundTree({ fill, ...place }: ArtProps & { fill?: string }) {
  return (
    <g transform={at(place)}>
      <path d="M-5 0Q-2-20-3-44H4Q3-20 6 0z" fill={fill ?? '#94603a'} />
      <path d={CROWN} fill={fill ?? 'url(#quockhanh-crown)'} />
      {!fill && (
        <path
          d="M-20-70Q-14-84 0-88M8-70q8-1 12 6M-22-54q5-5 11-3"
          fill="none"
          stroke="#c4f09a"
          strokeWidth="3.4"
          strokeLinecap="round"
          opacity="0.7"
        />
      )}
    </g>
  );
}

/** Hoa sen nở, rộng chừng 44. */
export function Lotus(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <path
        d="M0 0Q-18-8-15-29-3-24 0-4 3-24 15-29 18-8 0 0zM0 0Q-9-18 0-36 9-18 0 0z"
        fill="url(#quockhanh-petalback)"
      />
      <path
        d="M0 1Q-22 0-26-17-10-17-1-3zM0 1Q22 0 26-17 10-17 1-3zM0 1Q-14-6-10-25 0-20 0 0 0-20 10-25 14-6 0 1z"
        fill="url(#quockhanh-petal)"
        stroke="#ea6d97"
        strokeWidth="0.8"
      />
      <path
        d="M-20 1Q0-9 20 1 0 8-20 1z"
        fill="url(#quockhanh-petal)"
        stroke="#ea6d97"
        strokeWidth="0.8"
      />
    </g>
  );
}

export function LotusLeaf(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <ellipse cy="2" rx="25" ry="8" fill="#1f6b48" opacity="0.45" />
      <path d="M-24 0Q-22-8 0-8T24 0Q22 8 3 8L0 0-6 8Q-22 7-24 0z" fill="url(#quockhanh-leaf)" />
      <path
        d="M0 0L-15-4M0 0L14-5M0 0L17 3M0 0L-16 4"
        stroke="#c8f2b4"
        strokeWidth="1.1"
        opacity="0.8"
      />
    </g>
  );
}

const pool = (w: number) =>
  `M${-w} 0Q${-w}-13 ${-w * 0.4}-13H${w * 0.5}Q${w}-13 ${w}-1 ${w} 13 0 13T${-w} 0z`;

/** Hồ sen rộng 2×w. */
export function LotusPond({ w, ...place }: ArtProps & { w: number }) {
  return (
    <g transform={at(place)}>
      <path d={pool(w + 7)} fill="#e9d9b4" />
      <path d={pool(w)} fill="url(#quockhanh-water)" />
      <path
        d={`M${-w * 0.5}-6h${w * 0.26}M${w * 0.3}-7h${w * 0.24}M${-w * 0.16} 8h${w * 0.3}`}
        stroke="#e4fbff"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.85"
      />
      <LotusLeaf x={-w * 0.68} y={2} s={0.72} />
      <LotusLeaf x={w * 0.68} y={3} s={0.8} />
      <LotusLeaf x={-w * 0.36} y={8} s={0.5} />
      <Lotus x={-w * 0.52} y={0} s={0.62} />
      <Lotus x={w * 0.56} y={1} s={0.74} />
      <Lotus x={w * 0.84} y={6} s={0.44} />
    </g>
  );
}

/** Xe kem che dù sọc đỏ vàng. */
export function IceCreamCart(place: ArtProps) {
  const cone = (x: number, y: number, scoop: string) => (
    <g key={x} transform={`translate(${x} ${y})`}>
      <path d="M-6-2H6L0 14z" fill="#e8a95c" />
      <path d="M-3 0L3 8M3 0L-2 7" stroke="#b9743c" strokeWidth="1" />
      <circle cy="-6" r="7" fill={scoop} />
      <circle cx="-2.500" cy="-8.500" r="2" fill="#fff" opacity="0.8" />
    </g>
  );
  return (
    <g transform={at(place)}>
      <path d="M0-52V-128" stroke="#f3e4c4" strokeWidth="4.4" />
      <path
        d="M-66-112Q-58-150 0-152T66-112Q55-119 44-112 33-119 22-112 11-119 0-112-11-119-22-112-33-119-44-112-55-119-66-112z"
        fill="url(#quockhanh-red)"
      />
      <path
        d="M-44-112Q-38-144 0-152-19-144-22-112-33-119-44-112zM0-112Q-11-119-22-112-19-144 0-152 19-144 22-112 11-119 0-112zM44-112Q38-144 0-152 19-144 22-112 33-119 44-112z"
        fill="#ffd94a"
      />
      <path
        d="M-22-112Q-19-144 0-152 19-144 22-112 11-119 0-112-11-119-22-112z"
        fill="url(#quockhanh-red)"
      />
      <circle cy="-154" r="4" fill="#ffd43c" />
      <path d="M-52-54H52V-14Q52-8 46-8H-46Q-52-8-52-14z" fill="url(#quockhanh-white)" />
      <path d="M-52-30H52V-14Q52-8 46-8H-46Q-52-8-52-14z" fill="#4fb6dc" />
      <path d="M-56-58H56V-50H-56z" fill="url(#quockhanh-red)" />
      {[-40, -20].map((x, i) => cone(x, -66, ['#ff9dbd', '#fff3c4'][i]!))}
      {[20, 40].map((x, i) => cone(x, -66, ['#b8ec9a', '#8a5638'][i]!))}
      <rect x="-28" y="-48" width="56" height="28" rx="7" fill="#c4161a" />
      <text y="-27.500" textAnchor="middle" fontSize="20" fontWeight="800" fill="#fff3a0">
        Kem
      </text>
      {[-32, 32].map((x) => (
        <g key={x} transform={`translate(${x} -3)`}>
          <circle r="12" fill="#3a3048" />
          <circle r="8" fill="#e8ecf4" />
          <path d={rays(8, 0, 8)} stroke="#7f88a0" strokeWidth="1.4" />
          <circle r="2.600" fill="#c4161a" />
        </g>
      ))}
    </g>
  );
}

const BALLOONS = [
  { x: -30, y: -92, tone: 'blue', star: false },
  { x: 32, y: -94, tone: 'pink', star: false },
  { x: 0, y: -118, tone: 'gold', star: false },
  { x: -18, y: -72, tone: 'green', star: false },
  { x: 24, y: -70, tone: 'gold', star: false },
  { x: 3, y: -88, tone: 'red', star: true },
] as const;

/** Bong bóng bay, dây chụm lại ở (0, 0). */
export function Balloon({
  x,
  y,
  tone,
  star: starred,
}: {
  x: number;
  y: number;
  tone: string;
  star: boolean;
}) {
  return (
    <>
      <path d={`M${x - 3.5} ${y + 22}h7l-3.500-5z`} fill={`url(#quockhanh-ball-${tone})`} />
      <ellipse cx={x} cy={y} rx="16" ry="19" fill={`url(#quockhanh-ball-${tone})`} />
      <path
        d={`M${x - 9} ${y - 4}q0-7 5-9`}
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.8"
      />
      {starred && <path d={flagStar(9.5, x, y + 1)} fill={FLAG.star} />}
    </>
  );
}

export function BalloonBunch(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <path
        d={BALLOONS.map(({ x, y }) => `M0 0Q${x * 0.3} ${y * 0.4} ${x} ${y + 20}`).join('')}
        fill="none"
        stroke="#fff6e0"
        strokeWidth="1.1"
        opacity="0.9"
      />
      {BALLOONS.map((ball) => (
        <Balloon key={`${ball.x}`} {...ball} />
      ))}
    </g>
  );
}

/** Đèn đường treo hai cờ nhỏ. */
export function LampPost(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <path d="M-7 0H7L4-7H-4z" fill="#6b3a34" />
      <path
        d="M0-4V-104M0-98Q-15-108-22-95M0-98Q15-108 22-95"
        fill="none"
        stroke="#6b3a34"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {[-22, 22].map((x) => (
        <g key={x}>
          <circle cx={x} cy="-88" r="15" fill="url(#quockhanh-halo)" />
          <circle cx={x} cy="-88" r="6.500" fill="#fff6c8" />
        </g>
      ))}
      <circle cy="-106" r="4" fill="#ffd43c" />
      <path d="M2-80H26V-64H2z" fill={FLAG.red} />
      <path d={flagStar(4.8, 14, -72)} fill={FLAG.star} />
      <path d="M-2-80H-26V-64H-2z" fill="#ffd43c" />
    </g>
  );
}

/** Bồn hoa ngoài quảng trường. */
export function FlowerBed(place: ArtProps) {
  const colors = ['#ffd43c', '#f8483a', '#ffd43c', '#ff8fb4', '#ffd43c', '#f8483a', '#ffd43c'];
  return (
    <g transform={at(place)}>
      <path
        d={blobs([
          [-30, -8, 9],
          [-16, -11, 10],
          [0, -12, 11],
          [16, -11, 10],
          [30, -8, 9],
        ])}
        fill="#3c9150"
      />
      {colors.map((fill, i) => (
        <g key={i} transform={`translate(${-33 + i * 11} ${i % 2 ? -17 : -11})`}>
          <path
            d={blobs([
              [-3, 0, 3.4],
              [3, 0, 3.4],
              [0, -3, 3.4],
              [0, 3, 3.4],
            ])}
            fill={fill}
          />
          <circle r="2" fill={i % 2 ? '#fff3a0' : '#e8842c'} />
        </g>
      ))}
      <path d="M-42-5H42L37 4H-37z" fill="url(#quockhanh-stone)" />
    </g>
  );
}

/** Chim bồ câu trắng bay sang trái, ngậm cành lá. */
export function Dove() {
  const box = DOVE_BOX;
  return (
    <>
      <Piece box={box} pivot={[2, -4]} className="theme-beat quockhanh-flap-far">
        <path d="M-6-4Q0-26 22-32 20-24 24-20 16-17 17-12 12-8 10 0z" fill="#c9d6ec" />
      </Piece>
      <Piece box={box}>
        <path d="M14 0Q26-4 38 2 34 5 36 8 30 9 28 13 20 12 10 8z" fill="#dfe7f5" />
        <path
          d="M-27-6Q-26-16-16-15-9-14-6-8 6-10 18 0 14 12 0 13-14 13-18 2-24 0-27-6z"
          fill="url(#quockhanh-white)"
        />
        <path d="M-26-7L-35-4-26-2z" fill="#ffab3c" />
        <circle cx="-20" cy="-8.500" r="2" fill="#3a2a44" />
        <circle cx="-15" cy="-4" r="2.400" fill="#ffb3c4" opacity="0.8" />
        <path
          d="M-33-3Q-37 4-33 11"
          fill="none"
          stroke="#3c9150"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M-35 2q-6-2-6 3 5 2 6-3zM-34 7q5-3 7 1-4 4-7-1zM-33 11q-5 0-5 4 5 1 5-4z"
          fill="#5cbf5c"
        />
      </Piece>
      <Piece box={box} pivot={[0, -2]} className="theme-beat quockhanh-flap">
        <path
          d="M-9-2Q-12-24 6-34 7-27 13-25 9-19 14-16 9-11 12-6 8 2 0 4z"
          fill="#fff"
          stroke="#cfdaee"
          strokeWidth="1"
        />
      </Piece>
    </>
  );
}

const PUFFS = blobs([
  [34, 44, 20],
  [62, 32, 26],
  [96, 28, 30],
  [130, 38, 24],
  [154, 48, 16],
]);

/** Đám mây đáy phẳng, rộng 180. */
export function Cloud({ fill, line }: { fill: string; line: string }) {
  return (
    <svg viewBox="0 0 180 70" className="w-full">
      <path d={PUFFS} fill={fill} />
      <rect x="16" y="42" width="152" height="24" rx="12" fill={fill} />
      <path
        d="M56 40Q60 24 78 26M94 30Q108 18 122 32"
        fill="none"
        stroke={line}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Pháo hoa nở thành ngôi sao năm cánh, bên ngoài là các tia tỏa tròn. */
export function Firework({ colors, delay }: { colors: readonly [string, string]; delay: number }) {
  const box: Box = [-100, -100, 200, 200];
  const [outer, inner] = colors;
  return (
    <>
      <Piece box={box} pivot={[0, 0]} className="quockhanh-burst" delay={delay}>
        <path d={rays(20, 70, 90, 2)} stroke={outer} strokeWidth="3.400" strokeLinecap="round" />
        <path d={rays(20, 58, 74, 2, 1)} stroke={inner} strokeWidth="2.800" strokeLinecap="round" />
        <path
          d={rays(20, 95.5, 96, 2)}
          stroke="#fff6d8"
          strokeWidth="4.600"
          strokeLinecap="round"
        />
      </Piece>
      <Piece
        box={box}
        pivot={[0, 0]}
        className="quockhanh-burst quockhanh-burst-star"
        delay={delay}
      >
        <path
          d={flagStar(46)}
          fill={inner}
          fillOpacity="0.28"
          stroke={inner}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="0.1 9"
        />
        <path d={rays(10, 12, 22)} stroke="#fff6d8" strokeWidth="2.600" strokeLinecap="round" />
      </Piece>
    </>
  );
}

/** Nón lá có quai đỏ, vành ở y = 0. */
export function ConeHat(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <path d="M-37 1Q-17-12 0-34 17-12 37 1 0 13-37 1z" fill="url(#quockhanh-straw)" />
      <path
        d="M-27-5Q0 4 27-5M-18-13Q0-6 18-13M-9.500-22Q0-18 9.500-22"
        fill="none"
        stroke="#c98f45"
        strokeWidth="1.400"
        opacity="0.8"
      />
      <path
        d="M-37 1Q0 13 37 1"
        fill="none"
        stroke="#c98f45"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </g>
  );
}

/** Trống đội: mặt trống ở trên, dây chéo quanh tang trống. */
export function SnareDrum(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <path d="M-15-8V8Q0 15 15 8V-8z" fill="url(#quockhanh-red)" />
      <path d="M-15-5L-9 10-3-4 3 11 9-4 15 8" fill="none" stroke="#ffe27a" strokeWidth="1.800" />
      <path d="M-15 8Q0 15 15 8M-15-7Q0 0 15-7" fill="none" stroke="#ffd43c" strokeWidth="2.600" />
      <ellipse cy="-8" rx="15" ry="4.500" fill="#fff8e4" stroke="#ffd43c" strokeWidth="1.800" />
    </g>
  );
}

/** Nốt nhạc bay lên từ trống. */
export function MusicNote({ fill, ...place }: ArtProps & { fill: string }) {
  return (
    <g transform={at(place)} fill={fill}>
      <ellipse cx="-4" cy="0" rx="5" ry="3.800" transform="rotate(-18 -4 0)" />
      <path d="M-0.600-1V-20Q8-18 9-8 5-13 1.600-13V-1z" />
    </g>
  );
}

export function PlacedArt({ children, ...props }: ActorProps & { box: Box; children: ReactNode }) {
  return (
    <Place {...props}>
      <Piece box={props.box}>{children}</Piece>
    </Place>
  );
}
