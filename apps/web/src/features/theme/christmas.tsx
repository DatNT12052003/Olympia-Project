import type { CSSProperties } from 'react';
import {
  ArtDefs,
  Cabin,
  Gift,
  type GiftColor,
  PlacedNoelTree,
  PlacedSnowman,
  PlacedTree,
  Santa,
  Sleigh,
  Tree,
} from './christmas-art';
import { FallingLayer } from './FallingLayer';
import { dots, svgImage } from './theme-images';
import { type Box, Piece, Place } from './rig';
import type { BackdropVariant } from './theme-types';

/**
 * Trang trí theme Giáng sinh: tuyết rơi, làng quê phủ tuyết, ông già Noel chạy phát quà, xe tuần lộc,
 * dây đèn. Hình vẽ nằm trong christmas-art.tsx, chuyển động trong christmas.css.
 */

const FAR = [
  [18, 26, 1.1],
  [96, 70, 0.9],
  [150, 14, 1.2],
  [60, 128, 1],
  [172, 150, 0.9],
  [118, 184, 1.2],
  [28, 192, 0.9],
] as const;

const NEAR = [
  [40, 52, 2.2],
  [188, 24, 1.7],
  [262, 140, 2.4],
  [110, 176, 1.8],
  [20, 252, 2],
  [214, 268, 1.6],
] as const;

function flakes(color: string) {
  const flake = (x: number, y: number, s: number) =>
    `<g transform="translate(${x} ${y}) scale(${s})">${[0, 60, 120]
      .map((a) => `<path transform="rotate(${a})" d="M0-10V10M-3-8 0-5l3-3M-3 8 0 5l3 3"/>`)
      .join('')}</g>`;
  return svgImage(
    `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="420" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round">${flake(70, 90, 0.9)}${flake(300, 50, 0.65)}${flake(210, 250, 1)}${flake(370, 330, 0.75)}${flake(60, 360, 0.6)}</svg>`,
  );
}

const SNOW = { far: dots('#fff', FAR), near: dots('#fff', NEAR), flakes: flakes('#fff') };
const LIGHT_SNOW = {
  far: dots('#a8cbd8', FAR),
  near: dots('#a8cbd8', NEAR),
  flakes: flakes('#8dbccd'),
};

const SNOW_OPACITY: Record<BackdropVariant, number> = {
  full: 0.85,
  quiet: 0.4,
  canvas: 0.6,
  page: 0.35,
};

/** Đỉnh núi [x, y đỉnh, nửa bề rộng]; dãy sau vẽ trước. */
const PEAKS = [
  [150, 62, 260],
  [610, 44, 300],
  [985, 74, 210],
  [1290, 52, 270],
  [1700, 66, 260],
  [2060, 40, 310],
  [2400, 70, 240],
] as const;

const FAR_TREES = Array.from({ length: 58 }, (_, i) => ({
  x: i * 42 + ((i * 17) % 23),
  y: 158 - Math.round(Math.sin(i / 3) * 6),
  s: 0.36 + ((i * 7) % 5) * 0.045,
}));

const NEAR_TREES = [
  [60, 1.02],
  [160, 0.78],
  [290, 0.92],
  [540, 1.05],
  [836, 0.86],
  [905, 1.12],
  [985, 0.8],
  [1480, 0.86],
  [1560, 1.12],
  [1660, 0.9],
  [1790, 1.05],
  [2150, 0.88],
  [2260, 1.1],
  [2350, 0.84],
] as const;

const SCENE: Box = [0, 0, 2400, 240];
const SMOKE_BOX: Box = [-8, -8, 16, 16];
/** Hình ở hai bên cảnh: điện thoại không thấy nên bỏ hẳn cho nhẹ. */
const WIDE_ONLY = 'max-lg:hidden';

type SceneTone = 'night' | 'day' | 'dim';

/** [trên, dưới] của từng lớp, từ xa tới gần. `dim` là phong nền tối phía sau màn thi. */
const SCENE_COLORS: Record<
  SceneTone,
  {
    rock: string;
    shade: string;
    cap: string;
    forest: string;
    hill: [string, string];
    ground: [string, string];
  }
> = {
  night: {
    rock: '#24596a',
    shade: '#1b4757',
    cap: '#a9cedb',
    forest: '#15454c',
    hill: ['#8dbccb', '#4c8698'],
    ground: ['#f3fafd', '#a9cfde'],
  },
  day: {
    rock: '#cfe2ea',
    shade: '#bdd6e1',
    cap: '#ffffff',
    forest: '#a5cdc6',
    hill: ['#eef6fa', '#cbe0ea'],
    ground: ['#ffffff', '#d3e6ef'],
  },
  dim: {
    rock: '#0f3b43',
    shade: '#0c3139',
    cap: '#2d6571',
    forest: '#0b3035',
    hill: ['#17505a', '#0d363d'],
    ground: ['#1f606b', '#103f47'],
  },
};

function Slope({ id, colors, d }: { id: string; colors: [string, string]; d: string }) {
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

/** Núi, rừng xa và đồi tuyết: phần đứng yên phía sau các nhân vật. */
function Landscape({ tone }: { tone: SceneTone }) {
  const c = SCENE_COLORS[tone];
  return (
    <svg viewBox="0 0 2400 240" className="absolute inset-0 size-full overflow-visible">
      {tone !== 'dim' && (
        <g transform="translate(1440 74)">
          <circle r="92" fill="url(#xm-halo)" opacity={tone === 'night' ? 0.55 : 0.5} />
          <circle r="31" fill={tone === 'night' ? '#fff4cf' : '#ffe9a6'} />
          <circle cx="-9" cy="-7" r="6" fill="#e9d59b" opacity="0.5" />
          <circle cx="11" cy="6" r="4" fill="#e9d59b" opacity="0.5" />
          <circle cx="5" cy="-14" r="3" fill="#e9d59b" opacity="0.5" />
        </g>
      )}
      {PEAKS.map(([x, y, w]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d={`M0 0L${w} 150H${-w}z`} fill={c.rock} />
          <path d={`M0 0L${w} 150H${w * 0.1}L${w * 0.16} 90 ${w * 0.04} 52z`} fill={c.shade} />
          <path
            d={`M0 0L${w * 0.29} 43l${-w * 0.07}-5${-w * 0.05} 14${-w * 0.07}-12${-w * 0.07} 17${-w * 0.08}-16${-w * 0.07} 11${-w * 0.07}-13${-w * 0.09} 6z`}
            fill={c.cap}
          />
        </g>
      ))}
      {FAR_TREES.map(({ x, y, s }) => (
        <Tree key={x} x={x} y={y} s={s} tone={c.forest} snow={null} />
      ))}
      <Slope
        id={`xm-hill-${tone}`}
        colors={c.hill}
        d="M0 158q230-26 520-4t520-8 460 2 480-8 420 10v90H0z"
      />
      {tone === 'dim' ? (
        <>
          {NEAR_TREES.map(([x, s]) => (
            <Tree key={x} x={x} y={200} s={s * 0.8} tone={c.shade} snow={null} />
          ))}
          <Slope
            id="xm-ground-dim"
            colors={c.ground}
            d="M0 206q300-26 620-8t580-6 620 4 580-2v46H0z"
          />
        </>
      ) : (
        <>
          <Cabin x={752} y={178} s={0.72} />
          <Cabin x={1385} y={184} s={0.9} />
          <Cabin x={1934} y={176} s={0.68} />
        </>
      )}
    </svg>
  );
}

/**
 * Cảnh làng tuyết ở mép dưới; cây thông, người tuyết và ngôi nhà ở giữa để điện thoại cũng thấy.
 * Phần sáng nằm gọn trong chiều cao của ThemeSceneSpace.
 */
function Village({ soft }: { soft: boolean }) {
  const tone = soft ? 'day' : 'night';
  return (
    <div className="xmas-scene">
      <Landscape tone={tone} />
      {[0, -1.7, -3.4].map((delay) => (
        <Place
          key={delay}
          scene={SCENE}
          box={SMOKE_BOX}
          x={1408}
          y={102}
          className="xmas-smoke"
          delay={delay}
        >
          <Piece box={SMOKE_BOX}>
            <circle r="7" fill={soft ? '#c3d5de' : '#d9e8ef'} />
          </Piece>
        </Place>
      ))}
      {NEAR_TREES.map(([x, s], i) => (
        <PlacedTree
          key={x}
          scene={SCENE}
          x={x}
          y={196 + (x % 9)}
          s={s}
          tone={soft ? 'url(#xm-pine-soft)' : undefined}
          delay={i * -1.3}
          className={x < 800 || x > 1600 ? WIDE_ONLY : ''}
        />
      ))}
      <svg viewBox="0 0 2400 240" className="absolute inset-0 size-full overflow-visible">
        <Slope
          id={`xm-ground-${tone}`}
          colors={SCENE_COLORS[tone].ground}
          d="M0 204q300-24 620-6t580-6 620 4 580-2v46H0z"
        />
        <Gift x={452} y={218} color="gold" />
        <Gift x={600} y={216} s={0.9} color="purple" />
        <Gift x={990} y={214} s={0.9} color="green" />
        <Gift x={1492} y={216} color="blue" />
        <Gift x={1526} y={219} s={0.85} color="red" />
        <Gift x={1955} y={216} color="red" />
      </svg>
      {[1210, 400, 2030].map((x, i) => (
        <PlacedNoelTree
          key={x}
          scene={SCENE}
          x={x}
          y={212}
          s={x === 1210 ? 0.96 : 1}
          delay={i * -0.8}
          className={x === 1210 ? '' : WIDE_ONLY}
        />
      ))}
      <svg viewBox="0 0 2400 240" className="absolute inset-0 size-full overflow-visible">
        <Gift x={1164} y={220} color="blue" />
        <Gift x={1190} y={224} s={0.8} color="gold" />
        <Gift x={1254} y={221} s={1.05} color="red" />
        <Gift x={362} y={220} color="red" />
        <Gift x={2072} y={221} color="green" />
      </svg>
      {[1072, 1842, 652].map((x, i) => (
        <PlacedSnowman
          key={x}
          scene={SCENE}
          x={x}
          y={220}
          s={x === 1072 ? 0.88 : 0.82}
          delay={i * -1.1}
          className={x === 1072 ? '' : WIDE_ONLY}
        />
      ))}
    </div>
  );
}

const STARS = [
  dots('#fff', [
    [30, 40, 1.1],
    [170, 90, 0.8],
    [250, 30, 1.3],
    [90, 170, 0.9],
    [300, 200, 1],
  ]),
  dots('#ffeeb8', [
    [70, 100, 1.2],
    [220, 150, 1.4],
    [130, 20, 1],
    [320, 90, 0.9],
  ]),
];

/**
 * Trời đêm: hửng sáng gần chân trời, cực quang trôi chậm, sao nhấp nháy. `still`: đứng yên hết, dùng
 * lúc đang thi để máy yếu dồn sức cho video và đồng hồ.
 */
function NightSky({ still }: { still: boolean }) {
  return (
    <>
      <div className="xmas-night absolute inset-0" />
      <div
        className={`xmas-aurora absolute -inset-x-1/4 top-0 h-3/5 ${still ? '' : 'xmas-aurora-drift'}`}
      />
      {STARS.map((image, i) => (
        <div
          key={i}
          className={`absolute inset-x-0 top-0 h-3/5 opacity-70 ${still ? '' : 'animate-theme-twinkle motion-reduce:animate-none'}`}
          style={{
            backgroundImage: image,
            backgroundSize: '340px 240px',
            animationDelay: `${i * -2.4}s`,
          }}
        />
      ))}
    </>
  );
}

/** Quà ông già Noel để lại; `at` là mốc (% chu kỳ) ông vừa dừng ở chỗ đó. */
const RUNNER_GIFTS: { at: number; left: string; from: number; color: GiftColor }[] = [
  { at: 10.6, left: 'calc(26cqw + var(--xmas-santa))', from: -14, color: 'red' },
  { at: 25.6, left: 'calc(60cqw + var(--xmas-santa))', from: -14, color: 'blue' },
  { at: 60.6, left: 'calc(74cqw - var(--xmas-santa) * 0.4)', from: 14, color: 'green' },
  { at: 76.6, left: 'calc(34cqw - var(--xmas-santa) * 0.4)', from: 14, color: 'purple' },
];

/** Ông già Noel chạy qua chạy lại ở mép dưới, dừng bốn chỗ để phát quà. */
function SantaRun() {
  return (
    <>
      {RUNNER_GIFTS.map(({ at, left, from, color }) => (
        <svg
          key={at}
          viewBox="-19 -44 38 44"
          className="xmas-gift overflow-visible"
          style={
            {
              left,
              animationDelay: `calc(var(--xmas-run) * ${at / 100})`,
              '--xmas-from': `${from}px`,
            } as CSSProperties
          }
        >
          <Gift color={color} />
        </svg>
      ))}
      <div className="xmas-santa">
        <div className="xmas-santa-face relative aspect-[116/130]">
          <Santa />
        </div>
      </div>
    </>
  );
}

/**
 * Xe tuần lộc bay qua bay lại ngay trên làng tuyết (chỗ ít chữ nhất của trang), giữa đường thả một
 * hộp quà có dù xuống làng.
 */
function SleighFlight() {
  return (
    <div className="absolute inset-x-0 bottom-[210px] h-0 sm:bottom-[290px]">
      <div className="xmas-parachute absolute top-6 left-[50cqw] w-8 sm:w-10">
        <svg viewBox="-32 -2 64 96" className="xmas-parachute-swing w-full overflow-visible">
          <path
            d="M-30 30-3 66M-15 27-2 66M15 27 2 66M30 30 3 66"
            stroke="#c8d8e0"
            strokeWidth="1.3"
          />
          <path
            d="M-31 31Q-30 0 0 0t31 31q-5-5-10.3-5T10.3 30q-5-5-10.3-5t-10.3 5q-5-4-10.3-4T-31 31z"
            fill="url(#xm-red)"
          />
          <path
            d="M-20.7 26Q-18 5 0 0q-9 9-10.3 30-5-4-10.4-4zM10.3 30Q9 9 0 0q18 5 20.7 26-5.4 0-10.4 4z"
            fill="#fff"
          />
          <g transform="translate(0 93) scale(0.82)">
            <Gift color="green" />
          </g>
        </svg>
      </div>
      <div className="xmas-sleigh">
        <div className="xmas-sleigh-face">
          <div className="xmas-sleigh-bob relative aspect-[330/116]">
            <Sleigh />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Backdrop({ variant }: { variant: BackdropVariant }) {
  const light = variant === 'canvas' || variant === 'page';
  const snow = light ? LIGHT_SNOW : SNOW;
  const scene = variant === 'full' || variant === 'canvas';
  return (
    <div className="xmas-sky absolute inset-0">
      <ArtDefs />
      {!light && <NightSky still={variant === 'quiet'} />}
      {variant === 'canvas' && <div className="xmas-day absolute inset-0" />}
      {variant === 'quiet' && (
        <div className="xmas-scene">
          <Landscape tone="dim" />
        </div>
      )}
      {scene && <SleighFlight />}
      {scene && <Village soft={light} />}
      {scene && <SantaRun />}
      <div
        className="absolute inset-0 animate-theme-sway motion-reduce:animate-none"
        style={{ opacity: SNOW_OPACITY[variant] }}
      >
        <FallingLayer image={snow.far} tile={200} seconds={16} opacity={0.7} />
        <FallingLayer image={snow.near} tile={300} seconds={15} opacity={0.85} />
        {variant !== 'quiet' && (
          <FallingLayer image={snow.flakes} tile={420} seconds={26} opacity={0.4} />
        )}
      </div>
    </div>
  );
}

const BULBS = ['#e5484d', '#fbcb4a', '#4cc38a', '#52a9ff'];
const STRING_WIDTH = 160;
/** Thu nhỏ khi vẽ để bóng đèn không chạm vào tiêu đề trang. */
const STRING_SIZE = '120px 21px';

/** Dây đèn: nét dây và bóng tắt là nền cố định, hai lớp bóng sáng nháy lệch nhau. */
function lightString(part: 'wire' | 'even' | 'odd') {
  const bulbs = BULBS.map((color, i) => {
    const x = 20 + i * 40;
    const y = i === 0 || i === 3 ? 9 : 13;
    if (part === 'wire') {
      return `<path d="M${x - 2} ${y - 3}h4v4h-4z" fill="#3a4a43"/><ellipse cx="${x}" cy="${y + 5}" rx="3.4" ry="5" fill="${color}" opacity=".55"/>`;
    }
    if (i % 2 !== (part === 'even' ? 0 : 1)) return '';
    return `<circle cx="${x}" cy="${y + 5}" r="8" fill="${color}" opacity=".28"/><ellipse cx="${x}" cy="${y + 5}" rx="3.4" ry="5" fill="${color}"/><ellipse cx="${x - 1}" cy="${y + 3}" rx="1" ry="1.8" fill="#fff" opacity=".8"/>`;
  }).join('');
  const wire =
    part === 'wire'
      ? `<path d="M0 0Q80 22 160 0" fill="none" stroke="#3a4a43" stroke-width="1.6"/>`
      : '';
  return svgImage(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${STRING_WIDTH}" height="28">${wire}${bulbs}</svg>`,
  );
}

const LIGHTS = { wire: lightString('wire'), even: lightString('even'), odd: lightString('odd') };

/** Dây đèn treo dưới header; thỉnh thoảng một xe tuần lộc nhỏ chạy ngang phía sau chữ. */
export function HeaderTrim() {
  const layer = 'absolute inset-0 bg-repeat-x';
  return (
    <>
      <ArtDefs />
      <div className="xmas-strip absolute inset-y-0 right-72 left-44 -z-10 overflow-hidden mask-x-from-85% max-sm:hidden">
        <div className="xmas-mini-sleigh aspect-[330/116]">
          <Sleigh />
        </div>
      </div>
      <div className="absolute inset-x-0 top-full h-[21px]">
        <div
          className={layer}
          style={{ backgroundImage: LIGHTS.wire, backgroundSize: STRING_SIZE }}
        />
        <div
          className={`${layer} animate-theme-twinkle motion-reduce:animate-none`}
          style={{ backgroundImage: LIGHTS.even, backgroundSize: STRING_SIZE }}
        />
        <div
          className={`${layer} animate-theme-twinkle [animation-delay:-2.4s] motion-reduce:animate-none`}
          style={{ backgroundImage: LIGHTS.odd, backgroundSize: STRING_SIZE }}
        />
      </div>
    </>
  );
}

/** Mũ đội lên chữ "O" của tên ứng dụng. */
export function LogoMark() {
  return (
    <svg
      viewBox="0 0 40 32"
      className="absolute -top-[0.42em] -left-[0.34em] w-[1.15em] -rotate-[14deg]"
    >
      <path
        d="M6 24C8 9 19 2 30 5c5 2 6 8 5 13l-3-1c0-3-1-5-3-5 2 4 3 8 3 12z"
        fill="url(#xm-red)"
      />
      <path d="M8 23C10 12 17 6 26 6 18 9 14 15 14 23z" fill="#ff8a8d" opacity="0.6" />
      <rect x="2" y="20.5" width="33" height="8.5" rx="4.2" fill="url(#xm-fur)" />
      <circle cx="34" cy="18.5" r="4.8" fill="url(#xm-snowball)" />
    </svg>
  );
}

const MENU_BOX: Box = [0, 0, 208, 168];

/** Góc dưới của menu quản lý. */
export function MenuArt() {
  return (
    <div className="relative aspect-[208/168]">
      <Piece box={MENU_BOX}>
        <path d="M-20 168 44 78l66 90z" fill="#1b4757" />
        <path d="M60 168l78-104 90 104z" fill="#24596a" />
        <path d="m138 64 26 30-9-3-7 9-9-8-9 9-6-7-8 2z" fill="#a9cedb" />
        <path d="m44 78 15 20-7-2-6 7-7-6-8 3z" fill="#8ab6c5" />
        <Slope
          id="xm-menu-hill"
          colors={['#8dbccb', '#4c8698']}
          d="M0 136q52-18 104-6t104-6v44H0z"
        />
        <Tree x={186} y={146} s={0.66} />
        <Tree x={8} y={146} s={0.5} />
        <Slope
          id="xm-menu-ground"
          colors={['#f3fafd', '#b9d9e6']}
          d="M0 148q60-12 110-4t98-4v28H0z"
        />
      </Piece>
      <PlacedNoelTree scene={MENU_BOX} x={56} y={152} s={0.8} />
      <PlacedSnowman scene={MENU_BOX} x={140} y={156} s={0.76} />
      <Piece box={MENU_BOX}>
        <Gift x={98} y={158} s={0.95} color="red" />
        <Gift x={22} y={160} s={0.8} color="blue" />
      </Piece>
    </div>
  );
}
