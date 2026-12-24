import { FallingLayer } from './FallingLayer';
import {
  BroomWitch,
  ChaseGhost,
  Kid,
  type KidLook,
  PlacedBones,
  PlacedBrewWitch,
  PlacedCat,
  PlacedHaunt,
  PlacedKid,
  PlacedMonster,
  PlacedScarecrow,
  PlacedSlime,
  PlacedZombieHand,
  PumpkinCoach,
} from './halloween-actors';
import {
  ArtDefs,
  BareTree,
  Bat,
  CandyStall,
  Castle,
  Cloud,
  Fence,
  Grave,
  PlacedMansion,
  PlacedPumpkin,
  PlacedSpider,
  PlacedSpookyTree,
  Pumpkin,
  Toadstool,
  WingedCandy,
  WitchHat,
} from './halloween-art';
import {
  BAT_BOX,
  BROOM_BOX,
  COACH_BOX,
  GHOST_BOX,
  KID_BOX,
  PUMPKIN_FACES,
  weed,
} from './halloween-shapes';
import { type Box, Piece, Place, Slope } from './rig';
import { dots, svgImage } from './theme-images';
import type { BackdropProps, BackdropVariant } from './theme-types';

/**
 * Trang trí theme Halloween: đêm tím cam, lâu đài ma in trên vầng trăng; trên đồi con ma đuổi các bé hóa
 * trang rồi bị các bé đuổi ngược lại; dưới sân có phù thủy khuấy vạc, quái vật và bộ xương nhảy múa. Mọi
 * nhân vật đều vui, không máu me. Cảnh vật nằm trong halloween-art.tsx, nhân vật trong halloween-actors.tsx,
 * chuyển động trong halloween.css.
 */

type Speck = readonly [x: number, y: number, size: number, turn: number, kind: 'candy' | 'bat'];

const TINY_BAT =
  'M0-3l2-3 1.5 3Q8-8 15-5q-3 2-3 5-3-2-5 1-3-1-5 4h-4q-2-5-5-4-2-3-5-1 0-3-3-5 7-3 11.5 2l1.5-3z';

/** Kẹo và dơi giấy rơi. */
function specks(size: number, colors: readonly [string, string, string], spots: readonly Speck[]) {
  const [candy, stripe, bat] = colors;
  return svgImage(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">${spots
      .map(([x, y, s, turn, kind]) => {
        const place = `transform="translate(${x} ${y}) rotate(${turn}) scale(${s})"`;
        return kind === 'bat'
          ? `<path d="${TINY_BAT}" ${place} fill="${bat}"/>`
          : `<g ${place}><path d="M-5 0-12-5v10zM5 0 12-5v10z" fill="${candy}"/><circle r="6" fill="${candy}"/><path d="M-2-5.600Q3-2 1 5.900M3-5.200Q7-1 4 4.5" stroke="${stripe}" stroke-width="1.6" fill="none"/></g>`;
      })
      .join('')}</svg>`,
  );
}

const falling = (colors: readonly [string, string, string]) => ({
  far: specks(260, colors, [
    [34, 44, 0.6, 20, 'candy'],
    [156, 26, 0.62, -12, 'bat'],
    [216, 122, 0.56, 65, 'candy'],
    [96, 160, 0.6, 14, 'bat'],
    [180, 224, 0.6, -30, 'candy'],
  ]),
  near: specks(420, colors, [
    [64, 84, 1, 30, 'candy'],
    [304, 50, 1.05, 10, 'bat'],
    [366, 240, 1, -40, 'candy'],
    [172, 294, 1, -14, 'bat'],
    [48, 376, 0.95, 70, 'candy'],
  ]),
});

const NIGHT_SPECKS = falling(['#ff9a4a', '#ffe7c2', '#c79bff']);
const LIGHT_SPECKS = falling(['#f58a2e', '#fff1dc', '#9a6ad8']);

const SPECK_OPACITY: Record<BackdropVariant, number> = {
  full: 0.42,
  quiet: 0.22,
  canvas: 0.42,
  page: 0.26,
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
    moon: { fill: string; mark: string };
    far: Pair;
    hill: Pair;
    grove: string;
    castle: { wall: string; light: string };
    ridge: Pair;
    path: string;
    ground: Pair;
    yard: string;
    weed: string;
  }
> = {
  night: {
    moon: { fill: 'url(#halloween-moon)', mark: '#f59a3c' },
    far: ['#7d4aa0', '#c0608a'],
    hill: ['#5b3488', '#8a4688'],
    grove: '#43256c',
    castle: { wall: '#35195a', light: '#ffc45c' },
    ridge: ['#7a50b4', '#46297a'],
    path: '#e8935a',
    ground: ['#5a9a4c', '#25503f'],
    yard: '#8a5a8c',
    weed: '#86cf52',
  },
  day: {
    moon: { fill: '#ffc26a', mark: '#ffab4a' },
    far: ['#f3cdea', '#fbdcd6'],
    hill: ['#dcb4ea', '#f0cbe0'],
    grove: '#b98ad2',
    castle: { wall: '#8a5cc0', light: '#ffe9a8' },
    ridge: ['#ffc071', '#ee9147'],
    path: '#fff0d2',
    ground: ['#a9d062', '#6aa04a'],
    yard: '#e6c088',
    weed: '#7fb545',
  },
  dim: {
    moon: { fill: '#4a2c63', mark: '#3d2354' },
    far: ['#3a2150', '#331c47'],
    hill: ['#321b46', '#2c183e'],
    grove: '#2a163b',
    castle: { wall: '#291539', light: '#5f3a6e' },
    ridge: ['#2d1940', '#241333'],
    path: '#3d2452',
    ground: ['#261437', '#1b0d28'],
    yard: '#321c46',
    weed: '#3a2150',
  },
};

/** Trăng cam mọc sau lâu đài ma. */
function Moon({ tone }: { tone: SceneTone }) {
  const { fill, mark } = SCENE_COLORS[tone].moon;
  return (
    <g transform={`translate(1316 60) scale(${tone === 'day' ? 0.86 : 1})`}>
      {tone !== 'dim' && <circle r="210" fill="url(#halloween-halo)" opacity="0.75" />}
      <circle r="88" fill={fill} />
      <g fill={mark} opacity="0.42">
        <circle cx="-48" cy="-34" r="13" />
        <circle cx="52" cy="-28" r="16" />
        <circle cx="26" cy="-60" r="8" />
        <circle cx="62" cy="14" r="8" />
        <circle cx="-62" cy="6" r="9" />
        <circle cx="-22" cy="-66" r="6" />
      </g>
    </g>
  );
}

/** Chân trời và quả đồi: phần đứng yên phía sau cuộc rượt đuổi. */
function Horizon({ tone }: { tone: SceneTone }) {
  const c = SCENE_COLORS[tone];
  return (
    <svg viewBox="0 0 2400 240" className={LAYER}>
      <Moon tone={tone} />
      <Slope
        id={`halloween-far-${tone}`}
        colors={c.far}
        d="M0 112Q120 60 260 100T520 78 760 112 1040 84 1240 120 1500 108 1760 70 2000 110 2220 78 2400 96V240H0z"
      />
      <Slope
        id={`halloween-hill-${tone}`}
        colors={c.hill}
        d="M0 142Q160 104 330 136T640 140 940 126 1140 138Q1310 104 1480 138T1860 140 2130 114 2400 138V240H0z"
      />
      {[24, 150, 236, 560, 830, 1010, 1120, 1500, 1640, 1960, 2070, 2290].map((x, i) => (
        <BareTree key={x} x={x} y={152} s={i % 3 ? 0.56 : 0.72} fill={c.grove} />
      ))}
      <Castle x={1304} y={134} s={0.84} fill={c.castle.wall} light={c.castle.light} />
      <Castle x={420} y={142} s={0.46} fill={c.castle.wall} light={c.castle.light} />
      <Castle x={2180} y={138} s={0.5} fill={c.castle.wall} light={c.castle.light} />
      <Slope
        id={`halloween-ridge-${tone}`}
        colors={c.ridge}
        d="M0 152Q300 146 600 151T1200 149 1800 151 2400 148V240H0z"
      />
      <path
        d="M0 155Q300 149 600 154T1200 152 1800 154 2400 151"
        fill="none"
        stroke={c.path}
        strokeWidth="6"
        opacity="0.6"
      />
    </svg>
  );
}

const CHASERS: readonly KidLook[] = ['pumpkin', 'mummy', 'skeleton', 'witch', 'vampire'];

/** % bề ngang cuộc rượt đuổi (2,3 lần chiều cao cảnh, xem `halloween-parade`). */
const CHASE_KID = { width: 10.4, step: 13.2, start: 34 };

const boxRatio = ([, , w, h]: Box) => `${w} / ${h}`;

/**
 * Con ma bên trái, các bé bên phải. Đi sang phải thì ma đuổi các bé; quay về thì từng hình quay mặt tại chỗ
 * nên thành các bé đuổi ma, và ma đổi sang mặt hoảng hồn.
 */
function Chase() {
  return (
    <div className="halloween-lane">
      <div className="halloween-parade">
        <div
          className="halloween-face absolute bottom-[8%] left-0 w-[15%]"
          style={{ aspectRatio: boxRatio(GHOST_BOX) }}
        >
          <div className="theme-rock halloween-hover absolute inset-0">
            <ChaseGhost />
          </div>
        </div>
        {CHASERS.map((look, i) => (
          <div
            key={look}
            className="halloween-face absolute bottom-0"
            style={{
              left: `${CHASE_KID.start + i * CHASE_KID.step}%`,
              width: `${CHASE_KID.width}%`,
              aspectRatio: boxRatio(KID_BOX),
            }}
          >
            <div
              className="theme-beat halloween-bob absolute inset-0"
              style={{ animationDelay: `${i * -0.35}s` }}
            >
              <Kid look={look} running />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const GROUND =
  'M0 206Q150 196 330 203T700 200 1010 205 1290 200 1600 204 1900 199 2180 205 2400 200V240H0z';

function Ground({ tone }: { tone: SceneTone }) {
  const c = SCENE_COLORS[tone];
  return (
    <svg viewBox="0 0 2400 240" className={LAYER}>
      <Slope id={`halloween-ground-${tone}`} colors={c.ground} d={GROUND} />
      <path d="M980 240Q1030 217 1190 215T1420 240z" fill={c.yard} opacity="0.6" />
      <path d="M210 240Q250 216 286 208H330Q362 220 396 240z" fill={c.yard} opacity="0.7" />
    </svg>
  );
}

const pool = (x: number, w: number) =>
  `M${x - w} 225Q${x - w} 212 ${x - w * 0.3} 212H${x + w * 0.4}Q${x + w} 212 ${x + w} 224 ${x + w} 237 ${x} 237T${x - w} 225z`;

/** Đầm lầy nhớt xanh, bong bóng nổi trên mặt. */
function Swamp({ x, w }: { x: number; w: number }) {
  return (
    <>
      <path d={pool(x, w + 7)} fill="#24423a" opacity="0.7" />
      <path d={pool(x, w)} fill="url(#halloween-swamp)" />
      <path
        d={`M${x - w * 0.6} 219h${w * 0.4}M${x + w * 0.24} 218h${w * 0.3}M${x - w * 0.1} 231h${w * 0.4}`}
        stroke="#d9ff8a"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.8"
      />
      {[-0.72, 0.1, 0.62].map((d, i) => (
        <g key={d}>
          <circle cx={x + w * d} cy={226 - i * 2} r={4.5 - i * 0.6} fill="#c6f55f" />
          <circle cx={x + w * d - 1.3} cy={224.5 - i * 2} r="1.3" fill="#fff" />
        </g>
      ))}
    </>
  );
}

/** Sân giữa, nằm trong phần điện thoại nhìn thấy, và hai bên sân. */
function Yard({ tone }: { tone: SceneTone }) {
  const grass = SCENE_COLORS[tone].weed;
  return (
    <>
      <svg viewBox="0 0 2400 240" className={LAYER}>
        <Fence count={5} x={1432} y={210} s={0.8} />
        <Toadstool x={1118} y={222} s={0.56} />
        <Toadstool x={1132} y={226} s={0.4} color="#e8703a" />
        <path d={`${weed(1010, 214)}${weed(1376, 216)}`} fill={grass} />
      </svg>
      <PlacedHaunt scene={SCENE} x={872} y={218} s={0.84} />
      <PlacedBones scene={SCENE} x={962} y={226} s={0.74} />
      <PlacedPumpkin face="grin" scene={SCENE} x={1062} y={232} s={0.98} />
      <PlacedCat scene={SCENE} x={1058} y={191} s={0.58} />
      <PlacedBrewWitch scene={SCENE} x={1182} y={229} s={0.74} />
      <PlacedMonster scene={SCENE} x={1330} y={228} s={0.72} />
      <PlacedPumpkin face="oh" scene={SCENE} x={1412} y={233} s={0.66} delay={-2.3} />
      <PlacedPumpkin face="happy" scene={SCENE} x={1462} y={231} s={0.86} delay={-4.1} />
      <PlacedZombieHand scene={SCENE} x={1536} y={228} s={0.8} />

      <svg viewBox="0 0 2400 240" className={`${LAYER} ${WIDE_ONLY}`}>
        <Fence count={6} x={430} y={208} s={0.86} />
        <Grave x={532} y={216} s={0.66} cross />
        <CandyStall x={668} y={220} s={0.86} />
        <Toadstool x={196} y={214} s={0.7} />
        <Toadstool x={216} y={219} s={0.5} color="#e8703a" />
        <Swamp x={2036} w={92} />
        <Fence count={7} x={2256} y={208} s={0.86} />
        <Grave x={1606} y={216} s={0.62} cross />
        <Toadstool x={1912} y={218} s={0.6} color="#e8703a" />
        <path
          d={`${weed(176, 214)}${weed(590, 218)}${weed(790, 216)}${weed(1660, 218)}${weed(1896, 214)}${weed(2160, 216)}`}
          fill={grass}
        />
      </svg>
      <PlacedScarecrow scene={SCENE} x={92} y={214} s={0.8} className={WIDE_ONLY} />
      <PlacedMansion scene={SCENE} x={308} y={210} s={0.98} className={WIDE_ONLY} />
      <PlacedPumpkin face="wink" scene={SCENE} x={450} y={228} s={0.8} className={WIDE_ONLY} />
      <PlacedKid look="witch" scene={SCENE} x={586} y={226} s={0.72} className={WIDE_ONLY} />
      <PlacedKid
        look="skeleton"
        scene={SCENE}
        x={762}
        y={226}
        s={0.72}
        delay={-3.1}
        className={WIDE_ONLY}
      />
      <PlacedSpookyTree scene={SCENE} x={1756} y={216} s={1.02} className={WIDE_ONLY}>
        <PlacedSpider scene={[-120, -190, 240, 196]} x={-84} y={-124} s={0.74} />
      </PlacedSpookyTree>
      <PlacedHaunt scene={SCENE} x={1668} y={226} s={0.7} delay={-5.2} className={WIDE_ONLY} />
      <PlacedPumpkin
        face="happy"
        scene={SCENE}
        x={1862}
        y={230}
        s={0.8}
        delay={-1.4}
        className={WIDE_ONLY}
      />
      <PlacedSlime scene={SCENE} x={2044} y={228} s={0.8} className={WIDE_ONLY} />
      <PlacedKid
        look="vampire"
        scene={SCENE}
        x={2178}
        y={226}
        s={0.72}
        delay={-2.2}
        className={WIDE_ONLY}
      />
      <PlacedPumpkin
        face="grin"
        scene={SCENE}
        x={2262}
        y={230}
        s={0.94}
        delay={-3.3}
        className={WIDE_ONLY}
      />
      <PlacedHaunt cross scene={SCENE} x={2346} y={222} s={0.8} delay={-8} className={WIDE_ONLY} />
    </>
  );
}

/**
 * Đồi ma ở mép dưới, xếp từ xa tới gần: trăng và lâu đài, sườn đồi, cuộc rượt đuổi, màn sương, sân. Phần
 * sáng nằm gọn trong chiều cao của ThemeSceneSpace.
 */
function Scenery({ soft }: { soft: boolean }) {
  const tone = soft ? 'day' : 'night';
  return (
    <>
      <div className="halloween-scene">
        <Horizon tone={tone} />
      </div>
      <Chase />
      <div className={`halloween-fog ${soft ? 'opacity-70' : 'opacity-50'}`}>
        <div />
      </div>
      <div className="halloween-scene">
        <Ground tone={tone} />
        <Yard tone={tone} />
      </div>
    </>
  );
}

/** Đồi ma tối đứng yên, dùng lúc đang thi. */
function DimScenery() {
  return (
    <div className="halloween-scene">
      <Horizon tone="dim" />
      <svg viewBox="0 0 2400 240" className={LAYER}>
        {[60, 640, 900, 1580, 1780, 2300].map((x, i) => (
          <BareTree key={x} x={x} y={208} s={i % 2 ? 1.1 : 0.94} fill="#211130" />
        ))}
      </svg>
      <Ground tone="dim" />
    </div>
  );
}

const STARS = [
  dots('#f3e6ff', [
    [30, 40, 1],
    [170, 90, 0.8],
    [250, 30, 1.2],
    [90, 170, 0.8],
    [300, 200, 1],
  ]),
  dots('#ffd9a0', [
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
      className={`halloween-cloud absolute ${wide ? WIDE_ONLY : ''} ${soft ? 'opacity-80' : 'opacity-35'}`}
      style={{ left: `${left}%`, top: `${top}%`, width: size, animationDelay: `${i * -11}s` }}
    >
      <Cloud fill={soft ? '#f0dcf8' : '#7a4a9c'} />
    </div>
  ));
}

/** Đêm tím ngả cam ở chân trời. `still`: đứng yên, dùng lúc đang thi. */
function NightSky({ still }: { still: boolean }) {
  return (
    <>
      <div className={`absolute inset-0 ${still ? 'halloween-dusk-still' : 'halloween-dusk'}`} />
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

/** Dơi bay lượn; `middle` là dơi ở giữa, chỉ có khi trời trống để không nằm sau chữ. */
const BATS = [
  { left: 90, up: 14, size: 58, delay: 0, tone: 'purple', middle: false },
  { left: 80, up: 60, size: 42, delay: -9, tone: 'black', middle: false },
  { left: 4, up: 26, size: 50, delay: -15, tone: 'purple', middle: true },
  { left: 54, up: 8, size: 38, delay: -4, tone: 'purple', middle: true },
  { left: 68, up: 44, size: 46, delay: -19, tone: 'purple', middle: true },
] as const;

function Bats({ openSky }: { openSky: boolean }) {
  return (
    <div className="absolute inset-x-0" style={{ bottom: 'calc(var(--halloween-h) * 1.05)' }}>
      {BATS.filter(({ middle }) => openSky || !middle).map(({ left, up, size, delay, tone }) => (
        <div
          key={left}
          className="halloween-wander absolute"
          style={{
            left: `${left}%`,
            bottom: up,
            width: size,
            aspectRatio: boxRatio(BAT_BOX),
            animationDelay: `${delay}s`,
          }}
        >
          <Bat tone={tone} />
        </div>
      ))}
    </div>
  );
}

/** Bé phù thủy cưỡi chổi sang phải, thả gói kẹo mọc cánh; sau đó ba con dơi khiêng xe bí ngô bay về. */
function NightFlight() {
  return (
    <div className="absolute inset-x-0 bottom-[204px] h-0 sm:bottom-[430px]">
      <div className="halloween-gift absolute top-[56px] left-[50cqw] w-10 sm:top-[140px] sm:w-16">
        <div className="theme-rock halloween-gift-swing relative aspect-[92/66]">
          <WingedCandy />
        </div>
      </div>
      <div className="halloween-broom">
        <div
          className="theme-rock halloween-hover relative"
          style={{ aspectRatio: boxRatio(BROOM_BOX) }}
        >
          <BroomWitch />
        </div>
      </div>
      <div className="halloween-coach">
        <div
          className="theme-rock halloween-hover relative"
          style={{ aspectRatio: boxRatio(COACH_BOX) }}
        >
          <PumpkinCoach />
        </div>
      </div>
    </div>
  );
}

export function Backdrop({ variant, openSky = variant === 'canvas' }: BackdropProps) {
  const light = variant === 'canvas' || variant === 'page';
  const speck = light ? LIGHT_SPECKS : NIGHT_SPECKS;
  const scene = variant === 'full' || variant === 'canvas';
  return (
    <div className="halloween-sky absolute inset-0">
      <ArtDefs />
      {!light && <NightSky still={variant === 'quiet'} />}
      {variant === 'canvas' && <div className="halloween-day absolute inset-0" />}
      {variant === 'quiet' && <DimScenery />}
      {variant === 'canvas' && <Clouds soft />}
      {scene && <Bats openSky={openSky} />}
      {scene && openSky && <NightFlight />}
      {scene && <Scenery soft={light} />}
      <div
        className="absolute inset-0 animate-theme-sway motion-reduce:animate-none"
        style={{ opacity: SPECK_OPACITY[variant] }}
      >
        <FallingLayer image={speck.far} tile={260} seconds={24} opacity={0.7} />
        <FallingLayer image={speck.near} tile={420} seconds={26} opacity={0.85} />
      </div>
    </div>
  );
}

const ROPE_WIDTH = 160;
/** Thu nhỏ khi vẽ để dây không chạm vào tiêu đề trang. */
const ROPE_SIZE = '120px 24px';

/** Dây trang trí dưới header: bí ngô sáng đèn và dơi giấy xen kẽ; hai lớp ánh đèn nháy lệch nhau. */
function pumpkinRope(part: 'rope' | 'even' | 'odd') {
  const halo = (x: number) =>
    `<circle cx="${x}" cy="18" r="13" fill="#ff9a3c" opacity=".4"/><path transform="translate(${x} 26) scale(.36)" d="${PUMPKIN_FACES.grin}" fill="#fff6b0"/>`;
  if (part !== 'rope') {
    const spots = part === 'even' ? [0, 160] : [80];
    return svgImage(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${ROPE_WIDTH}" height="32">${spots.map(halo).join('')}</svg>`,
    );
  }
  const pumpkin = (x: number) =>
    `<path d="M${x} 3v7" stroke="#8a6a9c" stroke-width="1.6"/><g fill="#f0772a"><ellipse cx="${x - 6}" cy="18.5" rx="5" ry="7"/><ellipse cx="${x + 6}" cy="18.5" rx="5" ry="7"/></g><ellipse cx="${x}" cy="18.5" rx="6" ry="8.5" fill="#ff9a3d"/><path d="M${x - 2} 11l1-3h3l0 3z" fill="#6fbf46"/><path transform="translate(${x} 26) scale(.36)" d="${PUMPKIN_FACES.grin}" fill="#ffd45c"/>`;
  const bat = (x: number, fill: string) =>
    `<path d="M${x} 8v5" stroke="#8a6a9c" stroke-width="1.4"/><path transform="translate(${x} 18)" d="${TINY_BAT}" fill="${fill}"/>`;
  return svgImage(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${ROPE_WIDTH}" height="32"><path d="M0 3Q40 13 80 3 120 13 160 3" fill="none" stroke="#8a6a9c" stroke-width="2.4"/>${bat(40, '#8d5cdc')}${bat(120, '#6fae3c')}${pumpkin(0)}${pumpkin(80)}${pumpkin(160)}</svg>`,
  );
}

const ROPES = {
  rope: pumpkinRope('rope'),
  even: pumpkinRope('even'),
  odd: pumpkinRope('odd'),
};

/** Bãi cỏ thấp ở chân header với bia mộ và bí ngô nhỏ, con ma đuổi hai bé chạy phía trên. */
const HEADER_BANK = svgImage(
  '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="14"><path d="M66 11V5q0-4 4-4t4 4v6z" fill="#8f86ad"/><path d="M68 5h4M68 7.500h4" stroke="#5f567c" stroke-width="1"/><path d="M0 9Q12 6 24 9T48 9 72 9 96 9V14H0z" fill="#4f8a4a"/><path d="M0 9Q12 6 24 9T48 9 72 9 96 9" fill="none" stroke="#8fcf5a" stroke-width="1.5"/><path d="M8 9l-2-3M10 9l1-4M33 10l-2-3M35 10l2-4M86 9l-2-3M88 9l2-4" stroke="#8fcf5a" stroke-width="1.3" stroke-linecap="round"/><ellipse cx="21" cy="8" rx="4.5" ry="3.5" fill="#ff8f34"/><path d="M20.5 5l.5-2" stroke="#6fbf46" stroke-width="1.6"/></svg>',
);

/** Dây bí ngô treo dưới header; con ma thỉnh thoảng đuổi hai bé chạy ngang phía sau chữ. */
export function HeaderTrim() {
  const layer = 'absolute inset-0 bg-repeat-x';
  return (
    <>
      <ArtDefs />
      <div className="halloween-strip absolute inset-y-0 right-72 left-44 -z-10 overflow-hidden mask-x-from-95% max-sm:hidden">
        <div className="halloween-mini">
          <div
            className="theme-rock halloween-hover absolute bottom-[8%] left-0 w-[28%]"
            style={{ aspectRatio: boxRatio(GHOST_BOX) }}
          >
            <ChaseGhost />
          </div>
          {(['mummy', 'witch'] as const).map((look, i) => (
            <div
              key={look}
              className="theme-beat halloween-bob absolute bottom-0 w-[27%]"
              style={{
                left: `${46 + i * 27}%`,
                aspectRatio: boxRatio(KID_BOX),
                animationDelay: `${i * -0.35}s`,
              }}
            >
              <Kid look={look} running />
            </div>
          ))}
        </div>
        <div className="halloween-bank" style={{ backgroundImage: HEADER_BANK }} />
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

/** Mũ phù thủy đội lệch trên chữ "O" của tên ứng dụng. */
export function LogoMark() {
  return (
    <svg
      viewBox="-38 -58 76 70"
      className="absolute -top-[0.52em] -left-[0.32em] w-[1.3em] -rotate-[16deg] overflow-visible"
    >
      <WitchHat fill="url(#halloween-purple)" brim="#5b2fa0" />
    </svg>
  );
}

const MENU_BOX: Box = [0, 0, 208, 168];

/** Góc dưới của menu quản lý: mèo đen ngồi trên quả bí ngô dưới trăng, dơi bay quanh, nhện thả tơ. */
export function MenuArt() {
  return (
    <div className="relative aspect-[208/168]">
      <Piece box={MENU_BOX}>
        <circle cx="122" cy="72" r="72" fill="url(#halloween-halo)" opacity="0.6" />
        <circle cx="122" cy="72" r="46" fill="url(#halloween-moon)" />
        <g fill="#f59a3c" opacity="0.42">
          <circle cx="146" cy="50" r="8" />
          <circle cx="100" cy="44" r="6" />
          <circle cx="152" cy="82" r="5" />
        </g>
        <path d="M0 124Q40 102 82 118T160 112 208 106V168H0z" fill="#5b3488" />
        <BareTree x={184} y={146} s={0.62} fill="#38205c" />
        <Fence count={4} x={8} y={142} s={0.7} />
      </Piece>
      <Piece box={MENU_BOX}>
        <path d="M0 142Q60 132 118 140T208 142V168H0z" fill="url(#halloween-menu-ground)" />
        <linearGradient id="halloween-menu-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a9a4c" />
          <stop offset="1" stopColor="#25503f" />
        </linearGradient>
        <Pumpkin face="wink" x={34} y={160} s={0.44} />
        <Toadstool x={172} y={158} s={0.5} />
        <Toadstool x={184} y={161} s={0.36} color="#e8703a" />
      </Piece>
      <PlacedPumpkin face="grin" scene={MENU_BOX} x={112} y={160} s={0.94} />
      <PlacedCat scene={MENU_BOX} x={108} y={121} s={0.66} />
      <PlacedSpider scene={MENU_BOX} x={30} y={26} s={0.72} />
      <Place scene={MENU_BOX} box={BAT_BOX} x={176} y={36} s={0.42} className="halloween-wander">
        <Bat tone="purple" />
      </Place>
    </div>
  );
}
