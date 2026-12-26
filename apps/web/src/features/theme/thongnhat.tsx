import type { ReactNode } from 'react';
import { FallingLayer } from './FallingLayer';
import { PlacedKid } from './quockhanh-actors';
import {
  ArtDefs as FlagDefs,
  CableBridge,
  Cloud,
  Dove,
  FlowerBed,
  PlacedFlag,
  RoundTree,
  Skyline,
} from './quockhanh-art';
import { DOVE_BOX, FLAG, flagStar } from './quockhanh-shapes';
import { type Box, Piece, Place, Slope } from './rig';
import { dots, svgImage } from './theme-images';
import type { BackdropProps, BackdropVariant } from './theme-types';
import {
  BannerPlane,
  DeliveryBike,
  DroneShow,
  Engine,
  MixerTruck,
  PlacedBuffalo,
  PlacedWorker,
  RiceTractor,
  Train,
} from './thongnhat-actors';
import {
  ArtDefs,
  BrickWall,
  BuildingSite,
  Factory,
  FlameTree,
  FlowerSign,
  Helmet,
  HienLuong,
  Kite,
  Palace,
  PlacedCrane,
  SunRays,
  SwordLake,
  Terraces,
  Turbine,
} from './thongnhat-art';
import {
  BIKE_BOX,
  ENGINE_BOX,
  gear,
  KITE_BOX,
  MIXER_BOX,
  PLANE_BOX,
  TRACTOR_BOX,
  TRAIN_BOX,
} from './thongnhat-shapes';
import { rays } from './trungthu-shapes';

/**
 * Trang trí theme 30/4 - 1/5: tàu Thống Nhất chạy từ Hồ Gươm qua cầu Hiền Lương tới Dinh Độc Lập; dưới
 * quảng trường là người lao động đủ nghề, bên phải là công trường và nhà máy. Trên trời có máy bay kéo băng
 * chữ, cánh diều, và ban đêm là màn trình diễn drone. Không vẽ vũ khí, bản đồ hay nhân vật có thật. Cảnh vật
 * nằm trong thongnhat-art.tsx, nhân vật trong thongnhat-actors.tsx, chuyển động trong thongnhat.css.
 */

type Speck = readonly [
  x: number,
  y: number,
  size: number,
  turn: number,
  kind: 'bloom' | 'star' | 'gear',
];

/** Hoa phượng, sao vàng và bánh răng nhỏ rơi. */
function specks(size: number, colors: readonly [string, string, string], spots: readonly Speck[]) {
  const [bloom, star, cog] = colors;
  return svgImage(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">${spots
      .map(([x, y, s, turn, kind]) => {
        const place = `transform="translate(${x} ${y}) rotate(${turn}) scale(${s})"`;
        if (kind === 'star') return `<path d="${flagStar(8)}" ${place} fill="${star}"/>`;
        if (kind === 'bloom') {
          return `<g ${place}><path d="${rays(5, 1, 7)}" stroke="${bloom}" stroke-width="6.500" stroke-linecap="round"/><circle r="2.400" fill="${star}"/></g>`;
        }
        return `<path d="${gear(8)}M3 0a3 3 0 1 0-6 0a3 3 0 1 0 6 0z" ${place} fill="${cog}" fill-rule="evenodd"/>`;
      })
      .join('')}</svg>`,
  );
}

const falling = (colors: readonly [string, string, string]) => ({
  far: specks(260, colors, [
    [34, 44, 0.62, 20, 'star'],
    [156, 26, 0.6, -30, 'bloom'],
    [216, 122, 0.6, 15, 'gear'],
    [96, 160, 0.56, 10, 'bloom'],
    [180, 224, 0.58, 40, 'star'],
  ]),
  near: specks(420, colors, [
    [64, 84, 1, 24, 'bloom'],
    [304, 50, 0.95, -12, 'star'],
    [366, 240, 0.9, -40, 'bloom'],
    [172, 294, 0.95, 14, 'gear'],
    [48, 376, 0.9, 70, 'star'],
  ]),
});

const NIGHT_SPECKS = falling(['#ff7a5c', '#ffe14a', '#8fd0ff']);
const LIGHT_SPECKS = falling(['#ff7a5c', '#f7b500', '#5aa6e8']);

const SPECK_OPACITY: Record<BackdropVariant, number> = {
  full: 0.42,
  quiet: 0.2,
  canvas: 0.5,
  page: 0.28,
};

const SCENE: Box = [0, 0, 2400, 240];
/** Hình ở hai bên cảnh: điện thoại không thấy nên bỏ hẳn cho nhẹ. */
const WIDE_ONLY = 'max-lg:hidden';
/** Dinh lệch sang phải một chút để không nằm sau dòng chữ cuối trang đăng nhập. */
const PALACE_X = 1318;
const LAYER = 'absolute inset-0 size-full overflow-visible';

type SceneTone = 'night' | 'day' | 'dim';
type Pair = [string, string];

/** [trên, dưới] của từng lớp, từ xa tới gần. `dim` là phong nền tối phía sau màn thi. */
const SCENE_COLORS: Record<
  SceneTone,
  {
    far: Pair;
    city: { wall: string; light: string };
    hill: Pair;
    grove: string;
    terraces: readonly string[];
    bank: Pair;
    sleeper: string;
    rail: string;
    road: Pair;
    mark: string;
    ground: Pair;
    lawn: string;
    plaza: string;
  }
> = {
  night: {
    far: ['#5a7fc4', '#e59a86'],
    city: { wall: '#2c559c', light: '#ffe07a' },
    hill: ['#3c9a86', '#1f6f6c'],
    grove: '#1c5f62',
    terraces: ['#3f9a5c', '#7cb84e', '#c0cc48', '#ecc63c', '#8cc24e'],
    bank: ['#b89a86', '#8a7078'],
    sleeper: '#5c4250',
    rail: '#e6eefa',
    road: ['#7484a8', '#566488'],
    mark: '#ffe9a0',
    ground: ['#58b85c', '#1d6a4c'],
    lawn: '#7ccc62',
    plaza: '#f0c896',
  },
  day: {
    far: ['#b4dcee', '#d6efe6'],
    city: { wall: '#8dbfe0', light: '#f4fbff' },
    hill: ['#8ed49a', '#acdfae'],
    grove: '#62b67e',
    terraces: ['#6cbc62', '#9cd05c', '#cfe060', '#f6d850', '#a4d664'],
    bank: ['#dcccb4', '#bda98f'],
    sleeper: '#8a6a54',
    rail: '#7f90ac',
    road: ['#b4c2d6', '#93a4be'],
    mark: '#ffffff',
    ground: ['#a4d964', '#62aa4c'],
    lawn: '#bce87c',
    plaza: '#f2dcb4',
  },
  dim: {
    far: ['#0e4a82', '#0d4478'],
    city: { wall: '#0a3764', light: '#2f6a9c' },
    hill: ['#0a3a62', '#093458'],
    grove: '#082e50',
    terraces: ['#0b3d66', '#0c426c', '#0d4772', '#0c426c', '#0b3d66'],
    bank: ['#123f68', '#0e365c'],
    sleeper: '#0a2c4c',
    rail: '#2c5c88',
    road: ['#0c3458', '#0a2c4c'],
    mark: '#1c4c78',
    ground: ['#0a3252', '#07263f'],
    lawn: '#0c3858',
    plaza: '#0e3a5c',
  },
};

const RAILWAY = 'M0 143Q300 139 600 141T1200 140 1800 141 2400 139';
const SLEEPERS = Array.from({ length: 120 }, (_, i) => `M${4 + i * 20} 144h9v5h-9z`).join('');

/** Từ chân trời tới mặt đường: Hồ Gươm bên trái, cầu Hiền Lương, Dinh Độc Lập, công trường, nhà máy. */
function Horizon({ tone }: { tone: SceneTone }) {
  const c = SCENE_COLORS[tone];
  const still = tone === 'dim';
  const dim = still ? '#1a5a94' : undefined;
  return (
    <>
      <svg viewBox="0 0 2400 240" className={LAYER}>
        <Slope
          id={`thongnhat-far-${tone}`}
          colors={c.far}
          d="M0 104Q130 56 280 96T560 70 800 108 1060 84 1240 112 1520 104 1760 78 2000 108 2220 80 2400 98V240H0z"
        />
        {[
          [20, 0.6],
          [1120, 0.5],
          [1400, 0.7],
          [1890, 0.66],
          [2240, 0.62],
        ].map(([x = 0, s]) => (
          <Skyline key={x} x={x} y={128} s={s} fill={c.city.wall} light={c.city.light} />
        ))}
        <CableBridge x={1690} y={126} s={0.62} line={c.city.wall} />
        <Slope
          id={`thongnhat-hill-${tone}`}
          colors={c.hill}
          d="M0 134Q160 116 330 132T640 126 860 136 1140 130Q1310 124 1480 132T1860 134 2130 122 2400 132V240H0z"
        />
        <Terraces x={620} y={134} s={1.06} colors={c.terraces} />
        {[
          36, 90, 372, 430, 470, 792, 838, 1118, 1150, 1180, 1462, 1500, 1880, 1920, 2230, 2300,
          2360,
        ].map((x, i) => (
          <RoundTree key={x} x={x} y={146} s={i % 3 ? 0.42 : 0.54} fill={c.grove} />
        ))}
      </svg>
      {!still &&
        [
          [470, 118, 0.62, 0],
          [776, 116, 0.7, -3],
          [1118, 118, 0.56, -5],
          [2000, 116, 0.7, -2],
        ].map(([x = 0, y = 0, s, delay]) => (
          <Turbine
            key={x}
            scene={SCENE}
            x={x}
            y={y}
            s={s}
            delay={delay}
            fill={tone === 'day' ? '#ffffff' : '#dbe8fb'}
            className={x === 1118 ? '' : WIDE_ONLY}
          />
        ))}
      <svg viewBox="0 0 2400 240" className={LAYER}>
        <HienLuong x={976} y={124} s={0.82} dim={dim} />
        <Palace x={PALACE_X} y={140} s={0.72} dim={dim} />
      </svg>
      {!still && (
        <svg viewBox="0 0 2400 240" className={`${LAYER} ${WIDE_ONLY}`}>
          <SwordLake x={214} y={126} s={0.94} />
          <BuildingSite x={1742} y={140} s={0.78} />
          <Factory x={2116} y={140} s={0.86} />
        </svg>
      )}
      <PlacedFlag
        scene={SCENE}
        x={PALACE_X + 1}
        y={8}
        h={32}
        still={still}
        className={still ? 'opacity-45' : ''}
      />
      {!still && <PlacedCrane scene={SCENE} x={1530} y={142} s={0.7} />}
      <svg viewBox="0 0 2400 240" className={LAYER}>
        <Slope id={`thongnhat-bank-${tone}`} colors={c.bank} d={`${RAILWAY}V240H0z`} />
        <path d={SLEEPERS} fill={c.sleeper} />
        <path d="M0 146.500H2400" stroke={c.rail} strokeWidth="2.600" />
        <Slope
          id={`thongnhat-road-${tone}`}
          colors={c.road}
          d="M0 160Q300 157 600 159T1200 158 1800 159 2400 157V240H0z"
        />
        <path
          d="M0 180H2400"
          stroke={c.mark}
          strokeWidth="3"
          strokeDasharray="34 26"
          opacity="0.75"
        />
      </svg>
    </>
  );
}

const boxRatio = ([, , w, h]: Box) => `${w} / ${h}`;

const VEHICLES: readonly { left: number; width: number; box: Box; art: ReactNode }[] = [
  { left: 0, width: 27, box: MIXER_BOX, art: <MixerTruck /> },
  { left: 38, width: 17, box: BIKE_BOX, art: <DeliveryBike /> },
  { left: 66, width: 34, box: TRACTOR_BOX, art: <RiceTractor /> },
];

/** Tàu chạy vào Nam; tàu đi khuất thì đoàn xe chở hàng chạy ngược lại trên đường. */
function Traffic({ road = false }: { road?: boolean }) {
  return road ? (
    <div className="thongnhat-lane thongnhat-lane-road">
      <div className="thongnhat-convoy">
        {VEHICLES.map(({ left, width, box, art }) => (
          <div
            key={left}
            className="absolute bottom-0"
            style={{ left: `${left}%`, width: `${width}%`, aspectRatio: boxRatio(box) }}
          >
            {art}
          </div>
        ))}
      </div>
    </div>
  ) : (
    <div className="thongnhat-lane thongnhat-lane-rail">
      <div className="thongnhat-train" style={{ aspectRatio: boxRatio(TRAIN_BOX) }}>
        <Train />
      </div>
    </div>
  );
}

const GROUND =
  'M0 206Q150 198 330 204T700 201 1010 205 1290 201 1600 204 1900 200 2180 205 2400 201V240H0z';

/** Quảng trường với các ô cỏ. */
function Ground({ tone }: { tone: SceneTone }) {
  const c = SCENE_COLORS[tone];
  return (
    <svg viewBox="0 0 2400 240" className={LAYER}>
      <Slope id={`thongnhat-ground-${tone}`} colors={c.ground} d={GROUND} />
      <path
        d={Array.from({ length: 14 }, (_, i) => {
          const x = 40 + i * 176;
          const lean = (x + 60 - 1200) * 0.05;
          return `M${x} 214H${x + 120}L${x + 120 + lean} 237H${x + lean}z`;
        }).join('')}
        fill={c.lawn}
        opacity="0.45"
      />
      <path d="M1210 240L1262 204H1374L1426 240z" fill={c.plaza} />
      <path d="M1690 240Q1724 214 1756 207H1864Q1894 216 1926 240z" fill={c.plaza} opacity="0.8" />
    </svg>
  );
}

/** Phần giữa nằm trong khung điện thoại nhìn thấy, và hai bên quảng trường. */
function Square() {
  const wide = { scene: SCENE, className: WIDE_ONLY } as const;
  return (
    <>
      <svg viewBox="0 0 2400 240" className={LAYER}>
        <FlowerBed x={1160} y={234} s={0.6} />
        <FlowerBed x={1548} y={234} s={0.7} />
        <BrickWall x={1100} y={232} s={0.8} />
      </svg>
      <PlacedWorker job="chef" scene={SCENE} x={872} y={231} s={0.76} />
      <PlacedWorker job="teacher" scene={SCENE} x={962} y={232} s={0.76} delay={-2.2} />
      <PlacedWorker job="builder" scene={SCENE} x={1046} y={232} s={0.78} delay={-4} />
      <PlacedWorker job="doctor" scene={SCENE} x={1210} y={231} s={0.76} delay={-1.4} />
      <svg viewBox="0 0 2400 240" className={LAYER}>
        <FlowerSign x={PALACE_X} y={233} s={0.74} />
      </svg>
      <PlacedWorker job="farmer" scene={SCENE} x={1424} y={232} s={0.76} delay={-3.2} />
      <PlacedWorker job="firefighter" scene={SCENE} x={1492} y={233} s={0.76} delay={-0.8} />

      <svg viewBox="0 0 2400 240" className={`${LAYER} ${WIDE_ONLY}`}>
        <FlameTree x={76} y={214} s={0.9} />
        <FlameTree x={418} y={210} s={0.82} />
        <FlameTree x={780} y={212} s={0.72} />
        <FlameTree x={1648} y={212} s={0.72} />
        <FlameTree x={1968} y={212} s={0.86} />
        <FlameTree x={2340} y={214} s={0.92} />
        <FlowerBed x={160} y={231} s={0.74} />
        <FlowerBed x={1812} y={233} s={0.74} />
        <FlowerBed x={2190} y={232} s={0.74} />
      </svg>
      <PlacedKid look="tee" holds="flag" {...wide} x={236} y={231} s={0.68} delay={-1} />
      <PlacedWorker job="cleaner" {...wide} x={320} y={232} s={0.76} delay={-2.6} />
      <PlacedWorker job="scientist" {...wide} x={500} y={232} s={0.76} delay={-0.6} />
      <PlacedBuffalo {...wide} x={640} y={234} s={0.74} />
      <PlacedWorker job="engineer" {...wide} x={1740} y={231} s={0.76} delay={-1.8} />
      <PlacedWorker job="worker" {...wide} x={1880} y={232} s={0.78} delay={-3.6} />
      <PlacedKid look="tee" holds="balloons" {...wide} x={2070} y={232} s={0.7} delay={-2.4} />
      <PlacedWorker job="worker" {...wide} x={2262} y={232} s={0.76} delay={-0.4} />
    </>
  );
}

/** Mặt trời bình minh, tia quay chậm sau Dinh. */
function Sun({ tone }: { tone: 'night' | 'day' }) {
  const box: Box = [-100, -100, 200, 200];
  return (
    <Place scene={SCENE} box={box} x={PALACE_X} y={76} s={0.86}>
      {/* Quầng sáng nằm ngoài khung nên cần `overflow-visible` của Piece. */}
      <Piece box={box}>
        <circle r="200" fill="url(#thongnhat-halo)" opacity={tone === 'day' ? 0.5 : 0.7} />
      </Piece>
      <Piece box={box} pivot={[0, 0]} className="quockhanh-sun">
        <SunRays tone={tone} />
      </Piece>
    </Place>
  );
}

/**
 * Cảnh ở mép dưới, xếp từ xa tới gần: mặt trời, đất nước dọc đường tàu, tàu, đoàn xe, quảng trường. Phần sáng
 * nằm gọn trong chiều cao của ThemeSceneSpace.
 */
function Scenery({ soft }: { soft: boolean }) {
  const tone = soft ? 'day' : 'night';
  return (
    <>
      <div className="thongnhat-scene">
        <Sun tone={tone} />
        <Horizon tone={tone} />
      </div>
      <Traffic />
      <Traffic road />
      <div className="thongnhat-scene">
        <Ground tone={tone} />
        <Square />
      </div>
    </>
  );
}

/** Cảnh tối đứng yên, dùng lúc đang thi. */
function DimScenery() {
  return (
    <div className="thongnhat-scene">
      <Horizon tone="dim" />
      <Ground tone="dim" />
    </div>
  );
}

const STARS = [
  dots('#e4f2ff', [
    [30, 40, 1],
    [170, 90, 0.8],
    [250, 30, 1.2],
    [90, 170, 0.8],
    [300, 200, 1],
  ]),
  dots('#ffe9a0', [
    [70, 100, 1.1],
    [220, 150, 1.2],
    [130, 20, 0.9],
    [320, 90, 0.8],
  ]),
];

/** Mây trôi rất chậm, ở nửa dưới bầu trời để không nằm sau tiêu đề và đoạn chữ đầu trang. */
const CLOUDS = [
  { left: 5, top: 52, size: 190, wide: true },
  { left: 58, top: 44, size: 150, wide: true },
  { left: 82, top: 62, size: 210, wide: true },
  { left: 28, top: 64, size: 130, wide: false },
] as const;

function Clouds({ soft }: { soft: boolean }) {
  return CLOUDS.map(({ left, top, size, wide }, i) => (
    <div
      key={left}
      className={`quockhanh-cloud absolute ${wide ? WIDE_ONLY : ''} ${soft ? 'opacity-90' : 'opacity-25'}`}
      style={{ left: `${left}%`, top: `${top}%`, width: size, animationDelay: `${i * -11}s` }}
    >
      <Cloud fill={soft ? '#ffffff' : '#8ec4f4'} line={soft ? '#d5ebf7' : '#cfe8ff'} />
    </div>
  ));
}

/** Bình minh: xanh đậm phía trên, hồng cam sát chân trời. `still` dùng lúc đang thi. */
function NightSky({ still }: { still: boolean }) {
  return (
    <>
      <div className={`absolute inset-0 ${still ? 'thongnhat-dawn-still' : 'thongnhat-dawn'}`} />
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

/** Cánh diều; `middle` chỉ có khi trời trống để không nằm sau chữ. */
const KITES = [
  { left: 90, up: 40, size: 54, delay: 0, kind: 'diamond', middle: false, wide: false },
  { left: 5, up: 32, size: 48, delay: -8, kind: 'fish', middle: true, wide: false },
  { left: 34, up: 30, size: 46, delay: -14, kind: 'diamond', middle: true, wide: true },
  { left: 79, up: 2, size: 46, delay: -5, kind: 'moon', middle: false, wide: true },
] as const;

const DOVES = [
  { left: 90, up: 4, size: 46, delay: 0, middle: false, flip: false },
  { left: 18, up: 10, size: 42, delay: -15, middle: true, flip: true },
  { left: 62, up: 44, size: 38, delay: -9, middle: true, flip: false },
] as const;

function SkyLife({ openSky }: { openSky: boolean }) {
  return (
    <div className="absolute inset-x-0" style={{ bottom: 'calc(var(--thongnhat-h) * 1.05)' }}>
      {KITES.filter(({ middle }) => openSky || !middle).map(
        ({ left, up, size, delay, kind, wide }) => (
          <div
            key={left}
            className={`quockhanh-wander absolute ${wide ? WIDE_ONLY : ''}`}
            style={{
              left: `${left}%`,
              bottom: up,
              width: size,
              aspectRatio: boxRatio(KITE_BOX),
              animationDelay: `${delay}s`,
            }}
          >
            <Kite kind={kind} />
          </div>
        ),
      )}
      {DOVES.filter(({ middle }) => openSky || !middle).map(({ left, up, size, delay, flip }) => (
        <div
          key={left}
          className="quockhanh-wander absolute"
          style={{
            left: `${left}%`,
            bottom: up,
            width: size,
            aspectRatio: boxRatio(DOVE_BOX),
            animationDelay: `${delay}s`,
          }}
        >
          <div className={`absolute inset-0 ${flip ? '-scale-x-100' : ''}`}>
            <Dove />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Máy bay kéo băng chữ bay qua, rồi tới màn drone (chỉ ban đêm); mỗi lúc chỉ có một hình lớn trên trời. */
function SkyShow({ night }: { night: boolean }) {
  return (
    <div className="absolute inset-x-0 bottom-[204px] h-0 sm:bottom-[430px]">
      <div className="thongnhat-plane">
        <div
          className="theme-rock quockhanh-hover relative"
          style={{ aspectRatio: boxRatio(PLANE_BOX) }}
        >
          <BannerPlane />
        </div>
      </div>
      {night && (
        <div className="thongnhat-show">
          <DroneShow />
        </div>
      )}
    </div>
  );
}

export function Backdrop({ variant, openSky = variant === 'canvas' }: BackdropProps) {
  const light = variant === 'canvas' || variant === 'page';
  const speck = light ? LIGHT_SPECKS : NIGHT_SPECKS;
  const scene = variant === 'full' || variant === 'canvas';
  return (
    <div className="thongnhat-sky absolute inset-0">
      <FlagDefs />
      <ArtDefs />
      {!light && <NightSky still={variant === 'quiet'} />}
      {variant === 'canvas' && <div className="thongnhat-day absolute inset-0" />}
      {variant === 'quiet' && <DimScenery />}
      {variant === 'canvas' && <Clouds soft />}
      {scene && <SkyLife openSky={openSky} />}
      {scene && openSky && <SkyShow night={!light} />}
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

/** Dây treo dưới header: cờ Tổ quốc xen bánh răng vàng; hai lớp đèn nháy lệch nhau. */
function flagRope(part: 'rope' | 'even' | 'odd') {
  if (part !== 'rope') {
    const spots = part === 'even' ? [20, 100] : [60, 140];
    return svgImage(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${ROPE_WIDTH}" height="32">${spots
        .map(
          (x) =>
            `<circle cx="${x}" cy="10" r="8" fill="#ffd43c" opacity=".45"/><circle cx="${x}" cy="10" r="3.200" fill="#fffbe0"/>`,
        )
        .join('')}</svg>`,
    );
  }
  const flag = (x: number) =>
    `<path d="M${x - 14} 9H${x + 14}V28H${x - 14}z" fill="${FLAG.red}"/><path d="${flagStar(6.4, x, 18.8)}" fill="${FLAG.star}"/>`;
  const cog = (x: number) =>
    `<path d="${gear(9.5)}M4 0a4 4 0 1 0-8 0a4 4 0 1 0 8 0z" transform="translate(${x} 14)" fill="#ffc21f" fill-rule="evenodd"/>`;
  const bulb = (x: number) => `<circle cx="${x}" cy="10" r="3" fill="#ff8a4c"/>`;
  return svgImage(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${ROPE_WIDTH}" height="32"><path d="M0 4Q40 13 80 4 120 13 160 4" fill="none" stroke="#7fb4e4" stroke-width="2.200"/>${[0, 80, 160].map(cog).join('')}${flag(40)}${flag(120)}${[20, 60, 100, 140].map(bulb).join('')}</svg>`,
  );
}

const ROPES = { rope: flagRope('rope'), even: flagRope('even'), odd: flagRope('odd') };

/** Đường ray thấp ở chân header, tàu nhỏ chạy phía trên. */
const HEADER_RAILS = svgImage(
  '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="12"><path d="M0 7H48V12H0z" fill="#8a7078"/><path d="M3 5h9v4H3zM19 5h9v4h-9zM35 5h9v4h-9z" fill="#4c3444"/><path d="M0 5H48" stroke="#dbe8fb" stroke-width="2"/></svg>',
);

/** Dây cờ treo dưới header; đoàn tàu nhỏ thỉnh thoảng chạy ngang phía sau chữ. */
export function HeaderTrim() {
  const layer = 'absolute inset-0 bg-repeat-x';
  return (
    <>
      <FlagDefs />
      <ArtDefs />
      <div className="thongnhat-strip absolute inset-y-0 right-72 left-44 -z-10 overflow-hidden mask-x-from-95% max-sm:hidden">
        <div className="thongnhat-rails" style={{ backgroundImage: HEADER_RAILS }} />
        <div className="thongnhat-mini" style={{ aspectRatio: boxRatio(TRAIN_BOX) }}>
          <Train />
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

/** Mũ bảo hộ đội lệch trên chữ "O" của tên ứng dụng. */
export function LogoMark() {
  return (
    <svg
      viewBox="-30 -30 60 40"
      className="absolute -top-[0.26em] -left-[0.24em] w-[1.14em] -rotate-[16deg] overflow-visible"
    >
      <Helmet />
    </svg>
  );
}

const MENU_BOX: Box = [0, 0, 208, 168];

/** Góc dưới của menu quản lý: Dinh Độc Lập trong nắng sớm, đầu tàu, chú thợ xây và cô giáo. */
export function MenuArt() {
  return (
    <div className="relative aspect-[208/168]">
      <Piece box={MENU_BOX}>
        <circle cx="106" cy="66" r="96" fill="url(#thongnhat-halo)" opacity="0.6" />
        <g transform="translate(106 66) scale(0.54)">
          <SunRays tone="night" />
        </g>
        <Skyline x={0} y={112} s={0.34} fill="#2c559c" light="#ffe07a" />
        <Skyline x={140} y={112} s={0.36} fill="#2c559c" light="#ffe07a" />
        <path d="M0 114Q40 104 82 112T160 110 208 108V168H0z" fill="#2f8a7c" />
        <RoundTree x={16} y={124} s={0.4} />
        <RoundTree x={194} y={124} s={0.4} />
        <Palace x={104} y={122} s={0.46} />
      </Piece>
      <PlacedFlag scene={MENU_BOX} x={104.6} y={37.5} h={22} />
      <Piece box={MENU_BOX}>
        <path d="M0 122H208V168H0z" fill="#8a7078" />
        <path
          d={Array.from({ length: 15 }, (_, i) => `M${2 + i * 14} 123h7v4h-7z`).join('')}
          fill="#4c3444"
        />
        <path d="M0 124.500H208" stroke="#e6eefa" strokeWidth="2" />
      </Piece>
      <Place scene={MENU_BOX} box={ENGINE_BOX} x={104} y={125} s={0.4}>
        <Engine />
      </Place>
      <Piece box={MENU_BOX}>
        <path d="M0 140Q60 133 118 138T208 139V168H0z" fill="url(#thongnhat-menu-ground)" />
        <linearGradient id="thongnhat-menu-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#58b85c" />
          <stop offset="1" stopColor="#1d6a4c" />
        </linearGradient>
        <FlowerBed x={104} y={160} s={0.62} />
      </Piece>
      <PlacedWorker job="builder" scene={MENU_BOX} x={42} y={161} s={0.56} />
      <PlacedWorker job="teacher" scene={MENU_BOX} x={164} y={161} s={0.56} delay={-2.4} />
    </div>
  );
}
