import type { CSSProperties } from 'react';
import { FallingLayer } from './FallingLayer';
import {
  CaptainHat,
  Gull,
  PlacedCaptain,
  PlacedCrab,
  PlacedDolphin,
  PlacedKid,
  PlacedOctopus,
  PlacedParrot,
  PlacedWhale,
} from './pirate-actors';
import {
  ArtDefs,
  Barrel,
  Bottle,
  ClosedChest,
  Cloud,
  Hut,
  PalmShadow,
  PlacedChest,
  PlacedPalm,
  PlacedTorch,
  Signpost,
} from './pirate-art';
import { Airship, MiniShip, Ship } from './pirate-ship';
import { type Box, Piece, Slope } from './rig';
import { dots, svgImage } from './theme-images';
import type { BackdropProps, BackdropVariant } from './theme-types';

/**
 * Trang trí theme Hải tặc: biển lúc hoàng hôn, tàu cướp biển qua lại thả kho báu, đảo dừa của thuyền
 * trưởng râu cam, bạch tuộc, cá heo, cá voi và khinh khí cầu. Cảnh vật nằm trong pirate-art.tsx, người và
 * con vật trong pirate-actors.tsx, tàu trong pirate-ship.tsx, chuyển động trong pirate.css.
 */

/** Một ô bong bóng `[x, y, bán kính]`. */
function bubbles(
  size: number,
  color: string,
  points: readonly (readonly [number, number, number])[],
) {
  return svgImage(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">${points
      .map(
        ([x, y, r]) =>
          `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" fill-opacity=".16" stroke="${color}" stroke-width="1.2"/><path d="M${x - r * 0.55} ${y - r * 0.1}A${r * 0.6} ${r * 0.6} 0 0 1 ${x} ${y - r * 0.6}" fill="none" stroke="${color}" stroke-width="1.4" stroke-linecap="round"/>`,
      )
      .join('')}</svg>`,
  );
}

const rising = (color: string) => ({
  far: bubbles(260, color, [
    [30, 40, 3],
    [150, 22, 2.4],
    [214, 118, 3.2],
    [92, 158, 2.6],
    [176, 226, 3],
  ]),
  near: bubbles(420, color, [
    [60, 80, 7],
    [300, 46, 5],
    [370, 236, 8],
    [170, 290, 5.5],
    [44, 378, 6],
  ]),
});

const NIGHT_BUBBLES = rising('#d6f3ff');
const LIGHT_BUBBLES = rising('#4fb3d6');

const BUBBLE_OPACITY: Record<BackdropVariant, number> = {
  full: 0.42,
  quiet: 0.22,
  canvas: 0.5,
  page: 0.32,
};

const SCENE: Box = [0, 0, 2400, 240];
/** Hình ở hai bên cảnh: điện thoại không thấy nên bỏ hẳn cho nhẹ. */
const WIDE_ONLY = 'max-lg:hidden';
const LAYER = 'absolute inset-0 size-full overflow-visible';

type SceneTone = 'night' | 'day' | 'dim';

/** [trên, dưới] của từng lớp, từ xa tới gần. `dim` là phong nền tối phía sau màn thi. */
const SCENE_COLORS: Record<
  SceneTone,
  {
    sea: [string, string];
    rock: [string, string];
    cave: string;
    light: string;
    green: string;
    waves: readonly (readonly [top: string, bottom: string])[];
    foam: string;
  }
> = {
  night: {
    sea: ['#c9788a', '#2f6f95'],
    rock: ['#6d4a78', '#94597a'],
    cave: '#3a2550',
    light: '#a8688a',
    green: '#4a3a63',
    waves: [
      ['#3a86a8', '#1e5f83'],
      ['#22698f', '#134a69'],
      ['#17557a', '#0a3049'],
    ],
    foam: '#ffe3c4',
  },
  day: {
    sea: ['#a5e0f0', '#5cc0df'],
    rock: ['#9fbccb', '#c3dbe3'],
    cave: '#6d93a8',
    light: '#cfe3ea',
    green: '#8cc6a4',
    waves: [
      ['#6fd0e8', '#3aa9d4'],
      ['#3fb1dc', '#2389c4'],
      ['#2794cf', '#1767a6'],
    ],
    foam: '#ffffff',
  },
  dim: {
    sea: ['#0b3a50', '#0a3448'],
    rock: ['#0f4259', '#0d3c52'],
    cave: '#07293a',
    light: '#124a63',
    green: '#0e4056',
    waves: [
      ['#0f4760', '#0b3a50'],
      ['#0d4059', '#093247'],
      ['#0b3a50', '#062a3b'],
    ],
    foam: '#1f5d78',
  },
};

/** Đảo đá hình đầu lâu ở chân trời; hang mắt có ánh lửa khi trời tối. */
function SkullRock({ tone }: { tone: SceneTone }) {
  const c = SCENE_COLORS[tone];
  return (
    <g transform="translate(742 134)">
      <path
        d="M-128 8Q-112-8-92-10-86-26-70-30-74-62-58-84-42-110-14-114 8-122 32-112 62-104 70-74 78-52 70-32 88-28 94-12 116-8 130 8z"
        fill={`url(#pirate-rock-${tone})`}
      />
      <path
        d="M-58-84Q-42-110-14-114-32-96-38-72T-52-36Q-68-52-58-84zM32-112Q58-94 54-64 62-86 50-104zM-92-10q10-12 22-20 0 14-8 26z"
        fill={c.light}
        opacity="0.6"
      />
      <path
        d="M-44-66Q-34-78-18-74-6-68-10-52-16-38-32-40-48-46-44-66zM16-72Q32-80 44-68 52-54 42-42 26-36 16-46 8-60 16-72zM0-40 8-24H-8zM-34 8V-8Q-32-20-22-18-16-24-8-18 0-22 8-18 16-24 22-18 34-20 36-8V8z"
        fill={c.cave}
      />
      <path d="M-22 8V-6h7V8zM-4 8V-9h8V8zM15 8V-6h7V8z" fill={`url(#pirate-rock-${tone})`} />
      {tone === 'night' && (
        <g fill="#ffb14d">
          <circle cx="-28" cy="-56" r="6" />
          <circle cx="29" cy="-56" r="6" />
          <circle cx="-28" cy="-56" r="13" opacity="0.28" />
          <circle cx="29" cy="-56" r="13" opacity="0.28" />
        </g>
      )}
      <PalmShadow x={-6} y={-110} s={0.34} fill={c.green} />
      <PalmShadow x={20} y={-108} s={0.28} fill={c.green} />
      <PalmShadow x={-100} y={-6} s={0.42} fill={c.green} />
      <PalmShadow x={92} y={-8} s={0.38} fill={c.green} />
    </g>
  );
}

/** Đảo núi lửa ở chân trời. */
function Volcano({ tone, x, s }: { tone: SceneTone; x: number; s: number }) {
  const c = SCENE_COLORS[tone];
  return (
    <g transform={`translate(${x} 134) scale(${s})`}>
      <path
        d="M-140 8Q-96-4-70-40-46-76-30-92-20-86-8-92 6-86 26-92 44-74 64-42 94-6 144 8z"
        fill={`url(#pirate-rock-${tone})`}
      />
      <path
        d="M-30-92Q-20-86-8-92 6-86 26-92L32-86Q20-72 14-56 8-74-2-78-10-58-18-74-30-62-34-88z"
        fill={tone === 'dim' ? c.light : tone === 'day' ? '#ff9a7a' : '#ff7a4d'}
      />
      <path d="M44-68Q50-30 92-2L144 8Q96-6 64-42z" fill={c.cave} opacity="0.25" />
      <PalmShadow x={-92} y={2} s={0.4} fill={c.green} />
      <PalmShadow x={-60} y={4} s={0.5} fill={c.green} />
      <PalmShadow x={88} y={4} s={0.44} fill={c.green} />
    </g>
  );
}

/** Chân trời: mặt trời, đảo xa và mặt biển xa, phần đứng yên phía sau cùng. */
function Horizon({ tone }: { tone: SceneTone }) {
  const c = SCENE_COLORS[tone];
  return (
    <svg viewBox="0 0 2400 240" className={LAYER}>
      <linearGradient id={`pirate-rock-${tone}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={c.rock[0]} />
        <stop offset="1" stopColor={c.rock[1]} />
      </linearGradient>
      {tone === 'night' && (
        <g transform="translate(1376 128)">
          <circle r="150" fill="url(#pirate-halo)" opacity="0.75" />
          <circle r="58" fill="#ffb765" />
          <circle r="47" fill="#ffd98a" />
        </g>
      )}
      {tone === 'day' && (
        <g transform="translate(1376 44)">
          <circle r="96" fill="url(#pirate-halo)" opacity="0.55" />
          <circle r="33" fill="#ffd25e" />
          <circle r="26" fill="#ffe594" />
        </g>
      )}
      <Volcano tone={tone} x={1640} s={0.94} />
      <Volcano tone={tone} x={150} s={0.8} />
      <SkullRock tone={tone} />
      <Slope id={`pirate-sea-${tone}`} colors={c.sea} d="M0 134H2400V240H0z" />
      {tone !== 'dim' && (
        <path
          d="M1330 141h92M1312 149h128M1336 157h84M560 143h70M700 150h110M860 142h60M1560 144h90M1690 151h70M1960 143h80M2140 150h110M240 146h90M70 152h80M1010 146h70M1130 152h90"
          stroke={tone === 'night' ? '#ffd9a0' : '#ffffff'}
          strokeWidth="2.6"
          strokeLinecap="round"
          opacity="0.6"
        />
      )}
    </svg>
  );
}

interface WaveShape {
  /** Bề ngang một ô lặp, chiều cao tới đáy cảnh và độ nhô của ngọn sóng, theo đơn vị của cảnh. */
  tile: number;
  height: number;
  crest: number;
  /** Giây trôi hết một ô; số âm trôi sang trái. */
  seconds: number;
}

/** Ba lớp sóng, từ xa tới gần. */
const WAVES: readonly [WaveShape, WaveShape, WaveShape] = [
  { tile: 220, height: 94, crest: 9, seconds: 26 },
  { tile: 280, height: 66, crest: 12, seconds: -21 },
  { tile: 340, height: 34, crest: 13, seconds: 17 },
];

/** Một ô sóng: hai ngọn nhọn cao thấp khác nhau, viền bọt trắng dày ở đỉnh. */
function waveTile(
  { tile, height, crest }: WaveShape,
  [top, bottom]: readonly [string, string],
  foam: string,
) {
  const steps = 48;
  const swell = (t: number) => {
    const peak = (at: number) => ((1 + Math.cos((t - at) * Math.PI * 2)) / 2) ** 3.2;
    return Math.max(peak(0.27), 0.68 * peak(0.77));
  };
  const line = Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const s = swell(t);
    return { x: t * tile, y: 2 + crest * (1 - s), foam: 1.6 + 3.6 * s };
  });
  const at = (x: number, y: number) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  const edge = line.map(({ x, y }) => at(x, y)).join('L');
  const inner = [...line]
    .reverse()
    .map((p) => at(p.x, p.y + p.foam))
    .join('L');
  const glint = (x: number, y: number, w: number) =>
    `M${x * tile} ${y}q${w / 2} ${w * 0.16} ${w} 0`;
  return svgImage(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${tile} ${height}" preserveAspectRatio="none"><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient><path d="M${edge}V${height}H0z" fill="url(#g)"/><path d="M${edge}L${inner}z" fill="${foam}" opacity=".9"/><path d="${glint(0.06, crest + 10, 26)}${glint(0.4, crest + 8, 34)}${glint(0.62, crest + 15, 22)}${glint(0.86, crest + 9, 24)}" fill="none" stroke="${foam}" stroke-width="1.8" stroke-linecap="round" opacity=".4"/></svg>`,
  );
}

const WAVE_IMAGES = Object.fromEntries(
  Object.entries(SCENE_COLORS).map(([tone, { waves, foam }]) => [
    tone,
    WAVES.map((shape, i) => waveTile(shape, waves[i] ?? ['', ''], foam)),
  ]),
) as Record<SceneTone, string[]>;

/** Dải sóng dài hết màn hình, trôi đúng một ô mỗi vòng nên không thấy chỗ nối. */
function Wave({
  tone,
  index,
  still = false,
}: {
  tone: SceneTone;
  index: 0 | 1 | 2;
  still?: boolean;
}) {
  const { tile, height, seconds } = WAVES[index];
  return (
    <div
      className={still ? 'absolute inset-0' : 'pirate-swell absolute inset-0'}
      style={{ animationDelay: `${index * -2.3}s` }}
    >
      <div
        className={still ? 'pirate-wave' : 'pirate-wave pirate-wave-run'}
        style={
          {
            backgroundImage: WAVE_IMAGES[tone][index],
            animationDuration: `${Math.abs(seconds)}s`,
            animationDirection: seconds < 0 ? 'reverse' : 'normal',
            '--pirate-tile': tile,
            '--pirate-deep': height,
          } as CSSProperties
        }
      />
    </div>
  );
}

/** Kho báu tàu thả lại; `at` là mốc (% chu kỳ) tàu vừa dừng ở chỗ đó. */
const TREASURES = [
  { at: 11, left: 'calc(16cqw + var(--pirate-ship) * 0.98)', from: -60, Gift: ClosedChest },
  { at: 26, left: 'calc(56cqw + var(--pirate-ship) * 0.98)', from: -60, Gift: Barrel },
  { at: 61, left: 'calc(68cqw - var(--pirate-ship) * 0.14)', from: 60, Gift: Bottle },
  { at: 77, left: 'calc(30cqw - var(--pirate-ship) * 0.14)', from: 60, Gift: ClosedChest },
];

/** Tàu cướp biển qua lại, dừng bốn chỗ ném xuống biển một món kho báu nổi bập bềnh. */
function ShipVoyage() {
  return (
    <div className="pirate-lane">
      <div className="pirate-ship">
        <div className="pirate-ship-face relative aspect-[332/320]">
          <div className="theme-rock pirate-sailing absolute inset-0">
            <Ship />
          </div>
        </div>
      </div>
      {TREASURES.map(({ at, left, from, Gift }) => (
        <div
          key={at}
          className="pirate-gift"
          style={
            {
              left,
              animationDelay: `calc(var(--pirate-run) * ${at / 100})`,
              '--pirate-from': `${from}px`,
            } as CSSProperties
          }
        >
          <svg
            viewBox="-30 -50 60 56"
            className="theme-rock pirate-float block w-full overflow-visible"
          >
            <Gift />
          </svg>
        </div>
      ))}
    </div>
  );
}

const SAND = {
  main: 'M872 240Q896 214 944 207 1010 194 1100 195 1210 193 1276 207 1326 216 1346 240z',
  left: 'M96 240Q122 212 176 206 260 193 350 196 470 194 520 208 560 218 578 240z',
  right: 'M1846 240Q1872 214 1922 207 2010 194 2100 196 2220 194 2276 208 2312 218 2330 240z',
};

/** Bãi cát: mép dưới ướt sẫm màu, vài bụi cỏ, vỏ ốc và sao biển. */
function Sand({ d, wide = false }: { d: string; wide?: boolean }) {
  return (
    <svg viewBox="0 0 2400 240" className={`${LAYER} ${wide ? WIDE_ONLY : ''}`}>
      <path d={d} fill="#c98f52" transform="translate(0 3)" />
      <path d={d} fill="url(#pirate-sand)" />
    </svg>
  );
}

const tuft = (x: number, y: number) =>
  `M${x - 12} ${y}q1-10-5-14 9 2 10 11 0-13 5-19 3 8 3 18 3-9 11-11-6 5-6 15z`;

/** Đảo giữa của thuyền trưởng, nằm trong phần điện thoại nhìn thấy, và hai đảo ở hai bên. */
function Islands() {
  return (
    <>
      <PlacedPalm scene={SCENE} x={930} y={210} s={1.12} flip />
      <PlacedPalm scene={SCENE} x={968} y={206} s={0.9} delay={-3} />
      <PlacedPalm scene={SCENE} x={1316} y={218} s={0.84} delay={-5} />
      <Sand d={SAND.main} />
      <svg viewBox="0 0 2400 240" className={LAYER}>
        <path d={`${tuft(906, 215)}${tuft(1010, 200)}${tuft(1296, 214)}`} fill="#55b35c" />
        <Signpost x={1034} y={209} s={0.86} />
        <path d="M1064 220l2.6 5.6 6 .6-4.5 4 1.4 6-5.5-3-5.5 3 1.4-6-4.5-4 6-.6z" fill="#ff7f66" />
      </svg>
      <PlacedParrot scene={SCENE} x={1036} y={157} s={0.62} />
      <PlacedCaptain scene={SCENE} x={1108} y={214} s={0.84} delay={-1} />
      <PlacedChest scene={SCENE} x={1190} y={215} s={0.96} />
      <PlacedKid look="boy" scene={SCENE} x={1254} y={218} s={0.82} delay={-1.9} />

      <PlacedPalm scene={SCENE} x={168} y={210} s={1.04} flip delay={-2} className={WIDE_ONLY} />
      <PlacedPalm scene={SCENE} x={472} y={206} s={1.14} delay={-4} className={WIDE_ONLY} />
      <PlacedPalm scene={SCENE} x={440} y={206} s={0.86} flip delay={-1} className={WIDE_ONLY} />
      <Sand d={SAND.left} wide />
      <svg viewBox="0 0 2400 240" className={`${LAYER} ${WIDE_ONLY}`}>
        <path
          d={`${tuft(140, 214)}${tuft(498, 206)}${tuft(1940, 207)}${tuft(2262, 208)}`}
          fill="#55b35c"
        />
        <Hut x={272} y={207} s={1.04} />
        <Barrel x={398} y={214} s={0.84} />
        <Barrel x={428} y={217} s={0.8} />
        <Barrel x={413} y={187} s={0.76} />
      </svg>
      <PlacedTorch scene={SCENE} x={206} y={216} s={0.78} className={WIDE_ONLY} />
      <PlacedTorch scene={SCENE} x={348} y={216} s={0.78} delay={-1} className={WIDE_ONLY} />
      <PlacedKid
        look="girl"
        scene={SCENE}
        x={476}
        y={217}
        s={0.84}
        delay={-2.4}
        className={WIDE_ONLY}
      />
      <PlacedCrab scene={SCENE} x={540} y={226} s={0.7} className={WIDE_ONLY} />

      <PlacedPalm scene={SCENE} x={1930} y={210} s={1.1} flip delay={-3} className={WIDE_ONLY} />
      <PlacedPalm scene={SCENE} x={2212} y={206} s={1.06} delay={-6} className={WIDE_ONLY} />
      <PlacedPalm scene={SCENE} x={2246} y={210} s={0.8} delay={-1} className={WIDE_ONLY} />
      <Sand d={SAND.right} wide />
      <svg viewBox="0 0 2400 240" className={`${LAYER} ${WIDE_ONLY}`}>
        <Signpost x={1994} y={212} s={0.84} />
        <Barrel x={2170} y={214} s={0.84} />
        <Barrel x={2200} y={217} s={0.78} />
        <Bottle x={2236} y={222} s={0.6} turn={62} />
      </svg>
      <PlacedParrot scene={SCENE} x={2170} y={184} s={0.62} delay={-2} className={WIDE_ONLY} />
      <PlacedKid
        look="sailor"
        scene={SCENE}
        x={2052}
        y={217}
        s={0.84}
        delay={-3.1}
        className={WIDE_ONLY}
      />
      <PlacedChest scene={SCENE} x={2118} y={217} s={0.9} delay={-4} className={WIDE_ONLY} />
      <PlacedCrab scene={SCENE} x={1900} y={228} s={0.7} delay={-4} className={WIDE_ONLY} />
    </>
  );
}

/**
 * Biển và đảo ở mép dưới, xếp từ xa tới gần: chân trời, sóng xa, cá voi, tàu, sóng giữa che đáy tàu, đảo,
 * sóng gần. Phần sáng nằm gọn trong chiều cao của ThemeSceneSpace.
 */
function Sea({ soft }: { soft: boolean }) {
  const tone = soft ? 'day' : 'night';
  return (
    <>
      <div className="pirate-scene">
        <Horizon tone={tone} />
      </div>
      <Wave tone={tone} index={0} />
      <div className="pirate-scene">
        <PlacedWhale scene={SCENE} x={1770} y={176} s={0.72} className={WIDE_ONLY} />
        <PlacedDolphin scene={SCENE} x={620} y={186} s={0.96} className={WIDE_ONLY} />
        <PlacedDolphin scene={SCENE} x={690} y={186} s={0.8} delay={0.5} className={WIDE_ONLY} />
      </div>
      <ShipVoyage />
      <div className="pirate-scene">
        <PlacedOctopus scene={SCENE} x={1452} y={166} s={0.7} />
      </div>
      <Wave tone={tone} index={1} />
      <div className="pirate-scene">
        <Islands />
      </div>
      <Wave tone={tone} index={2} />
    </>
  );
}

/** Biển đêm đứng yên, dùng lúc đang thi. */
function DimSea() {
  return (
    <>
      <div className="pirate-scene">
        <Horizon tone="dim" />
      </div>
      <Wave tone="dim" index={0} still />
      <Wave tone="dim" index={1} still />
      <div className="pirate-scene">
        <svg viewBox="0 0 2400 240" className={LAYER}>
          {[
            [930, 1.1],
            [980, 0.86],
            [170, 1.05],
            [470, 1.1],
            [1930, 1.08],
            [2230, 1],
          ].map(([x, s]) => (
            <PalmShadow key={x} x={x} y={212} s={s} fill="#0a3448" />
          ))}
          {Object.values(SAND).map((d) => (
            <path key={d} d={d} fill="#0f445c" />
          ))}
        </svg>
      </div>
      <Wave tone="dim" index={2} still />
    </>
  );
}

const STARS = [
  dots('#e6f6ff', [
    [30, 40, 1],
    [170, 90, 0.8],
    [250, 30, 1.2],
    [90, 170, 0.8],
    [300, 200, 1],
  ]),
  dots('#ffe2a0', [
    [70, 100, 1.1],
    [220, 150, 1.2],
    [130, 20, 0.9],
    [320, 90, 0.8],
  ]),
];

/** Mây trôi rất chậm, ở nửa dưới bầu trời để không nằm sau tiêu đề và đoạn chữ đầu trang. */
const CLOUDS = [
  { left: 5, top: 50, size: 180, wide: true },
  { left: 58, top: 44, size: 140, wide: true },
  { left: 80, top: 56, size: 210, wide: true },
  { left: 30, top: 60, size: 120, wide: false },
] as const;

function Clouds({ soft, still = false }: { soft: boolean; still?: boolean }) {
  return CLOUDS.map(({ left, top, size, wide }, i) => (
    <div
      key={left}
      className={`absolute ${still ? 'opacity-10' : 'pirate-cloud'} ${wide ? WIDE_ONLY : ''} ${soft ? 'opacity-90' : 'opacity-30'}`}
      style={{ left: `${left}%`, top: `${top}%`, width: size, animationDelay: `${i * -11}s` }}
    >
      {soft ? <Cloud fill="#ffffff" shade="#d5ecf6" /> : <Cloud fill="#8f7aa8" shade="#c97f96" />}
    </div>
  ));
}

/** Hoàng hôn trên biển. `still`: đứng yên, dùng lúc đang thi. */
function DuskSky({ still }: { still: boolean }) {
  return (
    <>
      <div className={`absolute inset-0 ${still ? 'pirate-dusk-still' : 'pirate-dusk'}`} />
      {STARS.map((image, i) => (
        <div
          key={i}
          className={`absolute inset-x-0 top-0 h-3/5 opacity-60 ${still ? '' : 'animate-theme-twinkle motion-reduce:animate-none'}`}
          style={{
            backgroundImage: image,
            backgroundSize: '340px 240px',
            animationDelay: `${i * -2.4}s`,
          }}
        />
      ))}
      {!still && <Clouds soft={false} />}
    </>
  );
}

/** Khinh khí cầu bay qua bay lại trên biển, giữa đường thả một rương kho báu treo dù. */
function AirshipFlight() {
  return (
    <div className="absolute inset-x-0 bottom-[218px] h-0 sm:bottom-[465px]">
      <div className="pirate-parachute absolute top-[64px] left-[50cqw] w-8 sm:top-[190px] sm:w-12">
        <svg
          viewBox="-34 -2 68 104"
          className="theme-rock pirate-parachute-swing w-full overflow-visible"
        >
          <path
            d="M-32 28-10 74M32 28 10 74M-12 26-4 74M12 26 4 74"
            stroke="#8a6238"
            strokeWidth="1.4"
          />
          <path
            d="M-34 30Q-32 0 0 0T34 30Q28 24 23 30 17 24 11.5 30 6 24 0 30-6 24-11.5 30-17 24-23 30-28 24-34 30z"
            fill="url(#pirate-red)"
          />
          <path
            d="M-11.5 30Q-12 4 0 0 12 4 11.5 30 6 24 0 30-6 24-11.5 30z"
            fill="url(#pirate-sail)"
          />
          <ClosedChest y={100} s={0.64} />
        </svg>
      </div>
      <div className="pirate-airship">
        <div className="pirate-airship-face relative aspect-[260/236]">
          <div className="theme-rock pirate-hover absolute inset-0">
            <Airship />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Đàn hải âu bay ngang trời, chỉ khi trời trống: chim trắng bay sau chữ làm chữ khó đọc. */
function Gulls() {
  return (
    <div className="absolute inset-x-0 bottom-[190px] h-0 sm:bottom-[300px]">
      <div className="pirate-gulls">
        {[
          [0, 26, 40],
          [48, 0, 34],
          [66, 46, 28],
        ].map(([left, top, width], i) => (
          <div key={i} className="absolute aspect-[48/36]" style={{ left, top, width }}>
            <Gull delay={i * -0.47} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Backdrop({ variant, openSky = variant === 'canvas' }: BackdropProps) {
  const light = variant === 'canvas' || variant === 'page';
  const bubble = light ? LIGHT_BUBBLES : NIGHT_BUBBLES;
  const scene = variant === 'full' || variant === 'canvas';
  return (
    <div className={`pirate-sky absolute inset-0 ${variant === 'canvas' ? 'pirate-wide-sky' : ''}`}>
      <ArtDefs />
      {!light && <DuskSky still={variant === 'quiet'} />}
      {variant === 'canvas' && <div className="pirate-day absolute inset-0" />}
      {variant === 'quiet' && <DimSea />}
      {variant === 'canvas' && <Clouds soft />}
      {scene && openSky && <Gulls />}
      {scene && openSky && <AirshipFlight />}
      {scene && <Sea soft={light} />}
      <div
        className="absolute inset-0 animate-theme-sway motion-reduce:animate-none"
        style={{ opacity: BUBBLE_OPACITY[variant] }}
      >
        <FallingLayer image={bubble.far} tile={260} seconds={26} opacity={0.7} rise />
        <FallingLayer image={bubble.near} tile={420} seconds={30} opacity={0.8} rise />
      </div>
    </div>
  );
}

const ROPE_WIDTH = 160;
/** Thu nhỏ khi vẽ để cờ không chạm vào tiêu đề trang. */
const ROPE_SIZE = '120px 23px';

const PENNANTS = [
  [16, 6.5, '#e23b41'],
  [32, 8.5, '#ffc94d'],
  [48, 8.5, '#2f8fc4'],
  [64, 6.5, '#fff3d6'],
  [96, 6.5, '#ffc94d'],
  [112, 8.5, '#e23b41'],
  [128, 8.5, '#fff3d6'],
  [144, 6.5, '#2f8fc4'],
] as const;

/** Dây thừng treo cờ đuôi nheo xen đèn bão: cờ là nền cố định, hai lớp ánh đèn nháy lệch nhau. */
function flagRope(part: 'rope' | 'even' | 'odd') {
  const lamps = [0, 80, 160]
    .map((x, i) => {
      if (part !== 'rope') {
        if ((i % 2 === 0) !== (part === 'even')) return '';
        return `<circle cx="${x}" cy="15" r="12" fill="#ffb03a" opacity=".32"/><ellipse cx="${x}" cy="15" rx="3" ry="4" fill="#fff0b0"/>`;
      }
      return `<path d="M${x} 3v5" stroke="#8a5a2c" stroke-width="1.6"/><path d="M${x - 5} 10h10l-1 11h-8z" fill="#ffc94d" stroke="#6b431f" stroke-width="1.4"/><path d="M${x - 6} 10l6-4 6 4zM${x - 5} 21h10v2h-10z" fill="#6b431f"/>`;
    })
    .join('');
  const flags =
    part === 'rope'
      ? `${PENNANTS.map(([x, y, fill]) => `<path d="M${x - 6.5} ${y - 0.5}h13L${x} ${y + 14}z" fill="${fill}"/><path d="M${x} ${y - 0.5}h6.5L${x} ${y + 14}z" fill="#000" opacity=".12"/>`).join('')}<path d="M0 3Q40 14 80 3 120 14 160 3" fill="none" stroke="#a8743c" stroke-width="2.4"/><path d="M0 3Q40 14 80 3 120 14 160 3" fill="none" stroke="#e0b070" stroke-width="1.2" stroke-dasharray="3 3"/>`
      : '';
  return svgImage(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${ROPE_WIDTH}" height="31">${flags}${lamps}</svg>`,
  );
}

const ROPES = { rope: flagRope('rope'), even: flagRope('even'), odd: flagRope('odd') };

/** Sóng thấp ở chân header, tàu nhỏ lướt phía trên. */
const HEADER_WAVE = svgImage(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="12"><path d="M0 7Q10 7 20 3 30-.5 40 4 50 8 60 4 70 0 80 7V12H0z" fill="#17607f"/><path d="M0 7Q10 7 20 3 30-.5 40 4 50 8 60 4 70 0 80 7" fill="none" stroke="#8fd3e8" stroke-width="1.3"/></svg>',
);

/** Dây cờ treo dưới header; tàu nhỏ thỉnh thoảng lướt sóng ngang phía sau chữ. */
export function HeaderTrim() {
  const layer = 'absolute inset-0 bg-repeat-x';
  return (
    <>
      <ArtDefs />
      <div className="pirate-strip absolute inset-y-0 right-72 left-44 -z-10 overflow-hidden mask-x-from-95% max-sm:hidden">
        <div className="pirate-mini aspect-[112/74]">
          <div className="theme-rock pirate-sailing absolute inset-0">
            <MiniShip />
          </div>
        </div>
        <div className="pirate-ripple" style={{ backgroundImage: HEADER_WAVE }} />
      </div>
      <div className="absolute inset-x-0 top-full h-[23px]">
        <div className={layer} style={{ backgroundImage: ROPES.rope, backgroundSize: ROPE_SIZE }} />
        <div
          className={`${layer} animate-theme-twinkle motion-reduce:animate-none`}
          style={{ backgroundImage: ROPES.even, backgroundSize: ROPE_SIZE }}
        />
        <div
          className={`${layer} animate-theme-twinkle [animation-delay:-2.4s] motion-reduce:animate-none`}
          style={{ backgroundImage: ROPES.odd, backgroundSize: ROPE_SIZE }}
        />
      </div>
    </>
  );
}

/** Mũ thuyền trưởng đội lên chữ "O" của tên ứng dụng. */
export function LogoMark() {
  return (
    <svg
      viewBox="-32 -108 72 38"
      className="absolute -top-[0.5em] -left-[0.36em] w-[1.6em] -rotate-12 overflow-visible"
    >
      <CaptainHat fill="#4b3a5c" feather="#ff6d59" />
    </svg>
  );
}

const MENU_BOX: Box = [0, 0, 208, 168];

/** Góc dưới của menu quản lý: thuyền trưởng canh kho báu trên bãi biển lúc hoàng hôn. */
export function MenuArt() {
  return (
    <div className="relative aspect-[208/168]">
      <Piece box={MENU_BOX}>
        <circle cx="146" cy="100" r="58" fill="url(#pirate-halo)" opacity="0.6" />
        <circle cx="146" cy="100" r="21" fill="#ffc879" />
        <Slope id="pirate-menu-sea" colors={['#2f7a9b', '#134a69']} d="M0 104H208V168H0z" />
        <path
          d="M126 110h40M132 116h30M20 112h34M70 120h26M172 122h26"
          stroke="#ffe0b0"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.6"
        />
      </Piece>
      <div className="absolute top-[37%] left-[66%] w-[27%]">
        <div className="theme-rock pirate-sailing relative aspect-[112/74]">
          <MiniShip />
        </div>
      </div>
      <Piece box={MENU_BOX}>
        <path d="M96 120q12-6 24 0t24 0 24 0 24 0 24 0v20H96z" fill="#1c5a7b" />
        <path
          d="M96 120q12-6 24 0t24 0 24 0 24 0 24 0"
          fill="none"
          stroke="#a9dcec"
          strokeWidth="1.6"
        />
      </Piece>
      <PlacedPalm scene={MENU_BOX} x={30} y={150} s={0.86} />
      <Piece box={MENU_BOX}>
        <path d="M0 146Q50 134 110 139T208 150V168H0z" fill="url(#pirate-sand)" />
        <path d={tuft(14, 147)} fill="#55b35c" />
      </Piece>
      <PlacedCaptain scene={MENU_BOX} x={98} y={157} s={0.6} />
      <PlacedChest scene={MENU_BOX} x={160} y={160} s={0.7} />
    </div>
  );
}
