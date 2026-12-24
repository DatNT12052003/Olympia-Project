import type { CSSProperties } from 'react';
import { FallingLayer } from './FallingLayer';
import {
  KiteNinja,
  PaperCrane,
  PlacedCat,
  PlacedFrog,
  PlacedKid,
  PlacedPanda,
  PlacedSensei,
  Runner,
} from './ninja-actors';
import {
  ArtDefs,
  BambooShadow,
  Bridge,
  Cloud,
  Dojo,
  Dummy,
  LilyPad,
  Log,
  PaperLantern,
  PlacedBamboo,
  PlacedMaple,
  PlacedStoneLantern,
  Poles,
  Rock,
  Shuriken,
  Smoke,
  Target,
  Torii,
  UmbrellaScroll,
} from './ninja-art';
import { KITE_BOX, MAPLE_LEAF, roof, RUNNER_BOX } from './ninja-shapes';
import { type Box, Piece, Place, Slope } from './rig';
import { dots, svgImage } from './theme-images';
import type { BackdropProps, BackdropVariant } from './theme-types';

/**
 * Trang trí theme Ninja: làng ninja đêm trăng, lá phong bay; ninja chạy trên nóc tường, tung bom khói rồi
 * biến mất, sư phụ ngồi thiền lơ lửng, ninja cưỡi diều thả mật thư. Cảnh vật nằm trong ninja-art.tsx, người
 * và con vật trong ninja-actors.tsx, chuyển động trong ninja.css.
 */

type LeafSpot = readonly [x: number, y: number, size: number, turn: number, color: number];

function leaves(size: number, colors: readonly string[], spots: readonly LeafSpot[]) {
  return svgImage(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">${spots
      .map(
        ([x, y, s, turn, color]) =>
          `<path d="${MAPLE_LEAF}" transform="translate(${x} ${y}) rotate(${turn}) scale(${s})" fill="${colors[color] ?? ''}"/>`,
      )
      .join('')}</svg>`,
  );
}

const falling = (colors: readonly string[]) => ({
  far: leaves(260, colors, [
    [34, 44, 0.42, 20, 0],
    [156, 26, 0.36, 140, 1],
    [216, 122, 0.44, 250, 2],
    [96, 160, 0.38, 80, 0],
    [180, 224, 0.42, 310, 1],
  ]),
  near: leaves(420, colors, [
    [64, 84, 0.86, 30, 1],
    [304, 50, 0.7, 200, 0],
    [366, 240, 0.92, 110, 2],
    [172, 294, 0.74, 280, 0],
    [48, 376, 0.8, 160, 2],
  ]),
});

const NIGHT_LEAVES = falling(['#ff9d5c', '#f5604a', '#ffce6b']);
const LIGHT_LEAVES = falling(['#f58a4a', '#e8564a', '#f3b13c']);

const LEAF_OPACITY: Record<BackdropVariant, number> = {
  full: 0.46,
  quiet: 0.22,
  canvas: 0.4,
  page: 0.24,
};

const SCENE: Box = [0, 0, 2400, 240];
/** Hình ở hai bên cảnh: điện thoại không thấy nên bỏ hẳn cho nhẹ. */
const WIDE_ONLY = 'max-lg:hidden';
const LAYER = 'absolute inset-0 size-full overflow-visible';

type SceneTone = 'night' | 'day' | 'dim';
type Pair = [string, string];

/** [trên, dưới] của từng lớp, từ xa tới gần. `dim` là phong nền tối phía sau màn thi. */
const SCENE_COLORS: Record<
  SceneTone,
  {
    peak: Pair;
    snow: string;
    hill: Pair;
    grove: string;
    castle: {
      roof: string;
      ridge: string;
      wall: string;
      shade: string;
      light: string;
      stone: string;
    };
    wall: { cap: Pair; tile: string; plaster: Pair; post: string; stone: Pair; joint: string };
    ground: Pair;
    path: string;
  }
> = {
  night: {
    peak: ['#7a58b4', '#b266a8'],
    snow: '#f3dcf2',
    hill: ['#5a3f92', '#74457f'],
    grove: '#4a3585',
    castle: {
      roof: '#4a4190',
      ridge: '#ffd45c',
      wall: '#f0dfe6',
      shade: '#c3a9cc',
      light: '#ffc94d',
      stone: '#7d70a6',
    },
    wall: {
      cap: ['#6f66ae', '#3d3577'],
      tile: '#a49ce0',
      plaster: ['#d9cbe6', '#b5a3cc'],
      post: '#5b4a86',
      stone: ['#8578ae', '#5b4f86'],
      joint: '#4a3f74',
    },
    ground: ['#3f8a6c', '#1c4c4c'],
    path: '#c9b0b4',
  },
  day: {
    peak: ['#b7b3e6', '#e0cdee'],
    snow: '#ffffff',
    hill: ['#c3c6ee', '#d8dbe9'],
    grove: '#a9cdb6',
    castle: {
      roof: '#6a63ab',
      ridge: '#efb63a',
      wall: '#fffaf2',
      shade: '#dcd3e6',
      light: '#8f86c9',
      stone: '#b6afcc',
    },
    wall: {
      cap: ['#8f88c9', '#5a5299'],
      tile: '#c9c4ef',
      plaster: ['#fffdf8', '#f0e4e2'],
      post: '#a08fc0',
      stone: ['#c6c0d8', '#9f97bb'],
      joint: '#857ca6',
    },
    ground: ['#a4dc7c', '#58ad62'],
    path: '#f3dcb4',
  },
  dim: {
    peak: ['#2f1f5c', '#2c1c55'],
    snow: '#3b2a6b',
    hill: ['#2a1a50', '#281949'],
    grove: '#25164a',
    castle: {
      roof: '#23154a',
      ridge: '#3b2a6b',
      wall: '#34245f',
      shade: '#2c1d53',
      light: '#4a3878',
      stone: '#2a1b50',
    },
    wall: {
      cap: ['#36265f', '#281a4d'],
      tile: '#443270',
      plaster: ['#2c1d52', '#261849'],
      post: '#34245c',
      stone: ['#291b4d', '#221542'],
      joint: '#33245b',
    },
    ground: ['#221644', '#1a1037'],
    path: '#2a1c4e',
  },
};

/** Núi tuyết ở chân trời. */
function Peak({ tone, x, s }: { tone: SceneTone; x: number; s: number }) {
  const c = SCENE_COLORS[tone];
  return (
    <g transform={`translate(${x} 160) scale(${s})`}>
      <path
        d="M-230 10Q-96-26-30-122-26-128-20-127-10-123 0-126 10-129 20-127 26-128 30-122 96-26 230 10z"
        fill={`url(#ninja-peak-${tone})`}
      />
      <path
        d="M-30-122Q-26-128-20-127-10-123 0-126 10-129 20-127 26-128 30-122 48-96 70-72L52-80 44-62 28-82 14-54 0-80-16-58-28-80-44-60-52-80-70-72Q-48-96-30-122z"
        fill={c.snow}
      />
    </g>
  );
}

const CASTLE_TIERS = [
  { y: -34, w: 66, wall: 30, roof: 20 },
  { y: -80, w: 50, wall: 26, roof: 19 },
  { y: -122, w: 34, wall: 23, roof: 24 },
];

/** Lâu đài ba tầng trên nền đá; `y` của mỗi tầng là chân tường. */
function Castle({ tone, x, s }: { tone: SceneTone; x: number; s: number }) {
  const c = SCENE_COLORS[tone].castle;
  return (
    <g transform={`translate(${x} 176) scale(${s})`}>
      <path d="M-96 0Q-76-10-70-34H70Q76-10 96 0z" fill={c.stone} />
      {CASTLE_TIERS.map(({ y, w, wall, roof: h }, tier) => (
        <g key={y}>
          <path d={`M${-w} ${y}V${y - wall}H${w}V${y}z`} fill={c.wall} />
          <path d={`M${-w} ${y - 9}H${w}V${y}H${-w}z`} fill={c.shade} />
          {Array.from({ length: 5 - tier }, (_, i) => (i - (4 - tier) / 2) * (w / 2.6)).map(
            (at) => (
              <path key={at} d={`M${at - 4} ${y - wall + 8}h8v${wall - 18}h-8z`} fill={c.light} />
            ),
          )}
          <path d={roof(y - wall, w + 10, h)} fill={c.roof} />
          {tier < 2 && (
            <path
              d={`M${-w * 0.42} ${y - wall}Q${-w * 0.14} ${y - wall - 4} 0 ${y - wall - h + 1}Q${w * 0.14} ${y - wall - 4} ${w * 0.42} ${y - wall}z`}
              fill={c.shade}
              stroke={c.roof}
              strokeWidth="5"
              strokeLinejoin="round"
            />
          )}
          <path
            d={`M${-w - 8} ${y - wall + 2.5}H${w + 8}`}
            stroke={c.ridge}
            strokeWidth="1.8"
            opacity="0.85"
          />
        </g>
      ))}
      <path d="M-25-171H25V-165H-25z" fill={c.roof} />
      <path d="M-25-170q-8-2-7-12 6 4 12 6zM25-170q8-2 7-12-6 4-12 6z" fill={c.ridge} />
    </g>
  );
}

/** Tháp năm tầng nhỏ ở xa. */
function Pagoda({ tone, x, s }: { tone: SceneTone; x: number; s: number }) {
  const c = SCENE_COLORS[tone].castle;
  return (
    <g transform={`translate(${x} 176) scale(${s})`}>
      {[0, 1, 2, 3, 4].map((i) => {
        const y = -i * 27;
        const w = 30 - i * 3.4;
        return (
          <g key={i}>
            <path d={`M${-w} ${y}v-18h${2 * w}v18z`} fill={c.wall} />
            <path d={`M-5 ${y}v-13h10v13z`} fill={c.light} />
            <path d={roof(y - 16, w + 13, 12)} fill={c.roof} />
          </g>
        );
      })}
      <path d="M0-136V-164M-5-142H5M-4-148H4M-3-154H3" stroke={c.ridge} strokeWidth="2.4" />
    </g>
  );
}

/** Chân trời: trăng, núi, lâu đài và rừng trúc xa, phần đứng yên phía sau cùng. */
function Horizon({ tone }: { tone: SceneTone }) {
  const c = SCENE_COLORS[tone];
  return (
    <svg viewBox="0 0 2400 240" className={LAYER}>
      <linearGradient id={`ninja-peak-${tone}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={c.peak[0]} />
        <stop offset="1" stopColor={c.peak[1]} />
      </linearGradient>
      {tone === 'night' && (
        <g transform="translate(1300 58)">
          <circle r="150" fill="url(#ninja-halo)" opacity="0.55" />
          <circle r="62" fill="#ffe9b0" />
          <g fill="#f3cf86" opacity="0.6">
            <circle cx="-24" cy="-18" r="11" />
            <circle cx="16" cy="-34" r="7" />
            <circle cx="-6" cy="22" r="9" />
          </g>
        </g>
      )}
      {tone === 'day' && (
        <g transform="translate(1290 48)">
          <circle r="96" fill="url(#ninja-halo)" opacity="0.6" />
          <circle r="34" fill="#ff9a7a" />
        </g>
      )}
      <Peak tone={tone} x={690} s={1.02} />
      <Peak tone={tone} x={1790} s={0.92} />
      <Slope
        id={`ninja-hill-${tone}`}
        colors={c.hill}
        d="M0 128Q160 84 330 122T640 128 940 104 1240 128 1560 112 1860 128 2130 96 2400 124V240H0z"
      />
      {[60, 118, 200, 560, 610, 850, 900, 1140, 1600, 1660, 1990, 2060, 2300, 2350].map((x, i) => (
        <BambooShadow key={x} x={x} y={150} s={i % 2 ? 0.62 : 0.76} fill={c.grove} />
      ))}
      <Castle tone={tone} x={1450} s={0.92} />
      <Pagoda tone={tone} x={430} s={0.86} />
      <Pagoda tone={tone} x={2180} s={0.92} />
    </svg>
  );
}

/** Một ô tường thành: mái ngói, vách trắng có cột và lỗ châu mai, chân đá. */
function wallTile({ wall: c }: (typeof SCENE_COLORS)[SceneTone]) {
  const gradient = (id: string, [top, bottom]: Pair) =>
    `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient>`;
  const ends = Array.from({ length: 15 }, (_, i) => i * 16 + 8);
  return svgImage(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 114" preserveAspectRatio="none"><defs>${gradient('c', c.cap)}${gradient('p', c.plaster)}${gradient('s', c.stone)}</defs><path d="M0 24H240V66H0z" fill="url(#p)"/><path d="M0 24H240V31H0z" fill="${c.post}" opacity=".45"/><path d="M-4 24h8v42h-8zM236 24h8v42h-8zM116 24h8v42h-8zM0 60H240v5H0z" fill="${c.post}"/><path d="M52 40h16v11H52zM178 40l8 11h-16z" fill="${c.post}" opacity=".7"/><path d="M0 65H240V114H0z" fill="url(#s)"/><path d="M0 79q30-3 60 1t60-1 60 1 60-1M0 96q30 2 60-1t60 1 60-1 60 1M22 65l3 14M70 65l-3 15M128 65l4 14M186 65l-3 15M44 80l-4 16M100 79l3 17M156 80l4 15M214 79l-4 17" fill="none" stroke="${c.joint}" stroke-width="2" opacity=".6"/><path d="M0 6H240V22H0z" fill="url(#c)"/><path d="M0 2.5H240V9H0z" fill="${c.cap[1]}"/><path d="M0 3.5H240" stroke="${c.tile}" stroke-width="2"/>${ends.map((x) => `<path d="M${x} 9V20" stroke="${c.cap[1]}" stroke-width="2.4" opacity=".6"/><circle cx="${x + 8}" cy="21" r="4" fill="${c.cap[0]}" stroke="${c.cap[1]}" stroke-width="1.4"/>`).join('')}<circle cx="0" cy="21" r="4" fill="${c.cap[0]}" stroke="${c.cap[1]}" stroke-width="1.4"/></svg>`,
  );
}

const WALL_IMAGES = Object.fromEntries(
  Object.entries(SCENE_COLORS).map(([tone, colors]) => [tone, wallTile(colors)]),
) as Record<SceneTone, string>;

function Wall({ tone }: { tone: SceneTone }) {
  return <div className="ninja-wall" style={{ backgroundImage: WALL_IMAGES[tone] }} />;
}

/** Mốc bom khói nổ, theo % chu kỳ `ninja-dash`: chỗ ninja biến mất và chỗ hiện ra. */
const PUFFS = [
  { at: 5.2, left: 24 },
  { at: 8.7, left: 62 },
  { at: 54.2, left: 74 },
  { at: 57.7, left: 34 },
];

/** Khúc gỗ thế thân nằm lại chỗ ninja vừa biến mất. */
const LOGS = [
  { at: 5.4, left: 24 },
  { at: 54.4, left: 74 },
];

const cue = (at: number): CSSProperties => ({
  animationDelay: `calc(var(--ninja-run) * ${at / 100})`,
});

const runnerRatio = { aspectRatio: `${RUNNER_BOX[2]} / ${RUNNER_BOX[3]}` };

/** Ninja áo xanh chạy trên nóc tường, dùng thuật thế thân; hai bạn đuổi theo sau. */
function RooftopRun() {
  return (
    <div className="ninja-lane">
      {LOGS.map(({ at, left }) => (
        <svg
          key={at}
          viewBox="-26 -52 52 54"
          className="ninja-log overflow-visible"
          style={{ left: `calc(${left}cqw + var(--ninja-w) * 0.3)`, ...cue(at) }}
        >
          <Log />
        </svg>
      ))}
      <div className="ninja-dash">
        <div className="ninja-face relative" style={runnerRatio}>
          <Runner look="blue" />
        </div>
      </div>
      <div className="ninja-chase">
        {(['pink', 'green'] as const).map((look, i) => (
          <div
            key={look}
            className={i ? 'absolute inset-0' : 'relative'}
            style={{ ...runnerRatio, ...(i && { left: '120%', right: '-120%' }) }}
          >
            <div className="ninja-face absolute inset-0">
              <Runner look={look} />
            </div>
          </div>
        ))}
      </div>
      {PUFFS.map(({ at, left }) => (
        <svg
          key={at}
          viewBox="-54 -42 108 86"
          className="ninja-puff overflow-visible"
          style={{ left: `calc(${left}cqw - var(--ninja-w) * 0.1)`, ...cue(at) }}
        >
          <Smoke />
        </svg>
      ))}
    </div>
  );
}

const GROUND =
  'M0 206Q150 196 330 203T700 200 1010 205 1290 200 1600 204 1900 199 2180 205 2400 200V240H0z';

function Ground({ tone }: { tone: SceneTone }) {
  const c = SCENE_COLORS[tone];
  return (
    <svg viewBox="0 0 2400 240" className={LAYER}>
      <Slope id={`ninja-ground-${tone}`} colors={c.ground} d={GROUND} />
      <g fill={c.path}>
        <path d="M880 240Q900 214 926 206H962Q962 224 990 240z" opacity="0.85" />
        <path d="M300 240Q316 216 328 206H384Q398 224 420 240z" opacity="0.85" />
      </g>
    </svg>
  );
}

const pond = (x: number, w: number) =>
  `M${x - w} 224Q${x - w} 211 ${x - w * 0.3} 211H${x + w * 0.4}Q${x + w} 211 ${x + w} 223 ${x + w} 236 ${x} 236T${x - w} 224z`;

const tuft = (x: number, y: number) =>
  `M${x - 12} ${y}q1-10-5-14 9 2 10 11 0-13 5-19 3 8 3 18 3-9 11-11-6 5-6 15z`;

/** Hồ sen; bờ sẫm bao quanh, ánh nước ở giữa. */
function Pond({ x, w }: { x: number; w: number }) {
  return (
    <>
      <path d={pond(x, w + 7)} fill="#2f6f5c" opacity="0.7" />
      <path d={pond(x, w)} fill="url(#ninja-water)" />
      <path
        d={`M${x - w * 0.5} 217h${w * 0.4}M${x + w * 0.2} 216h${w * 0.3}M${x - w * 0.15} 231h${w * 0.36}`}
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.6"
      />
    </>
  );
}

const STAR_BOX: Box = [0, -10, 96, 20];

/** Phi tiêu bay từ tay bé áo xanh tới hồng tâm: đi đúng một bề ngang của khung. */
function FlyingStar({ x, y }: { x: number; y: number }) {
  return (
    <Place scene={SCENE} box={STAR_BOX} x={x} y={y}>
      <div className="ninja-star absolute inset-0">
        <Piece box={STAR_BOX} pivot={[0, 0]} className="ninja-spin">
          <Shuriken s={0.4} />
        </Piece>
      </div>
    </Place>
  );
}

/** Sân tập ở giữa, nằm trong phần điện thoại nhìn thấy, và hai bên sân. */
function Village() {
  return (
    <>
      <PlacedBamboo scene={SCENE} x={862} y={208} s={0.86} delay={-4} />
      <PlacedMaple scene={SCENE} x={1572} y={210} s={0.88} delay={-2} />
      <svg viewBox="0 0 2400 240" className={LAYER}>
        <Torii x={944} y={214} s={0.9} />
        <Rock x={1106} y={222} s={0.94} />
        <Pond x={1478} w={72} />
        <LilyPad x={1444} y={222} s={0.92} />
        <LilyPad x={1514} y={222} s={0.92} />
        <LilyPad x={1482} y={231} s={0.56} flower />
        <path d={`${tuft(1034, 220)}${tuft(1176, 214)}${tuft(1392, 216)}`} fill="#5fbf62" />
      </svg>
      <PlacedCat scene={SCENE} x={944} y={109} s={0.6} />
      <PlacedStoneLantern scene={SCENE} x={1030} y={217} s={0.94} />
      <PlacedSensei scene={SCENE} x={1104} y={188} s={0.76} delay={-1} />
      <Place scene={SCENE} box={[-40, -80, 80, 84]} x={1342} y={220} s={0.96} className="ninja-hit">
        <Piece box={[-40, -80, 80, 84]}>
          <Target />
        </Piece>
      </Place>
      <FlyingStar x={1246} y={176} />
      <PlacedKid look="blue" pose="throw" scene={SCENE} x={1212} y={220} s={0.84} />
      <PlacedFrog scene={SCENE} x={1443} y={224} s={0.72} />

      {[
        [34, 1, -1],
        [84, 0.84, -5],
        [240, 0.9, -3],
        [464, 0.94, -7],
        [2110, 0.96, -2],
        [2310, 1, -6],
        [2362, 0.84, -4],
      ].map(([x = 0, s = 1, delay = 0], i) => (
        <PlacedBamboo
          key={x}
          scene={SCENE}
          x={x}
          y={206}
          s={s}
          delay={delay}
          flip={i % 2 === 1}
          className={WIDE_ONLY}
        />
      ))}
      <PlacedMaple scene={SCENE} x={756} y={208} s={0.96} delay={-5} className={WIDE_ONLY} />
      <PlacedMaple scene={SCENE} x={2238} y={208} s={0.98} delay={-3} className={WIDE_ONLY} />
      <svg viewBox="0 0 2400 240" className={`${LAYER} ${WIDE_ONLY}`}>
        <Dojo x={356} y={212} s={0.96} />
        <Dummy x={644} y={218} s={0.84} />
        <Poles x={1720} y={220} s={0.92} />
        <Pond x={1960} w={104} />
        <LilyPad x={1900} y={229} s={0.7} />
        <LilyPad x={2030} y={227} s={0.8} flower />
        <Bridge x={1960} y={216} s={1.08} />
        <path
          d={`${tuft(60, 216)}${tuft(556, 214)}${tuft(790, 214)}${tuft(1790, 216)}${tuft(2160, 214)}${tuft(2330, 216)}`}
          fill="#5fbf62"
        />
      </svg>
      <PlacedPanda scene={SCENE} x={164} y={222} s={0.86} className={WIDE_ONLY} />
      <PlacedKid
        look="pink"
        pose="wave"
        scene={SCENE}
        x={504}
        y={220}
        s={0.84}
        delay={-2.4}
        className={WIDE_ONLY}
      />
      <PlacedStoneLantern scene={SCENE} x={572} y={214} s={0.84} className={WIDE_ONLY} />
      <PlacedKid
        look="green"
        pose="crane"
        scene={SCENE}
        x={1725}
        y={179.5}
        s={0.8}
        delay={-1.7}
        className={WIDE_ONLY}
      />
      <PlacedStoneLantern scene={SCENE} x={1832} y={216} s={0.9} delay={-3} className={WIDE_ONLY} />
      <PlacedKid
        look="red"
        pose="wave"
        scene={SCENE}
        x={1960}
        y={184}
        s={0.8}
        delay={-3.1}
        className={WIDE_ONLY}
      />
      <PlacedCat scene={SCENE} x={2150} y={222} s={0.7} delay={-2} className={WIDE_ONLY} />
    </>
  );
}

/**
 * Làng ninja ở mép dưới, xếp từ xa tới gần: chân trời, tường thành, ninja chạy trên nóc tường, mặt đất,
 * sân tập. Phần sáng nằm gọn trong chiều cao của ThemeSceneSpace.
 */
function Scenery({ soft }: { soft: boolean }) {
  const tone = soft ? 'day' : 'night';
  return (
    <>
      <div className="ninja-scene">
        <Horizon tone={tone} />
      </div>
      <Wall tone={tone} />
      <RooftopRun />
      <div className="ninja-scene">
        <Ground tone={tone} />
        <Village />
      </div>
    </>
  );
}

/** Làng ninja tối đứng yên, dùng lúc đang thi. */
function DimScenery() {
  return (
    <>
      <div className="ninja-scene">
        <Horizon tone="dim" />
      </div>
      <Wall tone="dim" />
      <div className="ninja-scene">
        <svg viewBox="0 0 2400 240" className={LAYER}>
          {[34, 84, 240, 520, 862, 1580, 2110, 2310, 2362].map((x, i) => (
            <BambooShadow key={x} x={x} y={208} s={i % 2 ? 0.86 : 1} fill="#1f1340" />
          ))}
        </svg>
        <Ground tone="dim" />
      </div>
    </>
  );
}

const STARS = [
  dots('#f3e8ff', [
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
  { left: 5, top: 50, size: 190, wide: true },
  { left: 57, top: 45, size: 150, wide: true },
  { left: 80, top: 57, size: 210, wide: true },
  { left: 28, top: 60, size: 130, wide: false },
] as const;

function Clouds({ soft }: { soft: boolean }) {
  return CLOUDS.map(({ left, top, size, wide }, i) => (
    <div
      key={left}
      className={`ninja-cloud absolute ${wide ? WIDE_ONLY : ''} ${soft ? 'opacity-90' : 'opacity-30'}`}
      style={{ left: `${left}%`, top: `${top}%`, width: size, animationDelay: `${i * -11}s` }}
    >
      {soft ? <Cloud fill="#ffffff" shade="#d9cdf5" /> : <Cloud fill="#8a68c4" shade="#c99be0" />}
    </div>
  ));
}

/** Đêm trăng tím. `still`: đứng yên, dùng lúc đang thi. */
function NightSky({ still }: { still: boolean }) {
  return (
    <>
      <div className={`absolute inset-0 ${still ? 'ninja-dusk-still' : 'ninja-dusk'}`} />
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

/** Ninja cưỡi diều bay qua bay lại, giữa đường thả một cuộn mật thư treo dưới ô giấy. */
function KiteFlight() {
  return (
    <div className="absolute inset-x-0 bottom-[198px] h-0 sm:bottom-[450px]">
      <div className="ninja-parachute absolute top-[70px] left-[50cqw] w-8 sm:top-[170px] sm:w-13">
        <svg
          viewBox="-44 -4 88 106"
          className="theme-rock ninja-parachute-swing w-full overflow-visible"
        >
          <UmbrellaScroll />
        </svg>
      </div>
      <div className="ninja-kite">
        <div
          className="theme-rock ninja-hover relative"
          style={{ aspectRatio: `${KITE_BOX[2]} / ${KITE_BOX[3]}` }}
        >
          <KiteNinja />
        </div>
      </div>
    </div>
  );
}

const CRANES = [
  { left: 0, top: 30, width: 44, color: ['#ffa9cf', '#d95a9a'] },
  { left: 46, top: 0, width: 40, color: ['#ffe08a', '#e59d22'] },
  { left: 74, top: 48, width: 34, color: ['#a9d4ff', '#5a86d9'] },
] as const;

/** Đàn hạc giấy bay ngang trời, chỉ khi trời trống để không nằm sau chữ. */
function PaperCranes() {
  return (
    <div className="absolute inset-x-0 bottom-[190px] h-0 sm:bottom-[300px]">
      <div className="ninja-cranes">
        {CRANES.map(({ left, top, width, color }, i) => (
          <div key={left} className="absolute aspect-[60/46]" style={{ left, top, width }}>
            <PaperCrane delay={i * -0.47} color={color} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Backdrop({ variant, openSky = variant === 'canvas' }: BackdropProps) {
  const light = variant === 'canvas' || variant === 'page';
  const leaf = light ? LIGHT_LEAVES : NIGHT_LEAVES;
  const scene = variant === 'full' || variant === 'canvas';
  return (
    <div className="ninja-sky absolute inset-0">
      <ArtDefs />
      {!light && <NightSky still={variant === 'quiet'} />}
      {variant === 'canvas' && <div className="ninja-day absolute inset-0" />}
      {variant === 'quiet' && <DimScenery />}
      {variant === 'canvas' && <Clouds soft />}
      {scene && openSky && <PaperCranes />}
      {scene && openSky && <KiteFlight />}
      {scene && <Scenery soft={light} />}
      <div
        className="absolute inset-0 animate-theme-sway motion-reduce:animate-none"
        style={{ opacity: LEAF_OPACITY[variant] }}
      >
        <FallingLayer image={leaf.far} tile={260} seconds={24} opacity={0.75} />
        <FallingLayer image={leaf.near} tile={420} seconds={26} opacity={0.9} />
      </div>
    </div>
  );
}

const ROPE_WIDTH = 160;
/** Thu nhỏ khi vẽ để dây không chạm vào tiêu đề trang. */
const ROPE_SIZE = '120px 24px';

/** Dây thừng treo phi tiêu, giấy gấp và đèn lồng: dây là nền cố định, hai lớp ánh đèn nháy lệch nhau. */
function charmRope(part: 'rope' | 'even' | 'odd') {
  const lamps = [0, 80, 160]
    .map((x, i) => {
      if (part !== 'rope') {
        if ((i % 2 === 0) !== (part === 'even')) return '';
        return `<circle cx="${x}" cy="17" r="13" fill="#ffb03a" opacity=".32"/><ellipse cx="${x}" cy="17" rx="4" ry="5" fill="#ffe9a8"/>`;
      }
      return `<path d="M${x} 3v7" stroke="#e8c98a" stroke-width="1.6"/><ellipse cx="${x}" cy="17" rx="7.5" ry="8" fill="#f5484a"/><path d="M${x - 7} 14.5q7 2 14 0M${x - 7} 20q7 2 14 0" stroke="#a81f38" stroke-width="1.2" fill="none"/><path d="M${x - 4} 8h8v2.4h-8zM${x - 4} 24h8v2.4h-8z" fill="#ffd45c"/><path d="M${x} 26.5v5" stroke="#ffd45c" stroke-width="2"/>`;
    })
    .join('');
  const star = (x: number, y: number, fill: string) =>
    `<path d="M${x} ${y - 9}l2.6 6.4L${x + 9} ${y}l-6.4 2.6L${x} ${y + 9}l-2.6-6.4L${x - 9} ${y}l6.4-2.6z" fill="${fill}" stroke="#4a3f86" stroke-width=".8"/><circle cx="${x}" cy="${y}" r="1.6" fill="#4a3f86"/>`;
  const paper = (x: number, y: number) =>
    `<path d="M${x - 2} ${y}h5l2.5 5.5h-4l2.5 5.5h-4l1.6 5-7.2-7.2h4l-2.4-5.3z" fill="#fff"/>`;
  const charms =
    part === 'rope'
      ? `${paper(20, 8)}${star(40, 17, '#dfe5f2')}${paper(60, 8)}${paper(100, 8)}${star(120, 17, '#dfe5f2')}${paper(140, 8)}<path d="M0 3Q40 13 80 3 120 13 160 3" fill="none" stroke="#c99a55" stroke-width="3"/><path d="M0 3Q40 13 80 3 120 13 160 3" fill="none" stroke="#f3dcae" stroke-width="1.4" stroke-dasharray="3 3"/>`
      : '';
  return svgImage(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${ROPE_WIDTH}" height="32">${charms}${lamps}</svg>`,
  );
}

const ROPES = { rope: charmRope('rope'), even: charmRope('even'), odd: charmRope('odd') };

/** Mái ngói thấp ở chân header, ninja nhỏ chạy phía trên. */
const HEADER_EAVES = svgImage(
  '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="11"><path d="M0 2H16V11H0z" fill="#4a3f8f"/><path d="M0 2H16" stroke="#8f86d6" stroke-width="2"/><path d="M8 3V9" stroke="#2e2566" stroke-width="1.6"/><circle cx="0" cy="8.5" r="3" fill="#6f66b8"/><circle cx="16" cy="8.5" r="3" fill="#6f66b8"/></svg>',
);

/** Dây treo dưới header; ninja nhỏ thỉnh thoảng chạy ngang trên mái ngói phía sau chữ. */
export function HeaderTrim() {
  const layer = 'absolute inset-0 bg-repeat-x';
  return (
    <>
      <ArtDefs />
      <div className="ninja-strip absolute inset-y-0 right-72 left-44 -z-10 overflow-hidden mask-x-from-95% max-sm:hidden">
        <div className="ninja-eaves" style={{ backgroundImage: HEADER_EAVES }} />
        <div className="ninja-mini" style={runnerRatio}>
          <Runner look="blue" />
        </div>
      </div>
      <div className="absolute inset-x-0 top-full h-[24px]">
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

const BAND_BOX: Box = [-24, -16, 60, 30];

/** Băng trán ninja buộc quanh chữ "O" của tên ứng dụng, hai đuôi băng phất phơ. */
export function LogoMark() {
  return (
    <span className="absolute -top-[0.08em] -left-[0.32em] block aspect-[60/30] w-[1.7em]">
      <Piece box={BAND_BOX} pivot={[14, 0]} className="theme-rock ninja-tails">
        <path d="M12-4 34-13Q31-6 28-4 36 0 36 7 24 6 12 3z" fill="#cf2f3d" />
      </Piece>
      <Piece box={BAND_BOX}>
        <path d="M-17-3Q0-11 17-3L16.5 5Q0-3-16.5 5z" fill="#ff5a4f" />
        <circle cy="-3" r="6.4" fill="url(#ninja-gold)" stroke="#b8730f" strokeWidth="1" />
        <Shuriken y={-3} s={0.2} plain="#8a4f12" />
      </Piece>
    </span>
  );
}

const MENU_BOX: Box = [0, 0, 208, 168];

/** Góc dưới của menu quản lý: sư phụ ngồi thiền cạnh cổng đỏ dưới trăng, mèo ninja canh gác. */
export function MenuArt() {
  return (
    <div className="relative aspect-[208/168]">
      <Piece box={MENU_BOX}>
        <circle cx="134" cy="66" r="66" fill="url(#ninja-halo)" opacity="0.5" />
        <circle cx="134" cy="66" r="31" fill="#ffe3a0" />
        <path d="M0 118Q40 92 82 112T160 106 208 100V168H0z" fill="#5a3f92" />
        <Torii x={146} y={146} s={0.78} />
      </Piece>
      <PlacedBamboo scene={MENU_BOX} x={18} y={146} s={0.66} />
      <PlacedBamboo scene={MENU_BOX} x={196} y={146} s={0.56} flip delay={-3} />
      <Piece box={MENU_BOX}>
        <path d="M0 142Q60 132 118 140T208 142V168H0z" fill="url(#ninja-menu-ground)" />
        <linearGradient id="ninja-menu-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3f8a6c" />
          <stop offset="1" stopColor="#1c4c4c" />
        </linearGradient>
        <PaperLantern x={146} y={98} s={0.6} />
        <Rock x={66} y={158} s={0.74} />
      </Piece>
      <PlacedSensei scene={MENU_BOX} x={66} y={130} s={0.62} />
      <PlacedCat scene={MENU_BOX} x={146} y={160} s={0.6} delay={-1.4} />
    </div>
  );
}
