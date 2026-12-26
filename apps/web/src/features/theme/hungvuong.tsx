import type { ReactNode } from 'react';
import { FallingLayer } from './FallingLayer';
import {
  DongSonBoat,
  Elephant,
  FLOCK_RATIO,
  Folk,
  type Holding,
  GiongRider,
  LacFlock,
  type Look,
  Palanquin,
  PlacedFolk,
  PlacedGreatDrum,
  PlacedMountainLord,
  PlacedWaterLord,
  RedManeHorse,
  Rooster,
} from './hungvuong-actors';
import {
  ArtDefs,
  BanhChung,
  DrumFace,
  FeastSign,
  FeatherFan,
  LacBird,
  MelonPatch,
  OfferingTable,
  Palm,
  PalmShadow,
  PlacedEggs,
  PlacedFestivalFlag,
  PlacedPalm,
  StiltHouse,
  TeaHill,
  TempleHill,
} from './hungvuong-art';
import {
  BOAT_BOX,
  drumStar,
  ELEPHANT_BOX,
  flagTeeth,
  FOLK_BOX,
  GIONG_BOX,
  HORSE_BOX,
  LAC_BOX,
  PALANQUIN_BOX,
  ROOSTER_BOX,
} from './hungvuong-shapes';
import { ArtDefs as FlagDefs, Cloud, FlowerBed, RoundTree } from './quockhanh-art';
import { type Box, Piece, Place, Slope } from './rig';
import { dots, svgImage } from './theme-images';
import type { BackdropProps, BackdropVariant } from './theme-types';
import { rays } from './trungthu-shapes';

/**
 * Trang trí theme Giỗ Tổ Hùng Vương: đền Hùng trên núi Nghĩa Lĩnh bên khúc sông có thuyền Đông Sơn, trên đường
 * hội là đoàn rước kiệu và đoàn sính lễ voi chín ngà, ngựa chín hồng mao, gà chín cựa. Quanh sân là các truyền
 * thuyết thời Hùng Vương do các bé hóa trang; trên trời có Thánh Gióng và đàn chim Lạc. Không vẽ Vua Hùng. Cảnh
 * vật nằm trong hungvuong-art.tsx, nhân vật trong hungvuong-actors.tsx, chuyển động trong hungvuong.css.
 */

type Speck = readonly [
  x: number,
  y: number,
  size: number,
  turn: number,
  kind: 'feather' | 'star' | 'flower',
];

/** Lông chim, ngôi sao trống đồng và hoa nhỏ rơi. */
function specks(size: number, colors: readonly [string, string, string], spots: readonly Speck[]) {
  const [feather, star, flower] = colors;
  return svgImage(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">${spots
      .map(([x, y, s, turn, kind]) => {
        const place = `transform="translate(${x} ${y}) rotate(${turn}) scale(${s})"`;
        if (kind === 'star') return `<path d="${drumStar(8, 9, 3.6)}" ${place} fill="${star}"/>`;
        if (kind === 'flower') {
          return `<g ${place}><path d="${rays(5, 1, 6)}" stroke="${flower}" stroke-width="6" stroke-linecap="round"/><circle r="2.200" fill="${star}"/></g>`;
        }
        return `<path d="M0 12V7Q-7 0 0-14 7 0 0 7z" ${place} fill="${feather}" stroke="${feather}" stroke-width="1.400" stroke-linecap="round"/>`;
      })
      .join('')}</svg>`,
  );
}

const falling = (colors: readonly [string, string, string]) => ({
  far: specks(260, colors, [
    [34, 44, 0.62, 20, 'star'],
    [156, 26, 0.66, -40, 'feather'],
    [216, 122, 0.6, 15, 'flower'],
    [96, 160, 0.62, 60, 'feather'],
    [180, 224, 0.58, 40, 'star'],
  ]),
  near: specks(420, colors, [
    [64, 84, 1, 34, 'feather'],
    [304, 50, 0.95, -12, 'star'],
    [366, 240, 0.9, -50, 'feather'],
    [172, 294, 0.95, 14, 'flower'],
    [48, 376, 0.9, 10, 'star'],
  ]),
});

const NIGHT_SPECKS = falling(['#ffe9c0', '#ffcc4a', '#ff9a86']);
const LIGHT_SPECKS = falling(['#d9a05c', '#f0ac1e', '#f0806c']);

const SPECK_OPACITY: Record<BackdropVariant, number> = {
  full: 0.4,
  quiet: 0.2,
  canvas: 0.5,
  page: 0.28,
};

const SCENE: Box = [0, 0, 2400, 240];
/** Hình ở hai bên cảnh: điện thoại không thấy nên bỏ hẳn cho nhẹ. */
const WIDE_ONLY = 'max-lg:hidden';
/** Núi lệch sang phải một chút để không nằm sau dòng chữ cuối trang đăng nhập. */
const HILL_X = 1318;
const LAYER = 'absolute inset-0 size-full overflow-visible';

type SceneTone = 'night' | 'day' | 'dim';
type Pair = readonly [string, string];

/** [trên, dưới] của từng lớp, từ xa tới gần. `dim` là phong nền tối phía sau màn thi. */
const SCENE_COLORS: Record<
  SceneTone,
  {
    far: Pair;
    ridge: Pair;
    hill: Pair;
    temple: string;
    tree: string;
    tea: Pair;
    river: Pair;
    glint: string;
    bank: string;
    road: Pair;
    mark: string;
    ground: Pair;
    lawn: string;
    yard: string;
  }
> = {
  night: {
    far: ['#b8703c', '#f0a858'],
    ridge: ['#7a7a48', '#5a7a4c'],
    hill: ['#5c9a4c', '#2c6c48'],
    temple: '#4a9a50',
    tree: '#2a6c48',
    tea: ['#6cb048', '#3f8640'],
    river: ['#6cc8cc', '#2f8a9c'],
    glint: '#e4fbf4',
    bank: '#d9a868',
    road: ['#e0ac70', '#b87c48'],
    mark: '#fff0cc',
    ground: ['#7cbc4c', '#2f7444'],
    lawn: '#98d05c',
    yard: '#f0cc94',
  },
  day: {
    far: ['#c4e4dc', '#e6f2de'],
    ridge: ['#a4d4b0', '#b8deb0'],
    hill: ['#98d488', '#a8dc90'],
    temple: '#74c468',
    tree: '#3f9a58',
    tea: ['#a4d860', '#6cb44c'],
    river: ['#8fe0ec', '#4fb4d4'],
    glint: '#ffffff',
    bank: '#f0d8a4',
    road: ['#f4d8a4', '#dcb074'],
    mark: '#fffaea',
    ground: ['#a8dc64', '#62aa4c'],
    lawn: '#c0ec7c',
    yard: '#f8e4b8',
  },
  dim: {
    far: ['#5e3416', '#583012'],
    ridge: ['#4c2a12', '#482810'],
    hill: ['#46260f', '#40220e'],
    temple: '#4e2c12',
    tree: '#3c200c',
    tea: ['#4a2810', '#40220d'],
    river: ['#5a3416', '#4a2a12'],
    glint: '#7a4c24',
    bank: '#54300f',
    road: ['#46270f', '#3a200c'],
    mark: '#6a4220',
    ground: ['#38200c', '#2c1808'],
    lawn: '#42260f',
    yard: '#4c2c12',
  },
};

const RIVER = 'M0 142Q300 137 600 140T1200 139 1800 140 2400 137V200H0z';
const ROAD = 'M0 172Q300 168 600 171T1200 170 1800 171 2400 168V240H0z';

/** Từ chân trời tới mặt sông: Sơn Tinh Thủy Tinh bên trái, đền Hùng ở giữa, đồi chè và nhà sàn bên phải. */
function Horizon({ tone }: { tone: SceneTone }) {
  const c = SCENE_COLORS[tone];
  const still = tone === 'dim';
  const dim = still ? '#7a4a20' : undefined;
  const palm = (x: number, y: number, s: number) =>
    still ? (
      <PalmShadow key={x} x={x} y={y} s={s} fill={c.tree} />
    ) : (
      <Palm key={x} x={x} y={y} s={s} />
    );
  return (
    <>
      <svg viewBox="0 0 2400 240" className={LAYER}>
        <Slope
          id={`hungvuong-far-${tone}`}
          colors={[...c.far]}
          d="M0 96Q120 44 220 80 300 26 390 74 470 40 560 88 740 112 860 78T1100 92 1340 70 1560 92 1760 58 1980 94 2180 52 2400 88V240H0z"
        />
        <Slope
          id={`hungvuong-ridge-${tone}`}
          colors={[...c.ridge]}
          d="M0 118C120 92 220 92 330 114S540 96 660 106 860 126 1000 116 1500 122 1600 112 1760 88 1880 102 2060 122 2160 110 2320 92 2400 100V240H0z"
        />
        <Slope
          id={`hungvuong-hill-${tone}`}
          colors={[...c.hill]}
          d="M0 134C120 120 220 122 330 132S560 122 660 126 860 136 1140 132 1500 134 1640 130 1860 132 1980 128 2280 120 2400 132V240H0z"
        />
        <TeaHill x={1716} y={144} s={0.86} colors={c.tea} />
        <TeaHill x={1900} y={146} s={0.7} colors={c.tea} />
        <TeaHill x={2330} y={146} s={0.96} colors={c.tea} />
        {[40, 780, 818, 1606, 1812, 2010, 2210, 2262].map((x, i) => (
          <RoundTree key={x} x={x} y={146} s={i % 2 ? 0.42 : 0.52} fill={c.tree} />
        ))}
        {[
          [70, 142, 0.42],
          [716, 142, 0.44],
          [750, 144, 0.34],
          [1640, 142, 0.4],
          [1990, 144, 0.46],
          [2190, 142, 0.38],
          [2384, 142, 0.44],
        ].map(([x = 0, y = 0, s = 1]) => palm(x, y, s))}
        <TempleHill x={HILL_X} y={144} s={0.84} fill={c.temple} tree={c.tree} dim={dim} />
        <StiltHouse x={940} y={146} s={0.62} dim={dim} />
      </svg>
      {!still && (
        <>
          <PlacedWaterLord scene={SCENE} x={336} y={146} s={0.72} className={WIDE_ONLY} />
          <PlacedMountainLord scene={SCENE} x={560} y={146} s={0.72} className={WIDE_ONLY} />
        </>
      )}
      <svg viewBox="0 0 2400 240" className={still ? LAYER : `${LAYER} ${WIDE_ONLY}`}>
        <StiltHouse x={2100} y={146} s={0.72} dim={dim} />
        <StiltHouse x={160} y={146} s={0.66} dim={dim} />
      </svg>
      <svg viewBox="0 0 2400 240" className={LAYER}>
        <Slope id={`hungvuong-river-${tone}`} colors={[...c.river]} d={RIVER} />
        <path
          d="M0 142Q300 137 600 140T1200 139 1800 140 2400 137"
          fill="none"
          stroke={c.bank}
          strokeWidth="4"
        />
        <path
          d="M60 152h60M190 160h44M330 150h70M520 158h56M690 151h48M840 160h66M1010 152h52M1190 161h60M1420 152h70M1600 160h50M1780 151h64M1960 159h52M2120 151h60M2290 159h56"
          stroke={c.glint}
          strokeWidth="2.200"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>
    </>
  );
}

/** Đường hội chạy dọc bờ sông. */
function Road({ tone }: { tone: SceneTone }) {
  const c = SCENE_COLORS[tone];
  return (
    <svg viewBox="0 0 2400 240" className={LAYER}>
      <Slope id={`hungvuong-road-${tone}`} colors={[...c.road]} d={ROAD} />
      <path
        d="M0 172Q300 168 600 171T1200 170 1800 171 2400 168"
        fill="none"
        stroke={c.mark}
        strokeWidth="3.600"
        strokeDasharray="16 5"
        opacity="0.8"
      />
    </svg>
  );
}

const boxRatio = ([, , w, h]: Box) => `${w} / ${h}`;

/** Đoàn rước, từ cuối tới đầu đoàn; `left` và `width` tính theo phần trăm bề ngang cả đoàn. */
const PARADE: readonly { left: number; look: Look; holds: Holding }[] = [
  { left: 0, look: 'xoan', holds: 'fan' },
  { left: 12, look: 'bearer', holds: 'parasol' },
  { left: 27, look: 'bearer', holds: 'carry' },
  { left: 57, look: 'bearer', holds: 'carry' },
  { left: 71, look: 'maiden', holds: 'lotus' },
  { left: 84, look: 'elder', holds: 'flag' },
];

const GIFTS: readonly { left: number; width: number; box: Box; art: ReactNode }[] = [
  { left: 0, width: 37, box: ELEPHANT_BOX, art: <Elephant /> },
  { left: 43, width: 31, box: HORSE_BOX, art: <RedManeHorse /> },
  { left: 80, width: 17, box: ROOSTER_BOX, art: <Rooster /> },
];

/** Đoàn rước kiệu đi sang phải; đi khuất thì đoàn sính lễ đi ngược lại. */
function Procession() {
  return (
    <div className="hungvuong-lane hungvuong-lane-road">
      <div className="hungvuong-parade">
        {PARADE.map(({ left, look, holds }, i) => (
          <div
            key={left}
            className="theme-beat quockhanh-bob absolute bottom-0 w-[13.500%]"
            style={{
              left: `${left}%`,
              aspectRatio: boxRatio(FOLK_BOX),
              animationDelay: `${i * -0.7}s`,
            }}
          >
            <Folk look={look} holds={holds} marching />
          </div>
        ))}
        <div
          className="absolute bottom-0 w-[33%]"
          style={{ left: '32.500%', aspectRatio: boxRatio(PALANQUIN_BOX) }}
        >
          <Palanquin />
        </div>
      </div>
      <div className="hungvuong-gifts">
        {GIFTS.map(({ left, width, box, art }) => (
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
  );
}

/** Thuyền đua trên khúc sông dưới chân núi. */
function River() {
  return (
    <div className="hungvuong-lane hungvuong-lane-river">
      <div className="hungvuong-boat-run" style={{ aspectRatio: boxRatio(BOAT_BOX) }}>
        <DongSonBoat />
      </div>
    </div>
  );
}

const GROUND =
  'M0 208Q150 200 330 206T700 203 1010 207 1290 203 1600 206 1900 202 2180 207 2400 203V240H0z';

/** Sân hội phía trước. */
function Ground({ tone }: { tone: SceneTone }) {
  const c = SCENE_COLORS[tone];
  return (
    <svg viewBox="0 0 2400 240" className={LAYER}>
      <Slope id={`hungvuong-ground-${tone}`} colors={[...c.ground]} d={GROUND} />
      <path
        d={Array.from({ length: 24 }, (_, i) => {
          const x = 30 + i * 102;
          const y = 216 + ((i * 7) % 3) * 6;
          return `M${x} ${y}q3-10 5 0 3-13 6 0 3-9 5 0z`;
        }).join('')}
        fill={c.lawn}
      />
      <path d="M1180 240Q1230 212 1260 206H1376Q1406 212 1456 240z" fill={c.yard} />
      <path d="M900 240Q930 220 960 214H1050Q1080 220 1110 240z" fill={c.yard} opacity="0.7" />
    </svg>
  );
}

/** Phần giữa nằm trong khung điện thoại nhìn thấy, và hai bên sân hội. */
function Yard() {
  const wide = { scene: SCENE, className: WIDE_ONLY } as const;
  return (
    <>
      <PlacedFolk look="xoan" holds="fan" scene={SCENE} x={872} y={231} s={0.74} />
      <PlacedGreatDrum scene={SCENE} x={990} y={232} s={0.72} />
      <PlacedEggs scene={SCENE} x={1140} y={234} s={0.72} />
      <svg viewBox="0 0 2400 240" className={LAYER}>
        <FeastSign x={HILL_X} y={234} s={0.74} />
        <OfferingTable x={1438} y={233} s={0.72} />
      </svg>
      <PlacedFolk look="langlieu" holds="cake" scene={SCENE} x={1500} y={232} s={0.76} delay={-2} />

      <PlacedPalm {...wide} x={50} y={214} s={0.8} />
      <PlacedPalm {...wide} x={404} y={212} s={0.72} delay={-4} />
      <PlacedPalm {...wide} x={762} y={212} s={0.74} delay={-8} />
      <PlacedPalm {...wide} x={1610} y={212} s={0.74} delay={-2} />
      <PlacedPalm {...wide} x={1960} y={212} s={0.78} delay={-6} />
      <PlacedPalm {...wide} x={2352} y={214} s={0.82} delay={-10} />
      {[
        [118, false],
        [596, true],
        [700, false],
        [1914, true],
        [2030, false],
        [2290, true],
      ].map(([x, flip], i) => (
        <PlacedFestivalFlag
          key={x as number}
          {...wide}
          x={x as number}
          y={216}
          s={0.72}
          flip={flip as boolean}
          delay={i * -1.1}
        />
      ))}
      <svg viewBox="0 0 2400 240" className={`${LAYER} ${WIDE_ONLY}`}>
        <FlowerBed x={176} y={232} s={0.7} />
        <FlowerBed x={640} y={234} s={0.7} />
        <FlowerBed x={2126} y={233} s={0.7} />
        <MelonPatch x={1866} y={233} s={0.8} />
        <OfferingTable x={534} y={233} s={0.72} />
      </svg>
      <PlacedFolk look="maiden" holds="lotus" {...wide} x={262} y={232} s={0.76} delay={-1} />
      <PlacedFolk look="warrior" holds="cheer" {...wide} x={338} y={233} s={0.76} delay={-2.6} />
      <PlacedFolk look="xoan" holds="fan" {...wide} x={456} y={233} s={0.76} delay={-0.6} />
      <PlacedFolk look="elder" holds="flag" {...wide} x={1660} y={232} s={0.76} delay={-1.8} />
      <PlacedFolk look="antiem" holds="slice" {...wide} x={1776} y={233} s={0.76} delay={-3.6} />
      <PlacedFolk look="warrior" holds="cheer" {...wide} x={2066} y={232} s={0.76} delay={-2.4} />
      <PlacedFolk look="maiden" holds="lotus" {...wide} x={2216} y={233} s={0.76} delay={-0.4} />
    </>
  );
}

/** Mặt trống đồng làm mặt trời, quay chậm sau đền Thượng. */
function Sun({ tone }: { tone: 'night' | 'day' }) {
  const box: Box = [-100, -100, 200, 200];
  return (
    <Place scene={SCENE} box={box} x={HILL_X} y={34} s={0.54}>
      {/* Quầng sáng nằm ngoài khung nên cần `overflow-visible` của Piece. */}
      <Piece box={box}>
        <circle r="210" fill="url(#hungvuong-halo)" opacity={tone === 'day' ? 0.5 : 0.7} />
      </Piece>
      <Piece box={box} pivot={[0, 0]} className="quockhanh-sun">
        <DrumFace tone={tone} />
      </Piece>
    </Place>
  );
}

/** Cảnh ở mép dưới, xếp từ xa tới gần: mặt trời, núi đền, sông và thuyền, đường hội, sân. */
function Scenery({ soft }: { soft: boolean }) {
  const tone = soft ? 'day' : 'night';
  return (
    <>
      <div className="hungvuong-scene">
        <Sun tone={tone} />
        <Horizon tone={tone} />
      </div>
      <River />
      <div className="hungvuong-scene">
        <Road tone={tone} />
      </div>
      <Procession />
      <div className="hungvuong-scene">
        <Ground tone={tone} />
        <Yard />
      </div>
    </>
  );
}

/** Cảnh tối đứng yên, dùng lúc đang thi. */
function DimScenery() {
  return (
    <div className="hungvuong-scene">
      <Horizon tone="dim" />
      <Road tone="dim" />
      <Ground tone="dim" />
    </div>
  );
}

const STARS = [
  dots('#fff4dc', [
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
      <Cloud fill={soft ? '#ffffff' : '#f0b878'} line={soft ? '#dcece4' : '#ffe0b0'} />
    </div>
  ));
}

/** Chạng vạng: nâu đồng phía trên, vàng cam sát chân trời. `still` dùng lúc đang thi. */
function NightSky({ still }: { still: boolean }) {
  return (
    <>
      <div className={`absolute inset-0 ${still ? 'hungvuong-dusk-still' : 'hungvuong-dusk'}`} />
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

/** Chim Lạc lẻ bay lượn quanh núi; `middle` chỉ có khi trời trống để không nằm sau chữ. */
const BIRDS = [
  { left: 90, up: 26, size: 62, delay: 0, middle: false, flip: true, color: 'gold' },
  { left: 5, up: 34, size: 56, delay: -8, middle: true, flip: false, color: 'white' },
  { left: 30, up: 14, size: 50, delay: -15, middle: true, flip: false, color: 'gold' },
  { left: 74, up: 44, size: 48, delay: -5, middle: true, flip: true, color: 'white' },
] as const;

function SkyLife({ openSky }: { openSky: boolean }) {
  return (
    <div className="absolute inset-x-0" style={{ bottom: 'calc(var(--hungvuong-h) * 1.05)' }}>
      {BIRDS.filter(({ middle }) => openSky || !middle).map(
        ({ left, up, size, delay, flip, color }) => (
          <div
            key={left}
            className="quockhanh-wander absolute"
            style={{
              left: `${left}%`,
              bottom: up,
              width: size,
              aspectRatio: boxRatio(LAC_BOX),
              animationDelay: `${delay}s`,
            }}
          >
            <div className={`absolute inset-0 ${flip ? '-scale-x-100' : ''}`}>
              <LacBird color={color} />
            </div>
          </div>
        ),
      )}
    </div>
  );
}

/** Thánh Gióng bay ngang, rồi tới đàn chim Lạc; mỗi lúc chỉ có một hình lớn trên trời. */
function SkyShow() {
  return (
    <div className="hungvuong-show">
      <div className="hungvuong-giong">
        <div
          className="theme-rock quockhanh-hover relative"
          style={{ aspectRatio: boxRatio(GIONG_BOX) }}
        >
          <GiongRider />
        </div>
      </div>
      <div className="hungvuong-flock">
        <div className="relative -scale-x-100" style={{ aspectRatio: FLOCK_RATIO }}>
          <LacFlock />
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
    <div className="hungvuong-sky absolute inset-0">
      <FlagDefs />
      <ArtDefs />
      {!light && <NightSky still={variant === 'quiet'} />}
      {variant === 'canvas' && <div className="hungvuong-day absolute inset-0" />}
      {variant === 'quiet' && <DimScenery />}
      {variant === 'canvas' && <Clouds soft />}
      {scene && <SkyLife openSky={openSky} />}
      {scene && openSky && <SkyShow />}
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

/** Dây treo dưới header: cờ hội năm màu xen mặt trống đồng; hai lớp đèn nháy lệch nhau. */
function feastRope(part: 'rope' | 'even' | 'odd') {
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
    `<g transform="translate(${x - 9} 9)"><path d="${flagTeeth(18, 3)}" fill="#2f7fd0"/><path d="M0 0h18v18H0z" fill="#2f7fd0"/><path d="M2 2h14v14H2z" fill="#3fa050"/><path d="M4 4h10v10H4z" fill="#fff6dc"/><path d="M5.500 5.500h7v7h-7z" fill="#ffcf2e"/><path d="M7.200 7.200h3.600v3.600H7.200z" fill="#e0301f"/></g>`;
  const drum = (x: number) =>
    `<g transform="translate(${x} 14)"><circle r="9.500" fill="#e8a03c"/><circle r="7.800" fill="#ffd870"/><path d="${drumStar(8, 6.6, 2.6)}" fill="#a8541c"/></g>`;
  const bulb = (x: number) => `<circle cx="${x}" cy="10" r="3" fill="#ff8a4c"/>`;
  return svgImage(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${ROPE_WIDTH}" height="32"><path d="M0 4Q40 13 80 4 120 13 160 4" fill="none" stroke="#d99a4c" stroke-width="2.200"/>${[0, 80, 160].map(drum).join('')}${flag(40)}${flag(120)}${[20, 60, 100, 140].map(bulb).join('')}</svg>`,
  );
}

const ROPES = { rope: feastRope('rope'), even: feastRope('even'), odd: feastRope('odd') };

/** Mặt nước thấp ở chân header, thuyền nhỏ bơi phía trên. */
const HEADER_WAVES = svgImage(
  '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="12"><path d="M0 6Q6 0 12 6T24 6 36 6 48 6V12H0z" fill="#3a9aa8"/><path d="M0 6Q6 0 12 6T24 6 36 6 48 6" fill="none" stroke="#b8f0ec" stroke-width="1.800"/></svg>',
);

/** Dây cờ hội treo dưới header; thuyền Đông Sơn nhỏ thỉnh thoảng bơi ngang phía sau chữ. */
export function HeaderTrim() {
  const layer = 'absolute inset-0 bg-repeat-x';
  return (
    <>
      <FlagDefs />
      <ArtDefs />
      <div className="hungvuong-strip absolute inset-y-0 right-72 left-44 -z-10 overflow-hidden mask-x-from-95% max-sm:hidden">
        <div className="hungvuong-mini" style={{ aspectRatio: boxRatio(BOAT_BOX) }}>
          <DongSonBoat />
        </div>
        <div className="hungvuong-waves" style={{ backgroundImage: HEADER_WAVES }} />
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

/** Mũ lông chim đội lệch trên chữ "O" của tên ứng dụng. */
export function LogoMark() {
  return (
    <svg
      viewBox="-40 -48 80 60"
      className="absolute -top-[0.34em] -left-[0.22em] w-[1.1em] -rotate-[14deg] overflow-visible"
    >
      <FeatherFan
        colors={['#fff6e0', '#e8483a', '#ffc93c', '#fff6e0', '#ffc93c', '#e8483a', '#fff6e0']}
      />
      <path
        d="M-22 1Q0-10 22 1L21 9Q0-1-21 9z"
        fill="#ffc93c"
        stroke="#a8541c"
        strokeWidth="1.400"
      />
      <circle cy="-1.500" r="4" fill="#e0301f" />
    </svg>
  );
}

const MENU_BOX: Box = [0, 0, 208, 168];

/** Góc dưới của menu quản lý: đền Hùng trước mặt trống đồng, bọc trứng, Lang Liêu và cô gái Văn Lang. */
export function MenuArt() {
  return (
    <div className="relative aspect-[208/168]">
      <Piece box={MENU_BOX}>
        <circle cx="104" cy="46" r="96" fill="url(#hungvuong-halo)" opacity="0.6" />
        <g transform="translate(104 42) scale(0.36)">
          <DrumFace tone="night" />
        </g>
        <path d="M0 112Q40 98 82 108T160 104 208 100V168H0z" fill="#4f7a48" />
        <TempleHill x={104} y={126} s={0.56} fill="#4a9a50" tree="#2a6c48" />
        <path d="M0 126Q60 120 118 125T208 123V168H0z" fill="url(#hungvuong-menu-ground)" />
        <linearGradient id="hungvuong-menu-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7cbc4c" />
          <stop offset="1" stopColor="#2f7444" />
        </linearGradient>
        <path d="M86 168L97 124H111L124 168z" fill="#f0cc94" />
        <BanhChung x={62} y={160} s={0.6} />
      </Piece>
      <PlacedEggs scene={MENU_BOX} x={108} y={162} s={0.44} />
      <PlacedFolk look="langlieu" holds="cake" scene={MENU_BOX} x={34} y={161} s={0.56} />
      <PlacedFolk
        look="maiden"
        holds="lotus"
        scene={MENU_BOX}
        x={172}
        y={161}
        s={0.56}
        delay={-2.4}
      />
    </div>
  );
}
