import type { CSSProperties } from 'react';
import { FallingLayer } from './FallingLayer';
import { type Box, Piece, Place, Slope } from './rig';
import { PlacedBoy, PlacedDrummer, PlacedEarthGod, PlacedGirl, Swallow } from './tet-actors';
import {
  Areca,
  ArtDefs,
  Bamboo,
  BanhChung,
  Cloud,
  Firework,
  House,
  Kumquat,
  LiXi,
  Melon,
  PlacedApricotTree,
  PlacedBamboo,
  PlacedCookingPot,
  PlacedNeuPole,
  PlacedPeachTree,
  SkyLantern,
} from './tet-art';
import { Dragon, Lion, MiniDragon } from './tet-figures';
import { dots, svgImage } from './theme-images';
import type { BackdropProps, BackdropVariant } from './theme-types';

/**
 * Trang trí theme Tết Nguyên đán: cánh đào cánh mai rơi, làng quê đêm giao thừa, múa lân phát lì xì,
 * rồng bay, pháo hoa, đèn trời. Cảnh vật nằm trong tet-art.tsx, người và chim trong tet-actors.tsx, lân
 * và rồng trong tet-figures.tsx, chuyển động trong tet.css.
 */

const PETAL = 'M0-6C5-5 6 2 0 7-6 2-5-5 0-6z';

/** Một ô cánh hoa: `[x, y, cỡ, góc xoay, 0 đào | 1 mai]`. */
function petals(
  size: number,
  colors: readonly [string, string],
  points: readonly (readonly [number, number, number, number, 0 | 1])[],
) {
  return svgImage(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">${points
      .map(
        ([x, y, s, a, c]) =>
          `<path transform="translate(${x} ${y}) rotate(${a}) scale(${s})" d="${PETAL}" fill="${colors[c]}"/>`,
      )
      .join('')}</svg>`,
  );
}

/** Một ô bông hoa nguyên cánh. */
function blossoms(colors: readonly [string, string]) {
  const flower = (x: number, y: number, s: number, c: 0 | 1) =>
    `<g transform="translate(${x} ${y}) scale(${s}) rotate(${x})">${[0, 72, 144, 216, 288]
      .map(
        (a) =>
          `<path transform="rotate(${a})" d="M0-1C-5-3-5.4-9.4-1.4-10.2L0-9l1.4-1.2C5.4-9.4 5-3 0-1z" fill="${colors[c]}"/>`,
      )
      .join('')}<circle r="2.4" fill="${c ? '#e2701a' : '#d92e63'}"/></g>`;
  return svgImage(
    `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="420">${flower(70, 90, 0.9, 0)}${flower(300, 50, 0.8, 1)}${flower(210, 250, 0.75, 0)}${flower(370, 330, 0.95, 1)}${flower(60, 360, 0.7, 1)}</svg>`,
  );
}

const falling = (colors: readonly [string, string]) => ({
  far: petals(200, colors, [
    [24, 30, 0.5, 20, 0],
    [120, 16, 0.45, 140, 1],
    [168, 92, 0.5, 70, 0],
    [70, 118, 0.45, 200, 1],
    [140, 172, 0.5, 310, 0],
  ]),
  near: petals(300, colors, [
    [48, 60, 0.85, 35, 0],
    [220, 30, 0.75, 250, 1],
    [262, 170, 0.9, 120, 0],
    [120, 210, 0.75, 300, 1],
    [30, 270, 0.8, 170, 0],
  ]),
  blossoms: blossoms(colors),
});

const NIGHT_PETALS = falling(['#ff9dba', '#ffd23a']);
const LIGHT_PETALS = falling(['#f79ab4', '#f4bf35']);

const PETAL_OPACITY: Record<BackdropVariant, number> = {
  full: 0.6,
  quiet: 0.32,
  canvas: 0.7,
  page: 0.4,
};

const SCENE: Box = [0, 0, 2400, 240];
const SMOKE_BOX: Box = [-8, -8, 16, 16];
/** Hình ở hai bên cảnh: điện thoại không thấy nên bỏ hẳn cho nhẹ. */
const WIDE_ONLY = 'max-lg:hidden';

/** Ba dáng núi đá vôi trong khung rộng 200: khối đá, vách sáng và cây bụi trên vách. */
const KARSTS = [
  {
    rock: 'M-100 150C-92 122-80 120-75 94-71 70-61 68-55 46-49 16-36-2-17 0-2-8 14 2 20 20 25 36 37 32 43 52 50 74 67 72 75 98 82 122 92 126 100 150z',
    cliff:
      'M-46 44Q-38 14-22 12-30 34-27 58T-40 104Q-54 78-46 44zM10 16Q22 34 20 56T34 96Q14 84 12 58T10 16zM52 82Q64 84 66 104L70 122Q56 112 52 82z',
    green:
      'M-34 6Q-26-8-12-4 4-10 14 8 2 4-6 10-18 4-34 6zM-60 60q10-6 18 2-12 0-18 10zM24 34q14-4 22 16-10-8-22-6zM50 70q18-2 24 22-10-12-24-12z',
  },
  {
    rock: 'M-100 150C-90 128-78 124-71 98-66 76-52 60-43 64-36 34-25 6-7 0 10-7 19 12 23 34 28 52 34 42 45 46 60 54 62 82 71 100 80 122 90 130 100 150z',
    cliff:
      'M-28 48Q-22 16-8 10-14 40-10 66T-24 110Q-38 82-28 48zM8 20Q18 44 16 66T28 104Q10 92 8 62zM40 58q10 14 12 34t8 26q-20-18-20-60z',
    green:
      'M-20 14Q-10-8 4-3 16-2 20 20 8 8-2 14-12 8-20 14zM-66 84q10-22 24-18-12 6-12 18zM28 48q10-8 22 0 6 6 8 16-14-14-30-16z',
  },
  {
    rock: 'M-100 150C-94 132-84 128-79 108-74 84-60 86-53 66-46 48-42 30-26 26-18 4-2-6 14 2 30 8 30 32 36 46 42 66 56 60 64 82 72 106 86 112 100 150z',
    cliff:
      'M-38 60Q-32 38-22 36-26 62-22 82T-36 120Q-48 92-38 60zM4 18Q-2 48 4 74T-2 118Q18 90 14 60T4 18zM40 74q12 8 14 28l4 22q-20-14-18-50z',
    green:
      'M-34 34Q-22 14-14 12-4-6 14 1 24 4 28 18 14 8 2 12-8 14-14 28-24 26-34 34zM-64 84q10-10 18-8-12 6-14 16zM38 58q18 2 26 24-12-12-26-14z',
  },
] as const;

/** Núi đá vôi [x, y đỉnh, nửa bề rộng]; dãy sau vẽ trước. */
const PEAKS = [
  [90, 70, 120],
  [260, 44, 110],
  [430, 82, 130],
  [690, 58, 120],
  [850, 34, 105],
  [1010, 76, 130],
  [1270, 62, 125],
  [1560, 40, 115],
  [1720, 74, 130],
  [1980, 50, 120],
  [2140, 30, 105],
  [2330, 72, 130],
] as const;

const FAR_TREES = Array.from({ length: 46 }, (_, i) => ({
  x: i * 53 + ((i * 17) % 23),
  y: 160 - Math.round(Math.sin(i / 3) * 6),
  r: 9 + ((i * 7) % 5) * 1.6,
}));

type SceneTone = 'night' | 'day' | 'dim';

/** [trên, dưới] của từng lớp, từ xa tới gần. `dim` là phong nền tối phía sau màn thi. */
const SCENE_COLORS: Record<
  SceneTone,
  {
    rock: [string, string];
    light: string;
    forest: string;
    hill: [string, string];
    ground: [string, string];
  }
> = {
  night: {
    rock: ['#7f3350', '#b5574f'],
    light: '#a34a62',
    forest: '#4a2a3a',
    hill: ['#5d7a45', '#35563c'],
    ground: ['#8fb95a', '#4c8142'],
  },
  day: {
    rock: ['#e6c6c4', '#f7e3d3'],
    light: '#f1d8d2',
    forest: '#c3d6a8',
    hill: ['#dfebc4', '#c5dca3'],
    ground: ['#cfe5a4', '#a9cf80'],
  },
  dim: {
    rock: ['#55172a', '#4a1324'],
    light: '#5f1c31',
    forest: '#451021',
    hill: ['#5e1b2f', '#481224'],
    ground: ['#6b2137', '#4c1427'],
  },
};

/** Núi đá vôi, lùm cây xa và đồi: phần đứng yên phía sau các nhân vật. */
function Landscape({ tone }: { tone: SceneTone }) {
  const c = SCENE_COLORS[tone];
  return (
    <svg viewBox="0 0 2400 240" className="absolute inset-0 size-full overflow-visible">
      <linearGradient id={`theme-rock-${tone}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={c.rock[0]} />
        <stop offset="1" stopColor={c.rock[1]} />
      </linearGradient>
      {tone === 'day' && (
        <g transform="translate(1440 70)">
          <circle r="100" fill="url(#tet-halo)" opacity="0.6" />
          <circle r="32" fill="#ffcf5e" />
          <circle r="25" fill="#ffe08a" />
        </g>
      )}
      {PEAKS.map(([x, y, w], i) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${i % 2 ? -w / 100 : w / 100} 1)`}>
          <path d={KARSTS[i % 3]?.rock} fill={`url(#theme-rock-${tone})`} />
          <path d={KARSTS[i % 3]?.cliff} fill={c.light} opacity="0.75" />
          <path d={KARSTS[i % 3]?.green} fill={c.forest} opacity="0.55" />
        </g>
      ))}
      {FAR_TREES.map(({ x, y, r }, i) =>
        i % 5 === 2 ? (
          <Areca key={x} x={x} y={y + 8} s={0.42} tone={c.forest} leaf={c.forest} />
        ) : (
          <ellipse key={x} cx={x} cy={y} rx={r * 1.8} ry={r} fill={c.forest} />
        ),
      )}
      <Slope
        id={`tet-hill-${tone}`}
        colors={c.hill}
        d="M0 158q230-26 520-4t520-8 460 2 480-8 420 10v90H0z"
      />
      {tone === 'dim' ? (
        <>
          {[80, 330, 940, 1500, 2010, 2290].map((x, i) => (
            <Bamboo
              key={x}
              x={x}
              y={204}
              s={0.8 + (i % 3) * 0.12}
              tone={c.forest}
              leaf={c.forest}
            />
          ))}
          {[180, 1130, 1800].map((x) => (
            <Areca key={x} x={x} y={204} s={0.95} tone={c.forest} leaf={c.forest} />
          ))}
          <Slope
            id="tet-ground-dim"
            colors={c.ground}
            d="M0 206q300-26 620-8t580-6 620 4 580-2v46H0z"
          />
        </>
      ) : (
        <>
          <path
            d="M0 176q300-22 560-4t560-8 480 2 480-6 320 6M0 190q260-20 560-4t580-8 500 2 460-4 300 6"
            fill="none"
            stroke={c.hill[1]}
            strokeWidth="3"
            opacity="0.7"
          />
          <Areca x={822} y={190} s={1.05} />
          <Areca x={846} y={194} s={0.82} />
          <Areca x={1562} y={192} s={1.08} />
          <Areca x={2046} y={190} s={0.9} />
          <House x={736} y={184} s={0.78} />
          <House x={1444} y={190} s={0.96} />
          <House x={1950} y={184} s={0.76} />
        </>
      )}
    </svg>
  );
}

const BAMBOOS = [
  [48, 1.05],
  [250, 0.86],
  [905, 0.92],
  [1640, 1],
  [2180, 0.92],
  [2350, 1.05],
] as const;

/**
 * Làng quê ngày Tết ở mép dưới; cây đào, các bé và nồi bánh chưng ở giữa để điện thoại cũng thấy.
 * Phần sáng nằm gọn trong chiều cao của ThemeSceneSpace.
 */
function Village({ soft }: { soft: boolean }) {
  const tone = soft ? 'day' : 'night';
  const layer = 'absolute inset-0 size-full overflow-visible';
  return (
    <div className="tet-scene">
      <Landscape tone={tone} />
      {BAMBOOS.map(([x, s], i) => (
        <PlacedBamboo
          key={x}
          scene={SCENE}
          x={x}
          y={204}
          s={s}
          delay={i * -1.9}
          className={x === 905 ? '' : WIDE_ONLY}
        />
      ))}
      <svg viewBox="0 0 2400 240" className={layer}>
        <Slope
          id={`tet-ground-${tone}`}
          colors={SCENE_COLORS[tone].ground}
          d="M0 204q300-24 620-6t580-6 620 4 580-2v46H0z"
        />
        <Kumquat x={1322} y={214} s={0.76} />
        <Kumquat x={1560} y={216} s={0.8} />
        <Kumquat x={640} y={213} s={0.72} />
        <Kumquat x={1846} y={213} s={0.72} />
      </svg>
      <PlacedNeuPole scene={SCENE} x={560} y={212} s={0.92} delay={-2} className={WIDE_ONLY} />
      <PlacedNeuPole scene={SCENE} x={1760} y={212} s={0.92} className={WIDE_ONLY} />
      <PlacedApricotTree scene={SCENE} x={400} y={214} s={1.04} delay={-1} className={WIDE_ONLY} />
      <PlacedApricotTree scene={SCENE} x={2090} y={214} s={1} delay={-4} className={WIDE_ONLY} />
      <PlacedPeachTree scene={SCENE} x={1210} y={213} s={1.04} />
      <PlacedPeachTree scene={SCENE} x={150} y={214} s={0.96} delay={-3} className={WIDE_ONLY} />
      <PlacedPeachTree scene={SCENE} x={2264} y={214} s={0.94} delay={-5} className={WIDE_ONLY} />
      <PlacedCookingPot scene={SCENE} x={968} y={216} s={0.84} />
      {[0, -1.7, -3.4].map((delay) => (
        <Place
          key={delay}
          scene={SCENE}
          box={SMOKE_BOX}
          x={968}
          y={150}
          className="tet-steam"
          delay={delay}
        >
          <Piece box={SMOKE_BOX}>
            <circle r="7" fill={soft ? '#dccfc6' : '#f6e4d6'} />
          </Piece>
        </Place>
      ))}
      <svg viewBox="0 0 2400 240" className={layer}>
        <BanhChung x={1250} y={221} />
        <BanhChung x={1254} y={198} s={0.8} />
        <Melon x={1178} y={222} s={0.95} />
        <LiXi x={1282} y={224} s={0.62} turn={14} />
        <BanhChung x={452} y={221} s={0.95} />
        <Melon x={352} y={222} />
        <BanhChung x={2140} y={222} />
        <Melon x={2040} y={223} s={0.9} />
        <Melon x={1016} y={223} s={0.8} />
      </svg>
      <PlacedGirl scene={SCENE} x={1078} y={222} s={0.86} delay={-0.6} />
      <PlacedBoy scene={SCENE} x={1132} y={224} s={0.84} delay={-1.9} />
      <PlacedEarthGod scene={SCENE} x={500} y={224} s={0.84} delay={-1} className={WIDE_ONLY} />
      <PlacedDrummer scene={SCENE} x={1688} y={222} s={0.86} className={WIDE_ONLY} />
      <PlacedGirl scene={SCENE} x={1998} y={223} s={0.8} delay={-2.4} className={WIDE_ONLY} />
      <PlacedBoy scene={SCENE} x={252} y={223} s={0.82} delay={-3.1} className={WIDE_ONLY} />
    </div>
  );
}

const STARS = [
  dots('#ffe9c4', [
    [30, 40, 1],
    [170, 90, 0.8],
    [250, 30, 1.2],
    [90, 170, 0.8],
    [300, 200, 1],
  ]),
  dots('#ffd98a', [
    [70, 100, 1.1],
    [220, 150, 1.2],
    [130, 20, 0.9],
    [320, 90, 0.8],
  ]),
];

/** Mây cuộn trôi rất chậm, ở nửa dưới bầu trời để không nằm sau tiêu đề và đoạn chữ đầu trang. */
const CLOUDS = [
  { left: 4, top: 52, size: 190, wide: true },
  { left: 60, top: 46, size: 150, wide: true },
  { left: 82, top: 58, size: 220, wide: true },
  { left: 28, top: 62, size: 130, wide: false },
] as const;

function Clouds({ soft, still = false }: { soft: boolean; still?: boolean }) {
  return CLOUDS.map(({ left, top, size, wide }, i) => (
    <div
      key={left}
      className={`absolute ${still ? '' : 'tet-cloud'} ${wide ? WIDE_ONLY : ''} ${soft ? 'opacity-80' : 'opacity-20'}`}
      style={{ left: `${left}%`, top: `${top}%`, width: size, animationDelay: `${i * -11}s` }}
    >
      {soft ? <Cloud fill="#ffffff" line="#fbdcc4" /> : <Cloud fill="#c04a5e" line="#ffcf7a" />}
    </div>
  ));
}

/**
 * Pháo hoa: `left`/`top` theo % của nền, `delay` giãn đều để lúc nào cũng có một chùm đang nở. Nở sát
 * hai mép hoặc ở nửa dưới bầu trời, vì chữ của trang luôn bắt đầu từ góc trên bên trái.
 */
const FIREWORKS = [
  { left: 26, top: 58, size: 1, delay: 0, colors: ['#ffd45c', '#ff7a8f'], wide: false },
  { left: 90, top: 20, size: 0.85, delay: -9.6, colors: ['#ff8fae', '#ffe27a'], wide: false },
  { left: 60, top: 54, size: 0.8, delay: -7.2, colors: ['#8ee6c0', '#ffd45c'], wide: false },
  { left: 90, top: 50, size: 1, delay: -4.8, colors: ['#ffb04d', '#fff0c9'], wide: true },
  { left: 7, top: 60, size: 0.75, delay: -2.4, colors: ['#c9a2ff', '#ffe27a'], wide: true },
] as const;

const SKY_LANTERNS = [
  { left: 13, bottom: 34, size: 26, delay: 0, wide: false },
  { left: 36, bottom: 40, size: 18, delay: -14, wide: true },
  { left: 63, bottom: 36, size: 22, delay: -27, wide: false },
  { left: 83, bottom: 32, size: 28, delay: -8, wide: true },
  { left: 94, bottom: 42, size: 18, delay: -20, wide: true },
] as const;

/** Đêm giao thừa. `still`: đứng yên và không có pháo hoa, dùng lúc đang thi. */
function NightSky({ still }: { still: boolean }) {
  return (
    <>
      <div className={`absolute inset-0 ${still ? 'tet-night-still' : 'tet-night'}`} />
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
      <Clouds soft={false} still={still} />
      {!still &&
        FIREWORKS.map(({ left, top, size, delay, colors, wide }) => (
          <div
            key={delay}
            className={`tet-firework ${wide ? WIDE_ONLY : ''}`}
            style={{ left: `${left}%`, top: `${top}%`, '--tet-size': size } as CSSProperties}
          >
            <Firework colors={colors} delay={delay} />
          </div>
        ))}
      {!still &&
        SKY_LANTERNS.map(({ left, bottom, size, delay, wide }) => (
          <div
            key={left}
            className={`tet-sky-lantern absolute ${wide ? WIDE_ONLY : ''}`}
            style={{
              left: `${left}%`,
              bottom: `${bottom}%`,
              width: size,
              animationDelay: `${delay}s`,
            }}
          >
            <SkyLantern />
          </div>
        ))}
    </>
  );
}

/** Lì xì con lân để lại; `at` là mốc (% chu kỳ) lân vừa dừng ở chỗ đó. */
const RUNNER_GIFTS = [
  { at: 11, left: 'calc(24cqw + var(--tet-lion) * 0.98)', from: -16, turn: -8 },
  { at: 26, left: 'calc(56cqw + var(--tet-lion) * 0.98)', from: -16, turn: 6 },
  { at: 61, left: 'calc(70cqw - var(--tet-lion) * 0.12)', from: 16, turn: 9 },
  { at: 77, left: 'calc(32cqw - var(--tet-lion) * 0.12)', from: 16, turn: -5 },
];

/** Lân múa qua lại ở mép dưới, dừng bốn chỗ ngẩng đầu nhả lì xì. */
function LionDance() {
  return (
    <>
      {RUNNER_GIFTS.map(({ at, left, from, turn }) => (
        <svg
          key={at}
          viewBox="-16 -36 32 36"
          className="tet-gift overflow-visible"
          style={
            {
              left,
              animationDelay: `calc(var(--tet-run) * ${at / 100})`,
              '--tet-from': `${from}px`,
            } as CSSProperties
          }
        >
          <LiXi turn={turn} />
        </svg>
      ))}
      <div className="tet-lion">
        <div className="tet-lion-face relative aspect-[208/128]">
          <Lion />
        </div>
      </div>
    </>
  );
}

/** Rồng bay qua bay lại ngay trên làng, giữa đường thả một phong lì xì treo dưới nón lá. */
function DragonFlight() {
  return (
    <div className="absolute inset-x-0 bottom-[180px] h-0 sm:bottom-[290px]">
      <div className="tet-parachute absolute top-6 left-[50cqw] w-8 sm:w-10">
        <svg viewBox="-34 -2 68 92" className="tet-parachute-swing w-full overflow-visible">
          <path d="M-24 27 0 58M24 27 0 58M0 30v28" stroke="#f3d3a4" strokeWidth="1.4" />
          <path d="M-33 27Q-10 10 0 0q10 10 33 27-33 9-66 0z" fill="url(#tet-cream)" />
          <path
            d="M-22 19Q0 26 22 19M-12 11Q0 16 12 11M-33 27q33 9 66 0"
            fill="none"
            stroke="#c8872f"
            strokeWidth="1.3"
          />
          <LiXi y={88} s={0.95} />
        </svg>
      </div>
      <div className="tet-dragon">
        <div className="tet-dragon-face relative aspect-[372/148]">
          <Dragon />
        </div>
      </div>
    </div>
  );
}

/** Đàn én bay ngang trời xuân, chỉ có ở nền sáng của trang chủ. */
function Swallows() {
  return (
    <div className="absolute inset-x-0 bottom-[230px] h-0 sm:bottom-[330px]">
      <div className="tet-swallows">
        {[
          [0, 26, 34],
          [44, 0, 28],
          [56, 44, 24],
        ].map(([left, top, width], i) => (
          <div key={i} className="absolute aspect-[40/30]" style={{ left, top, width }}>
            <Swallow delay={i * -0.37} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Backdrop({ variant, openSky = variant === 'canvas' }: BackdropProps) {
  const light = variant === 'canvas' || variant === 'page';
  const petal = light ? LIGHT_PETALS : NIGHT_PETALS;
  const scene = variant === 'full' || variant === 'canvas';
  return (
    <div className="tet-sky absolute inset-0">
      <ArtDefs />
      {!light && <NightSky still={variant === 'quiet'} />}
      {variant === 'canvas' && <div className="tet-day absolute inset-0" />}
      {variant === 'quiet' && (
        <div className="tet-scene">
          <Landscape tone="dim" />
        </div>
      )}
      {variant === 'canvas' && <Clouds soft />}
      {variant === 'canvas' && <Swallows />}
      {scene && openSky && <DragonFlight />}
      {scene && <Village soft={light} />}
      {scene && <LionDance />}
      <div
        className="absolute inset-0 animate-theme-sway motion-reduce:animate-none"
        style={{ opacity: PETAL_OPACITY[variant] }}
      >
        <FallingLayer image={petal.far} tile={200} seconds={20} opacity={0.75} />
        <FallingLayer image={petal.near} tile={300} seconds={19} opacity={0.9} />
        {variant !== 'quiet' && (
          <FallingLayer image={petal.blossoms} tile={420} seconds={30} opacity={0.6} />
        )}
      </div>
    </div>
  );
}

const STRING_WIDTH = 160;
/** Thu nhỏ khi vẽ để đèn lồng không chạm vào tiêu đề trang. */
const STRING_SIZE = '120px 23px';

/** Dây đèn lồng xen hoa: đèn và dây là nền cố định, hai lớp ánh sáng nháy lệch nhau. */
function lanternString(part: 'wire' | 'even' | 'odd') {
  const lanterns = [40, 120].map((x, i) => {
    if (part !== 'wire') {
      if (i !== (part === 'even' ? 0 : 1)) return '';
      return `<circle cx="${x}" cy="17" r="13" fill="#ffb03a" opacity=".3"/><ellipse cx="${x}" cy="17" rx="4.5" ry="5" fill="#ffe08a" opacity=".85"/>`;
    }
    return `<path d="M${x} 8v3M${x} 23v5" stroke="#ffcf52" stroke-width="1.6"/><ellipse cx="${x}" cy="17" rx="8" ry="6.5" fill="#e02a35"/><path d="M${x - 3} 11q-4 6 0 12M${x + 3} 11q4 6 0 12" stroke="#ffcf52" fill="none"/><path d="M${x - 4} 9.5h8v2h-8zM${x - 4} 22.5h8v2h-8z" fill="#ffcf52"/>`;
  });
  const flower = (x: number, y: number, fill: string, heart: string) =>
    [0, 72, 144, 216, 288]
      .map(
        (a) =>
          `<circle cx="${x}" cy="${y - 3}" r="2.5" transform="rotate(${a} ${x} ${y})" fill="${fill}"/>`,
      )
      .join('') + `<circle cx="${x}" cy="${y}" r="1.6" fill="${heart}"/>`;
  const wire =
    part === 'wire'
      ? `<path d="M0 3Q40 13 80 3 120 13 160 3" fill="none" stroke="#c98a2b" stroke-width="1.5"/>${flower(80, 6, '#ff9dba', '#d92e63')}${flower(0, 6, '#ffd23a', '#e2701a')}${flower(160, 6, '#ffd23a', '#e2701a')}`
      : '';
  return svgImage(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${STRING_WIDTH}" height="31">${wire}${lanterns.join('')}</svg>`,
  );
}

const STRINGS = {
  wire: lanternString('wire'),
  even: lanternString('even'),
  odd: lanternString('odd'),
};

/** Dây đèn lồng treo dưới header; thỉnh thoảng một con rồng nhỏ bay ngang phía sau chữ. */
export function HeaderTrim() {
  const layer = 'absolute inset-0 bg-repeat-x';
  return (
    <>
      <ArtDefs />
      <div className="tet-strip absolute inset-y-0 right-72 left-44 -z-10 overflow-hidden mask-x-from-95% max-sm:hidden">
        <div className="tet-mini-dragon aspect-[232/64]">
          <MiniDragon />
        </div>
      </div>
      <div className="absolute inset-x-0 top-full h-[23px]">
        <div
          className={layer}
          style={{ backgroundImage: STRINGS.wire, backgroundSize: STRING_SIZE }}
        />
        <div
          className={`${layer} animate-theme-twinkle motion-reduce:animate-none`}
          style={{ backgroundImage: STRINGS.even, backgroundSize: STRING_SIZE }}
        />
        <div
          className={`${layer} animate-theme-twinkle [animation-delay:-2.4s] motion-reduce:animate-none`}
          style={{ backgroundImage: STRINGS.odd, backgroundSize: STRING_SIZE }}
        />
      </div>
    </>
  );
}

/** Nhành mai đào cài lên chữ "O" của tên ứng dụng. */
export function LogoMark() {
  return (
    <svg
      viewBox="0 0 44 34"
      className="absolute -top-[0.5em] -left-[0.42em] w-[1.35em] overflow-visible"
    >
      <path
        d="M4 27Q14 14 38 9M20 16Q24 8 23 3"
        fill="none"
        stroke="#9a6a48"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path d="M31 11q6-7 12-5-4 7-12 5zM8 23q-6-3-7-9 7 2 7 9z" fill="#7cc35c" />
      <use href="#tet-mai" transform="translate(14 17) scale(0.98)" />
      <use href="#tet-dao" transform="translate(28 14) rotate(20) scale(0.8)" />
      <use href="#tet-dao-light" transform="translate(23 4) rotate(50) scale(0.5)" />
    </svg>
  );
}

const MENU_BOX: Box = [0, 0, 208, 168];

/** Góc dưới của menu quản lý. */
export function MenuArt() {
  return (
    <div className="relative aspect-[208/168]">
      <Piece box={MENU_BOX}>
        <path d="M-10 168C10 110 14 96 26 78q14-20 32 2 14 14 20 40t24 48z" fill="#8a3c52" />
        <path d="M80 168c22-40 26-74 40-92q18-20 38 0 12 14 20 44t44 48z" fill="#7f3350" />
        <path d="M128 84q8-12 18-13-9 14-10 32t-12 30q-8-26 4-49z" fill="#a34a62" opacity="0.7" />
        <Slope
          id="tet-menu-hill"
          colors={['#5d7a45', '#35563c']}
          d="M0 136q52-18 104-6t104-6v44H0z"
        />
        <Areca x={186} y={146} s={0.66} />
        <Slope
          id="tet-menu-ground"
          colors={['#8fb95a', '#4c8142']}
          d="M0 148q60-12 110-4t98-4v28H0z"
        />
        <Kumquat x={184} y={157} s={0.6} />
      </Piece>
      <PlacedPeachTree scene={MENU_BOX} x={62} y={154} s={0.8} />
      <PlacedGirl scene={MENU_BOX} x={136} y={158} s={0.78} />
      <Piece box={MENU_BOX}>
        <BanhChung x={92} y={161} s={0.8} />
        <Melon x={26} y={161} s={0.8} />
      </Piece>
    </div>
  );
}
