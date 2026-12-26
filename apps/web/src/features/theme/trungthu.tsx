import { FallingLayer } from './FallingLayer';
import { type Box, Piece, Place, Slope } from './rig';
import { ArtDefs as LionDefs } from './tet-art';
import { Lion } from './tet-figures';
import { dots, svgImage } from './theme-images';
import type { BackdropProps, BackdropVariant } from './theme-types';
import {
  FlyingBanyan,
  Kid,
  type KidLook,
  MoonLady,
  PlacedKid,
  PlacedMoonRabbit,
  PlacedPomeloDog,
  PlacedSwing,
} from './trungthu-actors';
import {
  ArtDefs,
  CakeParachute,
  Cloud,
  Communal,
  Feast,
  Lantern,
  type LanternKind,
  LotusLeaf,
  LotusStems,
  Mooncake,
  PalmShadow,
  PlacedBanana,
  PlacedBanyan,
  PlacedCarousel,
  PlacedLotusLamp,
  Rock,
  SkyLantern,
  ToyStall,
} from './trungthu-art';
import { blobs, CUOI_BOX, HANG_BOX, KID_BOX, star } from './trungthu-shapes';

/**
 * Trang trí theme Trung thu: đêm rằm ở làng, đám rước đèn đi trên đê trước vầng trăng lớn; sân làng có mâm
 * cỗ, chó bưởi, thỏ ngọc giã bánh, đèn kéo quân, ao hoa đăng; chị Hằng và chú Cuội bay ngang trời. Cảnh vật
 * nằm trong trungthu-art.tsx, nhân vật trong trungthu-actors.tsx, chuyển động trong trungthu.css. Con lân
 * trong đám rước dùng lại của theme Tết.
 */

type Speck = readonly [x: number, y: number, size: number, turn: number, kind: 'flower' | 'star'];

const OSMANTHUS = blobs([
  [0, -5, 4],
  [5, 0, 4],
  [0, 5, 4],
  [-5, 0, 4],
]);

/** Hoa quế bốn cánh và sao giấy rơi. Nền đêm dùng hoa hồng vì hoa vàng mờ trên nền xanh sẽ ngả xám. */
function specks(size: number, colors: readonly [string, string, string], spots: readonly Speck[]) {
  const [petal, heart, paper] = colors;
  return svgImage(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">${spots
      .map(([x, y, s, turn, kind]) =>
        kind === 'star'
          ? `<path d="${star(9, 3.9)}" transform="translate(${x} ${y}) rotate(${turn}) scale(${s})" fill="${paper}"/>`
          : `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${s})"><path d="${OSMANTHUS}" fill="${petal}"/><circle r="2.4" fill="${heart}"/></g>`,
      )
      .join('')}</svg>`,
  );
}

const falling = (colors: readonly [string, string, string]) => ({
  far: specks(260, colors, [
    [34, 44, 0.62, 20, 'flower'],
    [156, 26, 0.54, 40, 'flower'],
    [216, 122, 0.6, 15, 'star'],
    [96, 160, 0.56, 70, 'flower'],
    [180, 224, 0.62, 30, 'flower'],
  ]),
  near: specks(420, colors, [
    [64, 84, 1.05, 30, 'flower'],
    [304, 50, 0.95, 10, 'star'],
    [366, 240, 1.1, 60, 'flower'],
    [172, 294, 0.95, 20, 'flower'],
    [48, 376, 0.9, 40, 'star'],
  ]),
});

const NIGHT_SPECKS = falling(['#ff9fcf', '#ffe08a', '#ffe59a']);
const LIGHT_SPECKS = falling(['#f7b63a', '#e07a1c', '#f2799f']);

const SPECK_OPACITY: Record<BackdropVariant, number> = {
  full: 0.6,
  quiet: 0.26,
  canvas: 0.55,
  page: 0.3,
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
    hut: { roof: string; wall: string; light: string };
    dyke: Pair;
    path: string;
    ground: Pair;
    yard: string;
  }
> = {
  night: {
    moon: { fill: 'url(#trungthu-moon)', mark: '#f2bd58' },
    far: ['#5d78d6', '#8f94e2'],
    hill: ['#3f5cc0', '#5a74cf'],
    grove: '#3450ae',
    hut: { roof: '#2f4798', wall: '#5673cc', light: '#ffd873' },
    dyke: ['#3f9a72', '#226a62'],
    path: '#d9a672',
    ground: ['#4fae6c', '#1f625a'],
    yard: '#cf9a6c',
  },
  day: {
    moon: { fill: 'url(#trungthu-moon)', mark: '#ffd98a' },
    far: ['#ffd7b0', '#ffe3c4'],
    hill: ['#f6cf9c', '#f8dcae'],
    grove: '#d9c488',
    hut: { roof: '#c98a54', wall: '#fff3da', light: '#e8a45c' },
    dyke: ['#a9d878', '#74bd68'],
    path: '#f4d3a0',
    ground: ['#8fd070', '#4faa60'],
    yard: '#f2cf9c',
  },
  dim: {
    moon: { fill: '#2b3d94', mark: '#22327f' },
    far: ['#1f2f7c', '#1c2b74'],
    hill: ['#1b2a70', '#18256a'],
    grove: '#172467',
    hut: { roof: '#162263', wall: '#22327f', light: '#33479f' },
    dyke: ['#192768', '#14205c'],
    path: '#22327c',
    ground: ['#15215f', '#0f194b'],
    yard: '#1b2a6c',
  },
};

/** Vầng trăng rằm, trên mặt trăng mờ mờ bóng cây đa và thỏ ngọc. */
function Moon({ tone }: { tone: SceneTone }) {
  const { fill, mark } = SCENE_COLORS[tone].moon;
  const small = tone === 'day';
  return (
    <g transform={`translate(1300 ${small ? 56 : 62}) scale(${small ? 0.78 : 1})`}>
      {tone !== 'dim' && <circle r="210" fill="url(#trungthu-halo)" opacity="0.8" />}
      <circle r="84" fill={fill} />
      <g fill={mark} opacity="0.5">
        <path
          d={`${blobs([
            [-44, -36, 15],
            [-24, -44, 16],
            [-8, -32, 14],
            [-28, -24, 18],
          ])}M-30-16h9l4 40h-18z`}
        />
        <path d="M10 26Q6 8 14 4 6-14 14-16 20-12 20 0 28-12 33-10 34-2 25 6 34 12 32 26z" />
        <circle cx="44" cy="-30" r="8" />
        <circle cx="26" cy="-54" r="5" />
        <circle cx="-54" cy="18" r="7" />
      </g>
    </g>
  );
}

/** Nhà tranh ở xa, cửa sổ sáng đèn. */
function Hut({ tone, x, y, s }: { tone: SceneTone; x: number; y: number; s: number }) {
  const { roof, wall, light } = SCENE_COLORS[tone].hut;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-34-24H34V6H-34z" fill={wall} />
      <path d="M-24-16h13v13h-13zM11-16h13v13H11z" fill={light} />
      <path d="M-7-16H7V6H-7z" fill={roof} />
      <path d="M-46-20Q-30-46-22-52H22Q30-46 46-20 0-26-46-20z" fill={roof} />
    </g>
  );
}

const POSTS = [60, 360, 470, 780, 1010, 1130, 1470, 1590, 1980, 2130, 2330];
const POST_COLORS = ['red', 'orange', 'green', 'blue'];

/** Chân trời và con đê: phần đứng yên phía sau đám rước. */
function Horizon({ tone }: { tone: SceneTone }) {
  const c = SCENE_COLORS[tone];
  return (
    <svg viewBox="0 0 2400 240" className={LAYER}>
      <Moon tone={tone} />
      <Slope
        id={`trungthu-far-${tone}`}
        colors={c.far}
        d="M0 116Q180 58 380 104T760 88 1080 116 1420 112 1700 78 2040 108 2400 74V240H0z"
      />
      <Slope
        id={`trungthu-hill-${tone}`}
        colors={c.hill}
        d="M0 140Q160 104 330 134T640 140 940 122 1240 140 1560 126 1860 140 2130 116 2400 136V240H0z"
      />
      {[24, 150, 210, 560, 830, 1060, 1530, 1650, 1960, 2040, 2280].map((x, i) => (
        <PalmShadow key={x} x={x} y={150} s={i % 2 ? 0.66 : 0.82} fill={c.grove} />
      ))}
      {[
        [96, 142, 0.7],
        [520, 144, 0.62],
        [905, 143, 0.66],
        [975, 145, 0.54],
        [1600, 143, 0.7],
        [2100, 140, 0.72],
        [2190, 142, 0.58],
      ].map(([x = 0, y = 0, s = 1]) => (
        <Hut key={x} tone={tone} x={x} y={y} s={s} />
      ))}
      <Slope
        id={`trungthu-dyke-${tone}`}
        colors={c.dyke}
        d="M0 152Q300 146 600 151T1200 149 1800 151 2400 148V240H0z"
      />
      <path
        d="M0 155Q300 149 600 154T1200 152 1800 154 2400 151"
        fill="none"
        stroke={c.path}
        strokeWidth="7"
        opacity="0.8"
      />
      {POSTS.map((x, i) => (
        <g key={x} transform={`translate(${x} 153)`}>
          <path
            d="M0 0V-74Q0-82 8-82H20"
            fill="none"
            stroke={tone === 'dim' ? c.hut.wall : '#8a5a3c'}
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          {tone === 'dim' ? (
            <ellipse cx="20" cy="-68" rx="9" ry="10" fill={c.hut.light} />
          ) : (
            <Lantern
              kind="pleated"
              color={POST_COLORS[i % POST_COLORS.length]}
              x={20}
              y={-82}
              s={0.46}
              glow={tone === 'night'}
            />
          )}
        </g>
      ))}
    </svg>
  );
}

/** Đám rước đèn từ đuôi lên đầu; bé đánh trống đi đầu, lân đi cuối. */
const PARADE: readonly { look: KidLook; holds: LanternKind | 'drum' }[] = [
  { look: 'tiger', holds: 'carp' },
  { look: 'bunny', holds: 'rabbit' },
  { look: 'tuft', holds: 'butterfly' },
  { look: 'buns', holds: 'star' },
  { look: 'cap', holds: 'drum' },
];

/** Tính theo % bề ngang đám rước: 246 đơn vị ứng với 2,46 lần chiều cao cảnh. */
const PARADE_KID = { width: `${(35 / 246) * 100}%`, step: (39.5 / 246) * 100, start: 21 };

function Parade() {
  return (
    <div className="trungthu-lane">
      <div className="trungthu-parade">
        <div className="trungthu-face absolute inset-0">
          <div className="absolute bottom-0 left-0 aspect-[208/128] w-[23%]">
            <Lion />
          </div>
          {PARADE.map(({ look, holds }, i) => (
            <div
              key={look}
              className="theme-beat trungthu-bob absolute bottom-0"
              style={{
                left: `${PARADE_KID.start + i * PARADE_KID.step}%`,
                width: PARADE_KID.width,
                aspectRatio: `${KID_BOX[2]} / ${KID_BOX[3]}`,
                animationDelay: `${i * -0.35}s`,
              }}
            >
              <Kid look={look} holds={holds} walking />
            </div>
          ))}
        </div>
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
      <Slope id={`trungthu-ground-${tone}`} colors={c.ground} d={GROUND} />
      <path d="M1000 240Q1040 216 1190 214T1390 240z" fill={c.yard} opacity="0.75" />
      <path d="M210 240Q236 216 262 208H350Q372 220 396 240z" fill={c.yard} opacity="0.75" />
    </svg>
  );
}

const pond = (x: number, w: number) =>
  `M${x - w} 224Q${x - w} 211 ${x - w * 0.3} 211H${x + w * 0.4}Q${x + w} 211 ${x + w} 223 ${x + w} 236 ${x} 236T${x - w} 224z`;

const tuft = (x: number, y: number) =>
  `M${x - 12} ${y}q1-10-5-14 9 2 10 11 0-13 5-19 3 8 3 18 3-9 11-11-6 5-6 15z`;

/** Ao sen; bờ sẫm bao quanh, ánh trăng loang trên nước. */
function Pond({ x, w }: { x: number; w: number }) {
  return (
    <>
      <path d={pond(x, w + 7)} fill="#1c5a50" opacity="0.65" />
      <path d={pond(x, w)} fill="url(#trungthu-water)" />
      <path
        d={`M${x - w * 0.5} 217h${w * 0.4}M${x + w * 0.2} 216h${w * 0.3}M${x - w * 0.15} 231h${w * 0.36}`}
        stroke="#ffe9a0"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.7"
      />
    </>
  );
}

const BANYAN_BOX: Box = [-114, -188, 228, 192];

/** Sân làng ở giữa, nằm trong phần điện thoại nhìn thấy, và hai bên sân. */
function Village() {
  return (
    <>
      <svg viewBox="0 0 2400 240" className={LAYER}>
        <Pond x={1490} w={70} />
        <LotusStems x={1551} y={230} s={0.8} />
        <LotusLeaf x={1488} y={218} s={0.6} />
        <Feast x={1196} y={229} s={0.86} />
        <path d={`${tuft(1010, 216)}${tuft(1398, 218)}`} fill="#7ad05c" />
      </svg>
      <PlacedCarousel scene={SCENE} x={876} y={224} s={0.84} />
      <PlacedKid look="bunny" holds="star" scene={SCENE} x={950} y={222} s={0.82} />
      <PlacedPomeloDog scene={SCENE} x={1074} y={230} s={0.74} delay={-1.5} />
      <PlacedMoonRabbit scene={SCENE} x={1330} y={226} s={0.76} />
      <PlacedLotusLamp scene={SCENE} x={1450} y={226} s={0.76} />
      <PlacedLotusLamp scene={SCENE} x={1514} y={229} s={0.62} delay={-3} />

      <PlacedBanana scene={SCENE} x={44} y={210} s={1.05} className={WIDE_ONLY} />
      <PlacedBanana scene={SCENE} x={116} y={208} s={0.8} flip className={WIDE_ONLY} />
      <svg viewBox="0 0 2400 240" className={`${LAYER} ${WIDE_ONLY}`}>
        <Communal x={306} y={212} s={1.02} />
        <ToyStall x={654} y={218} s={0.94} />
        <Rock x={1634} y={222} s={0.7} />
        <Pond x={2046} w={96} />
        <LotusStems x={1968} y={228} s={0.94} />
        <LotusLeaf x={2024} y={217} s={0.66} />
        <LotusLeaf x={2116} y={229} s={0.7} />
        <path
          d={`${tuft(170, 214)}${tuft(556, 216)}${tuft(790, 214)}${tuft(1660, 218)}${tuft(1890, 214)}${tuft(2270, 214)}`}
          fill="#7ad05c"
        />
      </svg>
      <PlacedKid
        look="tuft"
        holds="rabbit"
        scene={SCENE}
        x={490}
        y={222}
        s={0.82}
        delay={-2.4}
        className={WIDE_ONLY}
      />
      <PlacedKid
        look="tiger"
        holds="butterfly"
        scene={SCENE}
        x={752}
        y={224}
        s={0.82}
        delay={-4.1}
        className={WIDE_ONLY}
      />
      <PlacedBanyan scene={SCENE} x={1762} y={214} s={1.04} className={WIDE_ONLY}>
        <PlacedSwing scene={BANYAN_BOX} x={66} y={-88} s={0.62} />
      </PlacedBanyan>
      <PlacedLotusLamp scene={SCENE} x={2000} y={228} s={0.76} delay={-2} className={WIDE_ONLY} />
      <PlacedLotusLamp scene={SCENE} x={2072} y={225} s={0.66} delay={-4} className={WIDE_ONLY} />
      <PlacedKid
        look="cap"
        holds="carp"
        scene={SCENE}
        x={2182}
        y={222}
        s={0.82}
        delay={-3.1}
        className={WIDE_ONLY}
      />
      <PlacedBanana scene={SCENE} x={2300} y={210} s={0.86} flip delay={-2} className={WIDE_ONLY} />
      <PlacedBanana scene={SCENE} x={2362} y={212} s={1.04} delay={-4} className={WIDE_ONLY} />
    </>
  );
}

/**
 * Làng quê đêm rằm ở mép dưới, xếp từ xa tới gần: trăng và đồi, con đê, đám rước, mặt đất, sân làng. Phần
 * sáng nằm gọn trong chiều cao của ThemeSceneSpace.
 */
function Scenery({ soft }: { soft: boolean }) {
  const tone = soft ? 'day' : 'night';
  return (
    <>
      <div className="trungthu-scene">
        <Horizon tone={tone} />
      </div>
      <Parade />
      <div className="trungthu-scene">
        <Ground tone={tone} />
        <Village />
      </div>
    </>
  );
}

/** Làng quê tối đứng yên, dùng lúc đang thi. */
function DimScenery() {
  return (
    <div className="trungthu-scene">
      <Horizon tone="dim" />
      <svg viewBox="0 0 2400 240" className={LAYER}>
        {[40, 120, 640, 880, 1560, 1760, 2300, 2366].map((x, i) => (
          <PalmShadow key={x} x={x} y={208} s={i % 2 ? 1.1 : 0.94} fill="#121d55" />
        ))}
      </svg>
      <Ground tone="dim" />
    </div>
  );
}

const STARS = [
  dots('#e6ecff', [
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
      className={`trungthu-cloud absolute ${wide ? WIDE_ONLY : ''} ${soft ? 'opacity-90' : 'opacity-30'}`}
      style={{ left: `${left}%`, top: `${top}%`, width: size, animationDelay: `${i * -11}s` }}
    >
      {soft ? <Cloud fill="#ffffff" shade="#ffdcb8" /> : <Cloud fill="#7f9bf0" shade="#b9c9ff" />}
    </div>
  ));
}

/** Đêm rằm xanh. `still`: đứng yên, dùng lúc đang thi. */
function NightSky({ still }: { still: boolean }) {
  return (
    <>
      <div className={`absolute inset-0 ${still ? 'trungthu-dusk-still' : 'trungthu-dusk'}`} />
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

/** Đèn trời bay lên; `middle` là đèn ở giữa, chỉ có khi trời trống để không nằm sau chữ. */
const SKY_LANTERNS = [
  { left: 93, size: 34, delay: 0, tone: 'amber', middle: false },
  { left: 82, size: 26, delay: -9, tone: 'rose', middle: false },
  { left: 2, size: 32, delay: -15, tone: 'rose', middle: true },
  { left: 55, size: 24, delay: -4, tone: 'amber', middle: true },
  { left: 69, size: 28, delay: -19, tone: 'amber', middle: true },
] as const;

function SkyLanterns({ openSky }: { openSky: boolean }) {
  return (
    <div className="absolute inset-x-0" style={{ bottom: 'calc(var(--trungthu-h) * 0.9)' }}>
      {SKY_LANTERNS.filter(({ middle }) => openSky || !middle).map(
        ({ left, size, delay, tone }) => (
          <div
            key={left}
            className="trungthu-rise absolute bottom-0"
            style={{ left: `${left}%`, width: size, animationDelay: `${delay}s` }}
          >
            <SkyLantern tone={tone} />
          </div>
        ),
      )}
    </div>
  );
}

/** Chị Hằng cưỡi mây sang phải, thả hộp bánh dưới dù lá sen; sau đó chú Cuội bám cây đa bay ngược lại. */
function MoonFlight() {
  return (
    <div className="absolute inset-x-0 bottom-[204px] h-0 sm:bottom-[430px]">
      <div className="trungthu-gift absolute top-[60px] left-[50cqw] w-8 sm:top-[150px] sm:w-13">
        <svg
          viewBox="-44 -6 88 108"
          className="theme-rock trungthu-gift-swing w-full overflow-visible"
        >
          <CakeParachute />
        </svg>
      </div>
      <div className="trungthu-hang">
        <div
          className="theme-rock trungthu-hover relative"
          style={{ aspectRatio: `${HANG_BOX[2]} / ${HANG_BOX[3]}` }}
        >
          <MoonLady />
        </div>
      </div>
      <div className="trungthu-cuoi">
        <div className="relative" style={{ aspectRatio: `${CUOI_BOX[2]} / ${CUOI_BOX[3]}` }}>
          <FlyingBanyan />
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
    <div className="trungthu-sky absolute inset-0">
      <ArtDefs />
      {scene && <LionDefs />}
      {!light && <NightSky still={variant === 'quiet'} />}
      {variant === 'canvas' && <div className="trungthu-day absolute inset-0" />}
      {variant === 'quiet' && <DimScenery />}
      {variant === 'canvas' && <Clouds soft />}
      {scene && <SkyLanterns openSky={openSky} />}
      {scene && openSky && <MoonFlight />}
      {scene && <Scenery soft={light} />}
      <div
        className="absolute inset-0 animate-theme-sway motion-reduce:animate-none"
        style={{ opacity: SPECK_OPACITY[variant] }}
      >
        <FallingLayer image={speck.far} tile={260} seconds={24} opacity={0.75} />
        <FallingLayer image={speck.near} tile={420} seconds={26} opacity={0.9} />
      </div>
    </div>
  );
}

const ROPE_WIDTH = 160;
/** Thu nhỏ khi vẽ để dây không chạm vào tiêu đề trang. */
const ROPE_SIZE = '120px 24px';

/** Dây đèn dưới header: đèn xếp và đèn ông sao xen kẽ; hai lớp ánh đèn nháy lệch nhau. */
function lanternRope(part: 'rope' | 'even' | 'odd') {
  const halo = (x: number) =>
    `<circle cx="${x}" cy="17" r="13" fill="#ffc04a" opacity=".34"/><ellipse cx="${x}" cy="17" rx="4" ry="5" fill="#fff0b8"/>`;
  if (part !== 'rope') {
    const spots = part === 'even' ? [0, 160] : [80];
    return svgImage(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${ROPE_WIDTH}" height="32">${spots.map(halo).join('')}</svg>`,
    );
  }
  const pleated = (x: number, fill: string) =>
    `<path d="M${x} 3v7" stroke="#e8c98a" stroke-width="1.6"/><ellipse cx="${x}" cy="17" rx="8" ry="7.5" fill="${fill}"/><path d="M${x - 3.5} 10.5q-3 6.5 0 13M${x + 3.5} 10.5q3 6.5 0 13" stroke="#ffe07a" stroke-width="1.3" fill="none"/><path d="M${x - 3.5} 8.5h7v2.2h-7zM${x - 3.5} 23.5h7v2.2h-7z" fill="#ffd45c"/><path d="M${x} 26v5" stroke="#ffd45c" stroke-width="2"/>`;
  const paperStar = (x: number) =>
    `<path d="M${x} 7v4" stroke="#e8c98a" stroke-width="1.4"/><circle cx="${x}" cy="19" r="8.5" fill="#fff3b8" opacity=".55"/><circle cx="${x}" cy="19" r="8.5" fill="none" stroke="#f7b92f" stroke-width="1.6"/><path d="${star(8.6, 3.6, x, 19)}" fill="#f4473f"/><circle cx="${x}" cy="19" r="2" fill="#ffe07a"/>`;
  return svgImage(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${ROPE_WIDTH}" height="32">${paperStar(40)}${paperStar(120)}<path d="M0 3Q40 13 80 3 120 13 160 3" fill="none" stroke="#c98a4a" stroke-width="2.4"/>${pleated(0, '#f4473f')}${pleated(80, '#2fae78')}${pleated(160, '#f4473f')}</svg>`,
  );
}

const ROPES = {
  rope: lanternRope('rope'),
  even: lanternRope('even'),
  odd: lanternRope('odd'),
};

/** Bờ cỏ thấp ở chân header, hai bé rước đèn đi phía trên. */
const HEADER_BANK = svgImage(
  '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="9"><path d="M0 4Q12 1 24 4T48 4V9H0z" fill="#2f8a63"/><path d="M0 4Q12 1 24 4T48 4" fill="none" stroke="#6fce7a" stroke-width="1.6"/><path d="M8 4l-2-3M10 4l1-4M33 5l-2-3M35 5l2-4" stroke="#6fce7a" stroke-width="1.3" stroke-linecap="round"/><circle cx="21" cy="4" r="1.4" fill="#ffd45c"/><circle cx="43" cy="4" r="1.4" fill="#ff9ccb"/></svg>',
);

/** Dây đèn treo dưới header; hai bé cầm đèn thỉnh thoảng đi ngang phía sau chữ. */
export function HeaderTrim() {
  const layer = 'absolute inset-0 bg-repeat-x';
  return (
    <>
      <ArtDefs />
      <div className="trungthu-strip absolute inset-y-0 right-72 left-44 -z-10 overflow-hidden mask-x-from-95% max-sm:hidden">
        <div className="trungthu-mini">
          {(
            [
              ['buns', 'star', 0],
              ['bunny', 'carp', -0.4],
            ] as const
          ).map(([look, holds, delay], i) => (
            <div
              key={look}
              className="theme-beat trungthu-bob absolute bottom-0 aspect-[136/124] w-1/2"
              style={{ left: `${(1 - i) * 50}%`, animationDelay: `${delay}s` }}
            >
              <Kid look={look} holds={holds} walking />
            </div>
          ))}
        </div>
        <div className="trungthu-bank" style={{ backgroundImage: HEADER_BANK }} />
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

const EARS_BOX: Box = [-26, -34, 52, 36];

/** Đôi tai thỏ mọc trên chữ "O" của tên ứng dụng. */
export function LogoMark() {
  return (
    <span className="absolute -top-[0.26em] -left-[0.16em] block aspect-[52/36] w-[1.12em]">
      <Piece box={EARS_BOX} pivot={[-8, 0]} className="theme-rock trungthu-ear">
        <path d="M-15 1Q-25-22-17-32-7-32-4-2z" fill="url(#trungthu-white)" />
        <path d="M-13-4Q-20-20-16-27-9-26-7-5z" fill="#ff9ccb" />
      </Piece>
      <Piece box={EARS_BOX} pivot={[8, 0]} className="theme-rock trungthu-ear-right">
        <path d="M15 1Q25-22 17-32 7-32 4-2z" fill="url(#trungthu-white)" />
        <path d="M13-4Q20-20 16-27 9-26 7-5z" fill="#ff9ccb" />
      </Piece>
    </span>
  );
}

const MENU_BOX: Box = [0, 0, 208, 168];

/** Góc dưới của menu quản lý: thỏ ngọc giã bánh dưới trăng, bánh nướng xếp bên, đèn ông sao treo. */
export function MenuArt() {
  return (
    <div className="relative aspect-[208/168]">
      <Piece box={MENU_BOX}>
        <circle cx="118" cy="72" r="72" fill="url(#trungthu-halo)" opacity="0.7" />
        <circle cx="118" cy="72" r="45" fill="url(#trungthu-moon)" />
        <g fill="#f2bd58" opacity="0.5">
          <circle cx="138" cy="50" r="7" />
          <circle cx="104" cy="44" r="5" />
          <circle cx="146" cy="78" r="5" />
        </g>
        <path d="M0 124Q40 102 82 118T160 112 208 106V168H0z" fill="#3f5cc0" />
      </Piece>
      <PlacedBanana scene={MENU_BOX} x={190} y={148} s={0.62} flip />
      <Place scene={MENU_BOX} box={[-34, -2, 68, 82]} x={30} y={34} s={0.62}>
        <Piece box={[-34, -2, 68, 82]} pivot={[0, 0]} className="theme-rock trungthu-lantern">
          <path d="M0-60V0" stroke="#e8c98a" strokeWidth="2" />
          <Lantern kind="star" />
        </Piece>
      </Place>
      <Piece box={MENU_BOX}>
        <path d="M0 142Q60 132 118 140T208 142V168H0z" fill="url(#trungthu-menu-ground)" />
        <linearGradient id="trungthu-menu-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4fae6c" />
          <stop offset="1" stopColor="#1f625a" />
        </linearGradient>
        <Mooncake x={26} y={160} s={0.66} />
        <Mooncake x={26} y={151} s={0.66} />
        <Mooncake x={52} y={163} s={0.58} white />
      </Piece>
      <PlacedMoonRabbit scene={MENU_BOX} x={96} y={156} s={0.68} />
    </div>
  );
}
