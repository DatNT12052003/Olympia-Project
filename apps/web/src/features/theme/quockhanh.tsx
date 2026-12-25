import type { CSSProperties } from 'react';
import { FallingLayer } from './FallingLayer';
import {
  Float,
  FlagCopter,
  type Holding,
  JetSquad,
  Kid,
  type KidLook,
  Parachutist,
  PlacedBigDrum,
  PlacedDad,
  PlacedKid,
} from './quockhanh-actors';
import {
  ArtDefs,
  Balloon,
  CableBridge,
  Cloud,
  ConeHat,
  Dove,
  DrumSun,
  Firework,
  FlagTower,
  FlowerBed,
  IceCreamCart,
  LampPost,
  LotusPond,
  Market,
  PillarPagoda,
  PlacedFlag,
  RoundTree,
  Skyline,
  StarPavilion,
  TurtleTower,
} from './quockhanh-art';
import {
  COPTER_BOX,
  DIVER_BOX,
  DOVE_BOX,
  FLAG,
  flagStar,
  FLOAT_BOX,
  JETS_BOX,
  KID_BOX,
} from './quockhanh-shapes';
import { type Box, Piece, Place, Slope } from './rig';
import { dots, svgImage } from './theme-images';
import type { BackdropProps, BackdropVariant } from './theme-types';

/**
 * Trang trí theme Quốc khánh: cột cờ trước vầng mặt trời trống đồng; trên đại lộ đội trống kèn và xe hoa
 * thay nhau diễu hành; dưới quảng trường các bé mặc áo cờ và trang phục nhiều vùng miền; trên trời có phi
 * đội kéo khói, trực thăng kéo cờ và pháo hoa hình sao. Quốc kỳ luôn đúng tỉ lệ, không bao giờ nằm trong
 * các hạt rơi. Cảnh vật nằm trong quockhanh-art.tsx, nhân vật trong quockhanh-actors.tsx, chuyển động trong
 * quockhanh.css.
 */

type Speck = readonly [
  x: number,
  y: number,
  size: number,
  turn: number,
  kind: 'star' | 'petal' | 'ribbon',
];

/** Sao vàng, cánh sen và giấy màu rơi. */
function specks(size: number, colors: readonly [string, string, string], spots: readonly Speck[]) {
  const [gold, petal, ribbon] = colors;
  return svgImage(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">${spots
      .map(([x, y, s, turn, kind]) => {
        const place = `transform="translate(${x} ${y}) rotate(${turn}) scale(${s})"`;
        if (kind === 'star') return `<path d="${flagStar(8)}" ${place} fill="${gold}"/>`;
        if (kind === 'petal') {
          return `<path d="M0-9Q8-2 0 9-8-2 0-9z" ${place} fill="${petal}"/>`;
        }
        return `<path d="M-9-2q4.500-6 9 0t9 0" ${place} fill="none" stroke="${ribbon}" stroke-width="3" stroke-linecap="round"/>`;
      })
      .join('')}</svg>`,
  );
}

const falling = (colors: readonly [string, string, string]) => ({
  far: specks(260, colors, [
    [34, 44, 0.62, 20, 'star'],
    [156, 26, 0.66, -30, 'petal'],
    [216, 122, 0.6, 65, 'ribbon'],
    [96, 160, 0.6, 10, 'star'],
    [180, 224, 0.62, 40, 'petal'],
  ]),
  near: specks(420, colors, [
    [64, 84, 1, 24, 'petal'],
    [304, 50, 1, -12, 'star'],
    [366, 240, 1, -40, 'ribbon'],
    [172, 294, 1, 14, 'star'],
    [48, 376, 0.95, 70, 'petal'],
  ]),
});

const NIGHT_SPECKS = falling(['#ffe14a', '#ffb0c8', '#ffa04a']);
const LIGHT_SPECKS = falling(['#f7b500', '#f78fb0', '#ee4a3c']);

const SPECK_OPACITY: Record<BackdropVariant, number> = {
  full: 0.42,
  quiet: 0.2,
  canvas: 0.5,
  page: 0.28,
};

const SCENE: Box = [0, 0, 2400, 240];
/** Hình ở hai bên cảnh: điện thoại không thấy nên bỏ hẳn cho nhẹ. */
const WIDE_ONLY = 'max-lg:hidden';
/** Cột cờ lệch sang phải một chút để không nằm sau dòng chữ cuối trang đăng nhập. */
const TOWER_X = 1330;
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
    crowd: [string, string];
    road: Pair;
    curb: string;
    ground: Pair;
    lawn: string;
    plaza: string;
  }
> = {
  night: {
    far: ['#b2342f', '#e2713a'],
    city: { wall: '#7a1524', light: '#ffd45c' },
    hill: ['#8f2030', '#6c1628'],
    grove: '#5a1224',
    crowd: ['#4c0f20', '#6c1a2a'],
    road: ['#d98a5c', '#9c4c3c'],
    curb: '#ffe0a0',
    ground: ['#58a24e', '#1f5a3c'],
    lawn: '#74bd58',
    plaza: '#e0a070',
  },
  day: {
    far: ['#b4dfd2', '#d3efdd'],
    city: { wall: '#8dbfdc', light: '#f4fbff' },
    hill: ['#8ed09a', '#a9dcae'],
    grove: '#62b37a',
    crowd: ['#4f8fb4', '#6faccb'],
    road: ['#e9d9c2', '#cdb596'],
    curb: '#ffffff',
    ground: ['#a4d964', '#62aa4c'],
    lawn: '#bce87c',
    plaza: '#f2dcb4',
  },
  dim: {
    far: ['#6e1a16', '#641512'],
    city: { wall: '#4c0b10', light: '#8f3a24' },
    hill: ['#480a10', '#42090e'],
    grove: '#3a070c',
    crowd: ['#3a070c', '#3a070c'],
    road: ['#5c1614', '#4a0f10'],
    curb: '#7a2a20',
    ground: ['#3c0a0e', '#2c0609'],
    lawn: '#460d10',
    plaza: '#4c1212',
  },
};

/** Người xem đứng hai bên đường, chỉ vẽ bóng; cứ vài người lại có một lá cờ nhỏ. */
const crowd = (offset: number) =>
  Array.from({ length: 63 }, (_, i) => {
    const x = offset + i * 38 + ((i * 7) % 5) * 3;
    const y = 148 - ((i * 5) % 4);
    return `M${x - 6.5} ${y + 14}V${y + 3}q0-6 6.500-6t6.500 6V${y + 14}zM${x - 5.2} ${y - 8}a5.200 5.200 0 1 0 10.400 0a5.200 5.200 0 1 0-10.400 0z`;
  }).join('');

const CROWD_FLAGS = Array.from({ length: 24 }, (_, i) => 48 + i * 101 + ((i * 7) % 4) * 6);

/** Chân trời: thành phố, hồ, cầu, đồi cây và cột cờ. Phần đứng yên phía sau đoàn diễu hành. */
function Horizon({ tone }: { tone: SceneTone }) {
  const c = SCENE_COLORS[tone];
  const dim = tone === 'dim' ? '#5e1512' : undefined;
  return (
    <>
      <svg viewBox="0 0 2400 240" className={LAYER}>
        <Slope
          id={`quockhanh-far-${tone}`}
          colors={c.far}
          d="M0 116Q120 74 260 106T520 88 760 116 1040 96 1240 120 1500 112 1760 82 2000 112 2220 86 2400 104V240H0z"
        />
        {[
          [40, 0.62],
          [700, 0.7],
          [930, 0.56],
          [1392, 0.68],
          [1880, 0.6],
          [2230, 0.72],
        ].map(([x = 0, s]) => (
          <Skyline key={x} x={x} y={132} s={s} fill={c.city.wall} light={c.city.light} />
        ))}
        <CableBridge x={1716} y={130} s={0.74} line={c.city.wall} />
        <Slope
          id={`quockhanh-hill-${tone}`}
          colors={c.hill}
          d="M0 140Q160 122 330 138T640 140 940 132 1140 138Q1310 124 1480 138T1860 140 2130 126 2400 138V240H0z"
        />
        <TurtleTower x={560} y={136} s={0.8} fill={c.city.wall} light={c.city.light} />
        {[
          20, 70, 330, 380, 450, 640, 690, 860, 905, 950, 1040, 1350, 1400, 1470, 1530, 1600, 1880,
          1930, 2130, 2320, 2370,
        ].map((x, i) => (
          <RoundTree key={x} x={x} y={150} s={i % 3 ? 0.42 : 0.54} fill={c.grove} />
        ))}
        <path d={crowd(2)} fill={c.crowd[1]} />
        {tone !== 'dim' && (
          <g>
            {CROWD_FLAGS.map((x) => (
              <g key={x} transform={`translate(${x} 142)`}>
                <path d="M0 6V-19" stroke="#c98a4c" strokeWidth="1.800" />
                <path d="M0-19q5-2.500 9 0t9-.5V-7q-5 2-9 .5T0-7z" fill={FLAG.red} />
                <path d={flagStar(4, 9, -13)} fill={FLAG.star} />
              </g>
            ))}
          </g>
        )}
        <path d={crowd(20)} transform="translate(0 6)" fill={c.crowd[0]} />
        <Slope
          id={`quockhanh-road-${tone}`}
          colors={c.road}
          d="M0 154Q300 150 600 153T1200 152 1800 153 2400 151V240H0z"
        />
        <path
          d="M0 156Q300 152 600 155T1200 154 1800 155 2400 153"
          fill="none"
          stroke={c.curb}
          strokeWidth="4"
          opacity="0.7"
        />
        <path
          d="M0 178H2400"
          stroke={c.curb}
          strokeWidth="3"
          strokeDasharray="34 26"
          opacity="0.6"
        />
      </svg>
      <svg viewBox="0 0 2400 240" className={LAYER}>
        <FlagTower x={TOWER_X} y={156} s={0.78} dim={dim} />
      </svg>
      <PlacedFlag
        scene={SCENE}
        x={TOWER_X + 1}
        y={-9}
        h={40}
        still={tone === 'dim'}
        className={tone === 'dim' ? 'opacity-45' : ''}
      />
    </>
  );
}

const boxRatio = ([, , w, h]: Box) => `${w} / ${h}`;

const BAND: readonly Holding[] = ['drum', 'horn', 'drum', 'horn', 'banner'];
const GUESTS: readonly (readonly [KidLook, Holding])[] = [
  ['baba', 'lotus'],
  ['highland', 'gong'],
  ['hmong', 'umbrella'],
];

/** % bề ngang một tốp (2,3 lần chiều cao cảnh, xem `quockhanh-parade`). */
const MARCHER = 10.6;

function Marcher({
  look,
  holds,
  left,
  beat,
  width = MARCHER,
}: {
  look: KidLook;
  holds: Holding;
  left: number;
  beat: number;
  width?: number;
}) {
  return (
    <div
      className="theme-beat quockhanh-bob absolute bottom-0"
      style={{
        left: `${left}%`,
        width: `${width}%`,
        aspectRatio: boxRatio(KID_BOX),
        animationDelay: `${beat * -0.3}s`,
      }}
    >
      <Kid look={look} holds={holds} marching />
    </div>
  );
}

/** Đội trống kèn đi trước; khi đội đi hết thì tới xe hoa và các bạn nhỏ nhiều vùng miền. */
function Parade() {
  return (
    <div className="quockhanh-lane">
      <div className="quockhanh-parade">
        {BAND.map((holds, i) => (
          <Marcher
            key={i}
            look="pioneer"
            holds={holds}
            left={6 + i * 18 + (i === 4 ? 6 : 0)}
            beat={i % 2}
          />
        ))}
      </div>
      <div className="quockhanh-parade quockhanh-parade-late">
        {GUESTS.map(([look, holds], i) => (
          <Marcher key={look} look={look} holds={holds} left={1 + i * 14.5} beat={i % 2} />
        ))}
        <div
          className="theme-beat quockhanh-roll absolute bottom-0 left-[46%] w-[54%]"
          style={{ aspectRatio: boxRatio(FLOAT_BOX) }}
        >
          <Float />
        </div>
      </div>
    </div>
  );
}

const GROUND =
  'M0 204Q150 196 330 202T700 199 1010 203 1290 199 1600 202 1900 198 2180 203 2400 199V240H0z';

/** Quảng trường với các ô cỏ. */
function Ground({ tone }: { tone: SceneTone }) {
  const c = SCENE_COLORS[tone];
  return (
    <svg viewBox="0 0 2400 240" className={LAYER}>
      <Slope id={`quockhanh-ground-${tone}`} colors={c.ground} d={GROUND} />
      <path
        d={Array.from({ length: 14 }, (_, i) => {
          const x = 40 + i * 176;
          const lean = (x + 60 - 1200) * 0.05;
          return `M${x} 212H${x + 120}L${x + 120 + lean} 236H${x + lean}z`;
        }).join('')}
        fill={c.lawn}
        opacity="0.45"
      />
      <path d="M1282 240L1302 202H1358L1378 240z" fill={c.plaza} />
      <path d="M150 240Q190 212 218 206H292Q322 214 356 240z" fill={c.plaza} opacity="0.85" />
      <path d="M1930 240Q1964 212 1996 205H2104Q2134 214 2166 240z" fill={c.plaza} opacity="0.85" />
    </svg>
  );
}

/** Phần giữa nằm trong khung điện thoại nhìn thấy, và hai bên quảng trường. */
function Square() {
  return (
    <>
      <svg viewBox="0 0 2400 240" className={LAYER}>
        <LampPost x={1050} y={214} s={0.72} />
        <LampPost x={1268} y={214} s={0.72} />
        <LampPost x={1392} y={214} s={0.72} />
        <FlowerBed x={1050} y={232} s={0.7} />
        <FlowerBed x={1254} y={234} s={0.62} />
        <FlowerBed x={1406} y={234} s={0.62} />
      </svg>
      <PlacedKid look="tee" holds="balloons" scene={SCENE} x={872} y={230} s={0.76} />
      <PlacedBigDrum scene={SCENE} x={968} y={233} s={0.7} />
      <PlacedDad scene={SCENE} x={1122} y={234} s={0.66} />
      <PlacedKid
        look="hmong"
        holds="umbrella"
        scene={SCENE}
        x={1200}
        y={233}
        s={0.78}
        delay={-2.1}
      />
      <PlacedKid look="veteran" holds="salute" scene={SCENE} x={1460} y={232} s={0.84} delay={-4} />
      <PlacedKid look="tee" holds="flag" scene={SCENE} x={1522} y={234} s={0.66} delay={-1.2} />

      <svg viewBox="0 0 2400 240" className={`${LAYER} ${WIDE_ONLY}`}>
        <RoundTree x={62} y={212} s={0.94} />
        <StarPavilion x={254} y={212} s={0.92} />
        <RoundTree x={436} y={208} s={0.8} />
        <LotusPond x={612} y={218} s={0.9} w={122} />
        <PillarPagoda x={612} y={212} s={0.92} />
        <LampPost x={782} y={212} s={0.72} />
        <LampPost x={1600} y={212} s={0.72} />
        <FlowerBed x={782} y={230} s={0.7} />
        <FlowerBed x={1600} y={230} s={0.7} />
        <IceCreamCart x={1744} y={226} s={0.78} />
        <RoundTree x={1886} y={208} s={0.8} />
        <Market x={2048} y={212} s={0.9} />
        <RoundTree x={2372} y={210} s={0.94} />
        <FlowerBed x={138} y={228} s={0.74} />
        <FlowerBed x={2186} y={230} s={0.74} />
      </svg>
      <PlacedKid
        look="aodai"
        holds="lotus"
        scene={SCENE}
        x={372}
        y={230}
        s={0.76}
        delay={-3}
        className={WIDE_ONLY}
      />
      <PlacedKid
        look="pioneer"
        holds="flag"
        scene={SCENE}
        x={456}
        y={232}
        s={0.7}
        delay={-1.6}
        className={WIDE_ONLY}
      />
      <PlacedKid
        look="soldier"
        holds="salute"
        scene={SCENE}
        x={1660}
        y={230}
        s={0.8}
        delay={-2.7}
        className={WIDE_ONLY}
      />
      <PlacedKid
        look="tee"
        holds="flag"
        scene={SCENE}
        x={1826}
        y={232}
        s={0.68}
        delay={-4.4}
        className={WIDE_ONLY}
      />
      <PlacedKid
        look="baba"
        holds="lotus"
        scene={SCENE}
        x={2242}
        y={230}
        s={0.74}
        delay={-0.8}
        className={WIDE_ONLY}
      />
      <PlacedKid
        look="highland"
        holds="gong"
        scene={SCENE}
        x={2312}
        y={232}
        s={0.76}
        delay={-3.6}
        className={WIDE_ONLY}
      />
    </>
  );
}

/** Mặt trời trống đồng quay chậm sau cột cờ. */
function Sun({ tone }: { tone: 'night' | 'day' }) {
  const box: Box = [-100, -100, 200, 200];
  return (
    <Place scene={SCENE} box={box} x={TOWER_X} y={78} s={0.8}>
      {/* Quầng sáng nằm ngoài khung nên cần `overflow-visible` của Piece. */}
      <Piece box={box}>
        <circle r="200" fill="url(#quockhanh-halo)" opacity={tone === 'day' ? 0.5 : 0.7} />
      </Piece>
      <Piece box={box} pivot={[0, 0]} className="quockhanh-sun">
        <DrumSun tone={tone} />
      </Piece>
    </Place>
  );
}

/**
 * Quảng trường ở mép dưới, xếp từ xa tới gần: mặt trời, thành phố và cột cờ, đoàn diễu hành, sân cỏ. Phần
 * sáng nằm gọn trong chiều cao của ThemeSceneSpace.
 */
function Scenery({ soft }: { soft: boolean }) {
  const tone = soft ? 'day' : 'night';
  return (
    <>
      <div className="quockhanh-scene">
        <Sun tone={tone} />
        <Horizon tone={tone} />
      </div>
      <Parade />
      <div className="quockhanh-scene">
        <Ground tone={tone} />
        <Square />
      </div>
    </>
  );
}

/** Quảng trường tối đứng yên, dùng lúc đang thi. */
function DimScenery() {
  return (
    <div className="quockhanh-scene">
      <Horizon tone="dim" />
      <Ground tone="dim" />
    </div>
  );
}

const STARS = [
  dots('#ffe9c8', [
    [30, 40, 1],
    [170, 90, 0.8],
    [250, 30, 1.2],
    [90, 170, 0.8],
    [300, 200, 1],
  ]),
  dots('#ffe27a', [
    [70, 100, 1.1],
    [220, 150, 1.2],
    [130, 20, 0.9],
    [320, 90, 0.8],
  ]),
];

/** Mây trôi rất chậm, ở nửa dưới bầu trời để không nằm sau tiêu đề và đoạn chữ đầu trang. */
const CLOUDS = [
  { left: 5, top: 50, size: 190, wide: true },
  { left: 60, top: 46, size: 150, wide: true },
  { left: 80, top: 60, size: 210, wide: true },
  { left: 26, top: 62, size: 130, wide: false },
] as const;

function Clouds({ soft }: { soft: boolean }) {
  return CLOUDS.map(({ left, top, size, wide }, i) => (
    <div
      key={left}
      className={`quockhanh-cloud absolute ${wide ? WIDE_ONLY : ''} ${soft ? 'opacity-90' : 'opacity-30'}`}
      style={{ left: `${left}%`, top: `${top}%`, width: size, animationDelay: `${i * -11}s` }}
    >
      <Cloud fill={soft ? '#ffffff' : '#e8705c'} line={soft ? '#d5ebf7' : '#ffb09a'} />
    </div>
  ));
}

/**
 * Pháo hoa: `left`/`top` theo % của nền, `delay` giãn đều để lúc nào cũng có một chùm đang nở. Nở sát
 * hai mép hoặc ở nửa dưới bầu trời, vì chữ của trang luôn bắt đầu từ góc trên bên trái.
 */
const FIREWORKS = [
  { left: 24, top: 60, size: 1, delay: 0, colors: ['#ffe14a', '#ff9a6a'], wide: false },
  { left: 91, top: 20, size: 0.8, delay: -9.6, colors: ['#ffb0c8', '#ffe14a'], wide: false },
  { left: 70, top: 56, size: 0.86, delay: -7.2, colors: ['#ffffff', '#ffe14a'], wide: false },
  { left: 90, top: 48, size: 1, delay: -4.8, colors: ['#ffc04a', '#ffe98a'], wide: true },
  { left: 7, top: 62, size: 0.8, delay: -2.4, colors: ['#ffd9a0', '#ff9ab8'], wide: true },
] as const;

/** Đêm hội đỏ, sáng vàng ở chân trời. `still`: đứng yên và không có pháo hoa, dùng lúc đang thi. */
function NightSky({ still }: { still: boolean }) {
  return (
    <>
      <div className={`absolute inset-0 ${still ? 'quockhanh-dusk-still' : 'quockhanh-dusk'}`} />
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
      {!still &&
        FIREWORKS.map(({ left, top, size, delay, colors, wide }) => (
          <div
            key={delay}
            className={`quockhanh-firework ${wide ? WIDE_ONLY : ''}`}
            style={{ left: `${left}%`, top: `${top}%`, '--size': size } as CSSProperties}
          >
            <Firework colors={colors} delay={delay} />
          </div>
        ))}
    </>
  );
}

/** Chim bồ câu; `middle` là chim ở giữa, chỉ có khi trời trống để không nằm sau chữ. */
const DOVES = [
  { left: 91, up: 16, size: 54, delay: 0, middle: false, flip: false },
  { left: 82, up: 62, size: 40, delay: -9, middle: false, flip: false },
  { left: 5, up: 30, size: 46, delay: -15, middle: true, flip: true },
  { left: 30, up: 10, size: 36, delay: -4, middle: true, flip: true },
  { left: 66, up: 46, size: 44, delay: -19, middle: true, flip: false },
] as const;

function Doves({ openSky }: { openSky: boolean }) {
  return (
    <div className="absolute inset-x-0" style={{ bottom: 'calc(var(--quockhanh-h) * 1.05)' }}>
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

const LOOSE_BALLOONS = [
  { left: 16, size: 24, tone: 'red', delay: 0, wide: false },
  { left: 40, size: 20, tone: 'gold', delay: -14, wide: true },
  { left: 62, size: 22, tone: 'blue', delay: -27, wide: false },
  { left: 76, size: 26, tone: 'red', delay: -8, wide: true },
  { left: 95, size: 20, tone: 'pink', delay: -20, wide: true },
] as const;

/** Bong bóng tuột tay bay lên từ quảng trường. */
function LooseBalloons() {
  return LOOSE_BALLOONS.map(({ left, size, tone, delay, wide }) => (
    <svg
      key={left}
      viewBox="-18 -22 36 76"
      className={`quockhanh-balloon overflow-visible ${wide ? WIDE_ONLY : ''}`}
      style={{
        left: `${left}%`,
        bottom: 'calc(var(--quockhanh-h) * 0.9)',
        width: size,
        animationDelay: `${delay}s`,
      }}
    >
      <path d="M0 20Q6 32 0 40T2 54" fill="none" stroke="#fff6e0" strokeWidth="1.600" />
      <Balloon x={0} y={0} tone={tone} star={tone === 'red'} />
    </svg>
  ));
}

/** Phi đội bay sang phải thả một bé nhảy dù; sau đó trực thăng kéo lá cờ lớn bay về. */
function Flypast() {
  return (
    <div className="absolute inset-x-0 bottom-[204px] h-0 sm:bottom-[430px]">
      <div className="quockhanh-diver absolute top-[30px] left-[74cqw] w-12 sm:top-[110px] sm:w-24">
        <div
          className="theme-rock quockhanh-swing relative origin-top"
          style={{ aspectRatio: boxRatio(DIVER_BOX) }}
        >
          <Parachutist />
        </div>
      </div>
      <div className="quockhanh-jets">
        <div className="relative" style={{ aspectRatio: boxRatio(JETS_BOX) }}>
          <JetSquad />
        </div>
      </div>
      <div className="quockhanh-copter">
        <div
          className="theme-rock quockhanh-hover relative"
          style={{ aspectRatio: boxRatio(COPTER_BOX) }}
        >
          <FlagCopter />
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
    <div className="quockhanh-sky absolute inset-0">
      <ArtDefs />
      {!light && <NightSky still={variant === 'quiet'} />}
      {variant === 'canvas' && <div className="quockhanh-day absolute inset-0" />}
      {variant === 'quiet' && <DimScenery />}
      {variant === 'canvas' && <Clouds soft />}
      {scene && <LooseBalloons />}
      {scene && <Doves openSky={openSky} />}
      {scene && openSky && <Flypast />}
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

/** Dây cờ dưới header: cờ Tổ quốc xen cờ đuôi nheo ngũ sắc; hai lớp đèn nháy lệch nhau. */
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
  const pennant = (x: number, fill: string, y = 9) =>
    `<path d="M${x - 9} ${y}H${x + 9}L${x} ${y + 17}z" fill="${fill}"/>`;
  const bulb = (x: number) => `<circle cx="${x}" cy="10" r="3" fill="#ffc21f"/>`;
  return svgImage(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${ROPE_WIDTH}" height="32"><path d="M0 4Q40 13 80 4 120 13 160 4" fill="none" stroke="#c98a4c" stroke-width="2.200"/>${pennant(0, '#ffcf2e', 5)}${pennant(160, '#ffcf2e', 5)}${pennant(80, '#3aa6de', 5)}${flag(40)}${flag(120)}${[20, 60, 100, 140].map(bulb).join('')}</svg>`,
  );
}

const ROPES = { rope: flagRope('rope'), even: flagRope('even'), odd: flagRope('odd') };

/** Hồ sen thấp ở chân header, đội trống đi phía trên. */
const HEADER_BANK = svgImage(
  '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="14"><path d="M0 9Q12 6.500 24 9T48 9 72 9 96 9V14H0z" fill="#2f8a5a"/><path d="M0 9Q12 6.500 24 9T48 9 72 9 96 9" fill="none" stroke="#7ed07a" stroke-width="1.500"/><g fill="#ff9dbd"><path d="M22 9q-7-1-7-5 4 0 6 3 0-4 1-6 1 2 1 6 2-3 6-3 0 4-7 5z"/><path d="M70 10q-5-1-5-4 3 0 4 2 0-3 1-4.500 1 1.500 1 4.500 1-2 4-2 0 3-5 4z"/></g><path d="M38 11q6-3 12 0-6 3-12 0zM84 11.500q4-2 8 0-4 2-8 0z" fill="#7ed07a"/></svg>',
);

/** Dây cờ treo dưới header; đội trống thỉnh thoảng đi ngang phía sau chữ. */
export function HeaderTrim() {
  const layer = 'absolute inset-0 bg-repeat-x';
  return (
    <>
      <ArtDefs />
      <div className="quockhanh-strip absolute inset-y-0 right-72 left-44 -z-10 overflow-hidden mask-x-from-95% max-sm:hidden">
        <div className="quockhanh-mini">
          {(['drum', 'horn', 'flag'] as const).map((holds, i) => (
            <Marcher
              key={holds}
              look="pioneer"
              holds={holds}
              left={i * 34}
              width={22}
              beat={i % 2}
            />
          ))}
        </div>
        <div className="quockhanh-bank" style={{ backgroundImage: HEADER_BANK }} />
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

/** Nón lá đội lệch trên chữ "O" của tên ứng dụng. */
export function LogoMark() {
  return (
    <svg
      viewBox="-40 -36 80 46"
      className="absolute -top-[0.3em] -left-[0.34em] w-[1.36em] -rotate-[16deg] overflow-visible"
    >
      <ConeHat />
      <path d={flagStar(6.5, 0, -12)} fill="#e8281f" />
    </svg>
  );
}

const MENU_BOX: Box = [0, 0, 208, 168];

/** Góc dưới của menu quản lý: cột cờ trước mặt trời trống đồng, hai bé vẫy cờ, chim bồ câu bay. */
export function MenuArt() {
  return (
    <div className="relative aspect-[208/168]">
      <Piece box={MENU_BOX}>
        <circle cx="112" cy="70" r="96" fill="url(#quockhanh-halo)" opacity="0.6" />
        <g transform="translate(112 70) scale(0.54)">
          <DrumSun tone="night" />
        </g>
        <Skyline x={2} y={128} s={0.4} fill="#7a1524" light="#ffd45c" />
        <Skyline x={136} y={128} s={0.42} fill="#7a1524" light="#ffd45c" />
        <path d="M0 128Q40 118 82 126T160 124 208 122V168H0z" fill="#8f2030" />
        <RoundTree x={24} y={142} s={0.42} />
        <RoundTree x={188} y={142} s={0.46} />
        <FlagTower x={108} y={146} s={0.62} />
      </Piece>
      <PlacedFlag scene={MENU_BOX} x={109} y={14.5} h={34} />
      <Piece box={MENU_BOX}>
        <path d="M0 146Q60 138 118 144T208 146V168H0z" fill="url(#quockhanh-menu-ground)" />
        <linearGradient id="quockhanh-menu-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#58a24e" />
          <stop offset="1" stopColor="#1f5a3c" />
        </linearGradient>
        <FlowerBed x={108} y={161} s={0.6} />
      </Piece>
      <PlacedKid look="tee" holds="flag" scene={MENU_BOX} x={50} y={161} s={0.54} />
      <PlacedKid
        look="aodai"
        holds="lotus"
        scene={MENU_BOX}
        x={160}
        y={161}
        s={0.54}
        delay={-2.4}
      />
      <Place scene={MENU_BOX} box={DOVE_BOX} x={44} y={52} s={0.42} className="quockhanh-wander">
        <Dove />
      </Place>
    </div>
  );
}
