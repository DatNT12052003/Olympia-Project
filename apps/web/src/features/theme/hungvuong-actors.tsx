import type { ReactNode } from 'react';
import {
  BanhChung,
  BanhGiay,
  BronzeDrum,
  DrumSound,
  FeatherFan,
  FestivalFlag,
  LacBird,
  Parasol,
} from './hungvuong-art';
import {
  BOAT_BOX,
  DRUM_BOX,
  drumStar,
  DUEL_BOX,
  ELEPHANT_BOX,
  FOLK_BOX,
  GIONG_BOX,
  HORSE_BOX,
  LAC_BOX,
  LAC_GLYPH,
  PALANQUIN_BOX,
  ROOSTER_BOX,
} from './hungvuong-shapes';
import { ConeHat, Lotus } from './quockhanh-art';
import { type ActorProps, type Box, Piece, PieceGroup, Place } from './rig';
import { blobs } from './trungthu-shapes';

/** Nhân vật của theme Giỗ Tổ Hùng Vương, đứng trên gốc (0, 0); màu chuyển lấy từ `ArtDefs`. */

const INK = '#3a2436';
const HAIR = '#33222e';
const SHADOW = '#3a2410';
const SKIN = 'url(#quockhanh-skin)';
const HAND = '#fbcba4';

/**
 * Trang phục: người Văn Lang đội mũ lông chim, thiếu nữ Văn Lang, Lang Liêu, Mai An Tiêm, Sơn Tinh, Thủy Tinh,
 * Thánh Gióng, đào hát Xoan, bậc cao niên áo the khăn xếp, trai kiệu áo đỏ khăn vàng.
 */
export type Look =
  | 'warrior'
  | 'maiden'
  | 'langlieu'
  | 'antiem'
  | 'sontinh'
  | 'thuytinh'
  | 'giong'
  | 'xoan'
  | 'elder'
  | 'bearer';

/** Việc đang làm; `carry` là khiêng kiệu, `beat` là giơ dùi đánh trống. */
export type Holding =
  | 'cheer'
  | 'lotus'
  | 'cake'
  | 'slice'
  | 'staff'
  | 'orb'
  | 'bamboo'
  | 'fan'
  | 'flag'
  | 'parasol'
  | 'carry'
  | 'beat';

type Point = readonly [number, number];

const REACH: Record<Holding, { left: Point; right: Point }> = {
  cheer: { left: [-30, -62], right: [30, -62] },
  lotus: { left: [-31, -59], right: [27, -36] },
  cake: { left: [-31, -60], right: [28, -42] },
  slice: { left: [-31, -60], right: [27, -46] },
  staff: { left: [-31, -58], right: [28, -50] },
  orb: { left: [-31, -50], right: [29, -60] },
  bamboo: { left: [-20, -32], right: [29, -60] },
  fan: { left: [-26, -36], right: [28, -56] },
  flag: { left: [-24, -32], right: [24, -46] },
  parasol: { left: [-24, -32], right: [24, -46] },
  carry: { left: [-16, -30], right: [20, -50] },
  beat: { left: [-24, -34], right: [26, -64] },
};

interface Costume {
  leg: string;
  shoe: string;
  sleeve: string;
  girl?: boolean;
  torso: ReactNode;
  /** Áo choàng, tóc dài sau lưng; không gật theo đầu. */
  cape?: ReactNode;
  back?: ReactNode;
  hat: ReactNode;
}

const FRINGE = 'M-20-64Q-21-86 0-87T20-64Q18-73 13-76 4-70-13-76-18-72-20-64z';
const PARTED = 'M-20-62Q-23-88 0-89T20-62Q18-74 9-79 0-83-9-79-18-74-20-62z';
const TUNIC = 'M-12-50Q0-53 12-50L16-17Q0-13-16-17z';
const BAND = 'M-20.500-76Q0-85 20.500-76L20-69.500Q0-78-20-69.500z';

const HeadHair = () => <circle cy="-70" r="21" fill={HAIR} />;

/** Tóc búi củ hành trên đỉnh đầu. */
const TopKnot = () => (
  <>
    <circle cy="-95" r="7.500" fill={HAIR} />
    <path d="M-6-89.500H6" stroke="#e0301f" strokeWidth="3.600" strokeLinecap="round" />
  </>
);

/** Áo Văn Lang: thân trơn, cổ chéo, viền răng cưa kiểu hoa văn trống đồng. */
function Tunic({ fill, trim = '#ffd43c', mark }: { fill: string; trim?: string; mark?: string }) {
  return (
    <>
      <path d={TUNIC} fill={fill} />
      <path d="M-9-51L1-37 9-51" fill="none" stroke={trim} strokeWidth="3.400" />
      <path d="M-13.800-35H13.800L14.500-29H-14.500z" fill={trim} />
      <path
        d="M-15.700-20Q0-16 15.700-20"
        fill="none"
        stroke={trim}
        strokeWidth="3.200"
        strokeDasharray="4 2.400"
      />
      {mark && <path d={drumStar(8, 5.4, 2.2)} transform="translate(0 -32)" fill={mark} />}
    </>
  );
}

const COSTUMES: Record<Look, Costume> = {
  warrior: {
    leg: HAND,
    shoe: '#8a5430',
    sleeve: HAND,
    torso: <Tunic fill="url(#hungvuong-tunic)" mark="#b04a20" />,
    back: (
      <>
        <g transform="translate(0 -70)">
          <FeatherFan
            colors={['#fff6e0', '#e8483a', '#fff6e0', '#ffc93c', '#fff6e0', '#e8483a', '#fff6e0']}
          />
        </g>
        <HeadHair />
      </>
    ),
    hat: (
      <>
        <path d={FRINGE} fill={HAIR} />
        <path d={BAND} fill="url(#hungvuong-gold)" />
        <circle cy="-77.500" r="4" fill="#e0301f" stroke="#fff0b4" strokeWidth="1.200" />
      </>
    ),
  },
  maiden: {
    leg: HAND,
    shoe: '#c98f45',
    sleeve: HAND,
    girl: true,
    torso: (
      <>
        <path d="M-11-50Q0-53 11-50L13-30 20-9Q0-3-20-9L-13-30z" fill="url(#hungvuong-silk)" />
        <path d="M-9-51L0-40 9-51" fill="none" stroke="#fff0b4" strokeWidth="3" />
        <path d="M-12.600-33H12.600L13.400-27H-13.400z" fill="#ffd43c" />
        <path
          d="M-18.500-13Q0-7 18.500-13"
          fill="none"
          stroke="#fff0b4"
          strokeWidth="3"
          strokeDasharray="4 2.400"
        />
        <path
          d="M-8-47Q0-38 8-47"
          fill="none"
          stroke="#3aa07c"
          strokeWidth="2.800"
          strokeDasharray="0.1 3.600"
          strokeLinecap="round"
        />
      </>
    ),
    back: (
      <>
        <g transform="translate(0 -72) scale(0.8)">
          <FeatherFan colors={['#ffffff', '#ffd3e0', '#ffffff', '#ffd3e0', '#ffffff']} />
        </g>
        <HeadHair />
      </>
    ),
    cape: <path d="M-18-64Q-25-44-17-34H17Q25-44 18-64z" fill={HAIR} />,
    hat: (
      <>
        <path d={PARTED} fill={HAIR} />
        <path d="M-20-75Q0-86 20-75" fill="none" stroke="#ffd43c" strokeWidth="3.600" />
        <circle cy="-81" r="3" fill="#ff6a8c" />
      </>
    ),
  },
  langlieu: {
    leg: HAND,
    shoe: '#8a5430',
    sleeve: '#6fa040',
    torso: <Tunic fill="url(#hungvuong-olive)" trim="#fff0b4" />,
    back: (
      <>
        <TopKnot />
        <HeadHair />
      </>
    ),
    hat: (
      <>
        <path d={FRINGE} fill={HAIR} />
        <path d={BAND} fill="#c98a4e" />
      </>
    ),
  },
  antiem: {
    leg: '#7a4a30',
    shoe: '#c98f45',
    sleeve: '#f0d49c',
    torso: (
      <>
        <path d={TUNIC} fill="#f0d49c" />
        <path d="M0-49V-17" stroke="#b98a4c" strokeWidth="1.500" />
        <path d="M-15-28H15L15.800-21H-15.800z" fill="#d9522c" />
        <path d="M6-24l3 12 5-1-3-11z" fill="#d9522c" />
      </>
    ),
    hat: (
      <>
        <path d={FRINGE} fill={HAIR} />
        <path
          d="M-19-72Q-20-54-9-45M19-72Q20-54 9-45"
          fill="none"
          stroke="#c98a4e"
          strokeWidth="1.700"
        />
        <ConeHat y={-79} s={0.94} />
      </>
    ),
  },
  sontinh: {
    leg: '#6a4a30',
    shoe: '#8a5430',
    sleeve: '#4f9a48',
    torso: <Tunic fill="url(#hungvuong-green)" mark="#2c7040" />,
    cape: <path d="M-12-50L-24-14Q0-6 24-14L12-50z" fill="#b8562c" />,
    back: (
      <>
        <TopKnot />
        <HeadHair />
      </>
    ),
    hat: (
      <>
        <path d={FRINGE} fill={HAIR} />
        <path d={BAND} fill="#8a5430" />
        {[-16, -8, 0, 8, 16].map((x) => (
          <path
            key={x}
            d="M0 3Q-6-4 0-12 6-4 0 3z"
            transform={`translate(${x} ${-78 - (1 - Math.abs(x) / 16) * 4}) rotate(${x * 1.6})`}
            fill={x % 16 ? '#a4dc62' : '#5cae54'}
            stroke="#2c7040"
            strokeWidth="0.800"
          />
        ))}
      </>
    ),
  },
  thuytinh: {
    leg: '#2a5aa8',
    shoe: '#8fe0f4',
    sleeve: '#4a9ae0',
    torso: <Tunic fill="url(#hungvuong-blue)" trim="#d6f6ff" mark="#2a6cc0" />,
    cape: <path d="M-12-50L-26-12Q-14-18-6-10 4-18 12-10 18-16 26-12L12-50z" fill="#7fdcee" />,
    back: (
      <>
        <circle cy="-70" r="21" fill="#2c4a8c" />
        <path d="M-19-66Q-28-50-20-40-14-46-12-54zM19-66Q28-50 20-40 14-46 12-54z" fill="#2c4a8c" />
      </>
    ),
    hat: (
      <>
        <path d={FRINGE} fill="#2c4a8c" />
        <path
          d="M-21-74L-22-92-13-83-8-98 0-85 8-98 13-83 22-92 21-74Q0-84-21-74z"
          fill="#8fe8f8"
          stroke="#2a86c4"
          strokeWidth="1.200"
          strokeLinejoin="round"
        />
        <circle cy="-83" r="3.400" fill="#ffd43c" />
      </>
    ),
  },
  giong: {
    leg: HAND,
    shoe: '#8a5430',
    sleeve: HAND,
    torso: (
      <>
        <path d={TUNIC} fill={SKIN} />
        <path d="M-12-50L-4-51-3-17H-16zM12-50L4-51 3-17H16z" fill="url(#hungvuong-red)" />
        <path d="M-15-26H15L16-18H-16z" fill="#ffd43c" />
      </>
    ),
    back: (
      <>
        <TopKnot />
        <HeadHair />
      </>
    ),
    hat: (
      <>
        <path d={FRINGE} fill={HAIR} />
        <path d={BAND} fill="#e0301f" />
        <path d="M-19-73Q-32-76-38-68-30-70-27-66-32-64-33-58-24-64-19-68z" fill="#e0301f" />
      </>
    ),
  },
  xoan: {
    leg: '#4a3a5c',
    shoe: '#e0301f',
    sleeve: '#fff0d4',
    girl: true,
    torso: (
      <>
        <path d="M-12-28H12L15-7H-15z" fill="#4a3a5c" />
        <path d="M-11-50Q0-53 11-50L13-28 17-9Q0-4-17-9L-13-28z" fill="url(#hungvuong-ivory)" />
        <path d="M-6-51L0-24 6-51z" fill="#ff7a9c" />
        <path d="M-6-51L0-24 6-51" fill="none" stroke="#5cb868" strokeWidth="2.400" />
        <path d="M-13-31H13L13.600-26H-13.600z" fill="#5cb868" />
        <path d="M-3-27L-7-8-1-7 0-26 4-7 9-9 4-27z" fill="#ff7a9c" />
      </>
    ),
    hat: (
      <>
        <path d={PARTED} fill={HAIR} />
        <path
          d="M-21-60Q-26-90 0-94T21-60Q20-74 10-80L0-87-10-80Q-20-74-21-60z"
          fill="url(#hungvuong-ink)"
        />
        <path d="M-21-62Q-22-48-12-44L-15-54zM21-62Q22-48 12-44L15-54z" fill="#271f33" />
      </>
    ),
  },
  elder: {
    leg: '#fffaf0',
    shoe: '#4a3a30',
    sleeve: '#4a4054',
    torso: (
      <>
        <path d="M-12-50Q0-53 12-50L17-11Q0-7-17-11z" fill="url(#hungvuong-ink)" />
        <path d="M-6-51Q0-46 6-51L5-44H-4z" fill="#fffaf0" />
        <path d="M3-45Q11-42 12-34" fill="none" stroke="#c9b078" strokeWidth="1.600" />
        <path
          d="M4-44h.1M10-40h.1M12-33h.1"
          stroke="#ffd43c"
          strokeWidth="2.800"
          strokeLinecap="round"
        />
      </>
    ),
    hat: (
      <>
        <path d={FRINGE} fill={HAIR} />
        <path d="M-21-73Q-22-92 0-93T21-73Q0-84-21-73z" fill="url(#hungvuong-ink)" />
        <path
          d="M-21-76Q-8-88 14-88M-20-82Q-6-92 8-92M21-76Q8-86-8-86"
          fill="none"
          stroke="#7a6c8c"
          strokeWidth="1.500"
        />
      </>
    ),
  },
  bearer: {
    leg: '#fff3da',
    shoe: '#8a5430',
    sleeve: '#e0402c',
    torso: (
      <>
        <path d={TUNIC} fill="url(#hungvuong-red)" />
        <path d="M0-49V-17M-10-50L-13-18M10-50L13-18" stroke="#ffd43c" strokeWidth="2.200" />
        <path d="M-15-29H15L15.800-22H-15.800z" fill="#ffd43c" />
        <path d="M-9-24l-4 13 5 1 4-13z" fill="#ffd43c" />
      </>
    ),
    hat: (
      <>
        <path d={FRINGE} fill={HAIR} />
        <path d="M-21-73Q-20-91 0-91T21-73Q0-84-21-73z" fill="url(#hungvuong-gold)" />
        <path d="M-20-76Q0-87 20-76" fill="none" stroke="#c9781e" strokeWidth="1.600" />
        <path d="M14-88Q24-100 28-92 24-88 18-84zM13-86Q26-86 26-79 20-80 15-82z" fill="#ffd43c" />
      </>
    ),
  },
};

function Leg({ x, look }: { x: number; look: Look }) {
  const { leg, shoe } = COSTUMES[look];
  return (
    <>
      <path d={`M${x - 4.7}-26h9.400V-4h-9.400z`} fill={leg} />
      <path d={`M${x - 5.5}-6h9.500q5 1 5 6h-14.500z`} fill={shoe} />
    </>
  );
}

function Arm({ look, from: [x, y], to: [tx, ty] }: { look: Look; from: Point; to: Point }) {
  const { sleeve } = COSTUMES[look];
  const bare = sleeve === HAND;
  return (
    <>
      <path
        d={`M${x} ${y}L${tx} ${ty}`}
        stroke={sleeve}
        strokeWidth={bare ? 7.6 : 9}
        strokeLinecap="round"
      />
      {bare && (
        <path
          d={`M${x + (tx - x) * 0.62} ${y + (ty - y) * 0.62}L${x + (tx - x) * 0.76} ${y + (ty - y) * 0.76}`}
          stroke="#ffc93c"
          strokeWidth="8.600"
        />
      )}
      <circle cx={tx} cy={ty} r="5" fill={HAND} />
    </>
  );
}

const SMILE = 'M-6.500-57.500Q0-55 6.500-57.500 6-48.500 0-48.500T-6.500-57.500z';

function Face({ look }: { look: Look }) {
  return (
    <>
      <circle cx="-19" cy="-64" r="4.200" fill={SKIN} />
      <circle cx="19" cy="-64" r="4.200" fill={SKIN} />
      <path d="M-19-68Q-19-86 0-86T19-68Q19-46 0-46T-19-68z" fill={SKIN} />
      <circle cx="-12.500" cy="-57.500" r="4" fill="#ff8f86" opacity="0.6" />
      <circle cx="12.500" cy="-57.500" r="4" fill="#ff8f86" opacity="0.6" />
      <path d={SMILE} fill="#a8243a" />
      <path d="M-5.400-57.200Q0-55 5.400-57.200L4.700-55Q0-53.500-4.700-55z" fill="#fff" />
      <path
        d="M-11.500-74q3.500-2.400 6.500-.6M11.500-74q-3.500-2.400-6.500-.6"
        fill="none"
        stroke={HAIR}
        strokeWidth="1.900"
        strokeLinecap="round"
      />
      {COSTUMES[look].girl && (
        <path
          d="M-11-68l-3-2M-11.500-66l-3.400-.4M11-68l3-2M11.500-66l3.400-.4"
          stroke={INK}
          strokeWidth="1.500"
          strokeLinecap="round"
        />
      )}
      {look === 'elder' && (
        <path
          d="M-7-59Q-3-62 0-59.500 3-62 7-59M-3-46Q0-36 3-46z"
          fill={HAIR}
          stroke={HAIR}
          strokeWidth="1.400"
          strokeLinecap="round"
        />
      )}
    </>
  );
}

const Eyes = () => (
  <>
    <ellipse cx="-8" cy="-65.500" rx="3.500" ry="4.500" fill={INK} />
    <ellipse cx="8" cy="-65.500" rx="3.500" ry="4.500" fill={INK} />
    <circle cx="-9.200" cy="-67.400" r="1.500" fill="#fff" />
    <circle cx="6.800" cy="-67.400" r="1.500" fill="#fff" />
  </>
);

function Head({ look }: { look: Look }) {
  const box = FOLK_BOX;
  const { back = <HeadHair />, hat } = COSTUMES[look];
  return (
    <PieceGroup box={box} pivot={[0, -48]} className="theme-rock quockhanh-head">
      <Piece box={box}>
        {back}
        <Face look={look} />
      </Piece>
      <Piece box={box} pivot={[0, -65.5]} className="quockhanh-blink">
        <Eyes />
      </Piece>
      <Piece box={box}>{hat}</Piece>
    </PieceGroup>
  );
}

function Held({ holds }: { holds: Holding }) {
  switch (holds) {
    case 'lotus':
      return (
        <>
          <path
            d="M26-32Q34-44 35-52"
            fill="none"
            stroke="#3c9150"
            strokeWidth="2.600"
            strokeLinecap="round"
          />
          <Lotus x={36} y={-48} s={0.66} turn={12} />
        </>
      );
    case 'cake':
      return <BanhChung x={29} y={-45} s={0.82} />;
    case 'slice':
      return (
        <g transform="translate(31 -50) rotate(-12)">
          <path d="M-18-12Q0 14 18-12z" fill="#3a8c4c" />
          <path d="M-15.500-12Q0 9.500 15.500-12z" fill="#f4ffd8" />
          <path d="M-13.500-12Q0 6.500 13.500-12z" fill="#ff4f54" />
          <path
            d="M-7-9v.1M0-9v.1M7-9v.1M-3-4v.1M4-4v.1"
            stroke="#3a1c24"
            strokeWidth="2.200"
            strokeLinecap="round"
          />
        </g>
      );
    case 'staff':
      return (
        <g transform="translate(28 -50) rotate(6)">
          <path d="M0 46V-44" stroke="#9a5f34" strokeWidth="4.400" strokeLinecap="round" />
          <path
            d="M0-44Q-14-50-10-60M0-44Q14-52 9-62M0-44V-58"
            fill="none"
            stroke="#9a5f34"
            strokeWidth="3.600"
            strokeLinecap="round"
          />
          <path
            d="M-10-58q-9-1-9-9 9 0 9 9zM9-60q0-10 9-10 1 9-9 10zM0-56q-7-6 0-14 7 8 0 14z"
            fill="#8ed066"
          />
        </g>
      );
    case 'orb':
      return (
        <g transform="translate(29 -60)">
          <path d="M0 34V-20" stroke="#d6f6ff" strokeWidth="4" strokeLinecap="round" />
          <path
            d="M-10-18Q0-10 10-18"
            fill="none"
            stroke="#ffd43c"
            strokeWidth="3.600"
            strokeLinecap="round"
          />
          <path
            d="M0-46Q-13-32-10.500-25-7-16 0-16T10.500-25Q13-32 0-46z"
            fill="url(#hungvuong-wave)"
            stroke="#eafcff"
            strokeWidth="1.200"
          />
          <path
            d="M-5-27Q-5-31-2-34"
            fill="none"
            stroke="#fff"
            strokeWidth="2.200"
            strokeLinecap="round"
          />
        </g>
      );
    case 'bamboo':
      return (
        <g transform="translate(29 -60) rotate(24)">
          <path d="M0 28V-62" stroke="#f2c02e" strokeWidth="6.600" strokeLinecap="round" />
          <path
            d="M-3.300 14H3.300M-3.300-6H3.300M-3.300-26H3.300M-3.300-46H3.300"
            stroke="#5c8a34"
            strokeWidth="2.600"
          />
          <path
            d="M0-60Q-16-62-24-74-8-76 0-62zM0-60Q14-66 18-80 4-78 0-62zM0-60Q-6-72-2-84 8-74 2-60zM3-44Q18-44 24-54 10-56 3-46zM-3-26Q-16-26-22-36-8-38-3-28z"
            fill="#7cc04c"
          />
        </g>
      );
    case 'fan':
      return (
        <g transform="translate(29 -58) rotate(22)">
          <path d="M0 2L-19-15Q-14-29 0-30T19-15z" fill="url(#hungvuong-silk)" />
          <path
            d="M-15.500-18Q-11-26 0-27T15.500-18"
            fill="none"
            stroke="#fff3c4"
            strokeWidth="2.600"
          />
          <path
            d="M0 2L-19-15M0 2L-10-26M0 2V-30M0 2L10-26M0 2L19-15"
            stroke="#a8384c"
            strokeWidth="1.200"
          />
        </g>
      );
    case 'flag':
      return (
        <>
          <path d="M24-8V-142" stroke="#a8683a" strokeWidth="3.600" strokeLinecap="round" />
          <path d="M21-141L24-150 27-141z" fill="#ffd43c" />
          <FestivalFlag x={23} y={-138} s={0.88} flip />
        </>
      );
    case 'parasol':
      return <Parasol x={24} y={-44} />;
    case 'beat':
      return (
        <>
          <path d="M20-70L46-86" stroke="#a8683a" strokeWidth="4.400" strokeLinecap="round" />
          <circle cx="48" cy="-87" r="6" fill="#e0402c" />
          <path d="M43.500-90l6 8" stroke="#ffd43c" strokeWidth="2.200" />
        </>
      );
    default:
      return null;
  }
}

const RIGHT_MOVE: Partial<Record<Holding, string>> = {
  cheer: 'theme-rock quockhanh-cheer',
  beat: 'theme-beat hungvuong-beat',
  carry: '',
  flag: '',
  parasol: 'theme-rock hungvuong-shade',
  fan: 'theme-rock hungvuong-fan',
};

interface FolkProps {
  look: Look;
  holds: Holding;
  /** Hai chân bước đều. */
  marching?: boolean;
  /** Đang cưỡi hoặc đứng khuất chân: không vẽ chân và bóng. */
  riding?: boolean;
}

/** Một nhân vật trong trang phục ngày hội. */
export function Folk({ look, holds, marching = false, riding = false }: FolkProps) {
  const box = FOLK_BOX;
  const { left, right } = REACH[holds];
  const { torso, cape } = COSTUMES[look];
  return (
    <>
      {marching &&
        [-6, 6].map((x) => (
          <Piece
            key={x}
            box={box}
            pivot={[x, -25]}
            className={`theme-beat ${x < 0 ? 'quockhanh-step' : 'quockhanh-step-back'}`}
          >
            <Leg x={x} look={look} />
          </Piece>
        ))}
      <Piece box={box}>
        {cape}
        {!marching && !riding && (
          <>
            <ellipse rx="20" ry="3.800" fill={SHADOW} opacity="0.26" />
            <Leg x={-6.5} look={look} />
            <Leg x={6.5} look={look} />
          </>
        )}
        {torso}
      </Piece>
      <Piece
        box={box}
        pivot={[-11, -45]}
        className={left[1] < -45 ? 'theme-rock quockhanh-wave' : 'theme-rock quockhanh-hold'}
      >
        <Arm look={look} from={[-11, -45]} to={left} />
      </Piece>
      <Head look={look} />
      <Piece
        box={box}
        pivot={[11, -45]}
        className={RIGHT_MOVE[holds] ?? 'theme-rock quockhanh-hold'}
      >
        <Held holds={holds} />
        <Arm look={look} from={[11, -45]} to={right} />
      </Piece>
    </>
  );
}

export function PlacedFolk({ look, holds, riding, ...props }: ActorProps & FolkProps) {
  return (
    <Place
      {...props}
      box={FOLK_BOX}
      className={`theme-rock quockhanh-body ${props.className ?? ''}`}
    >
      <Folk look={look} holds={holds} riding={riding} />
    </Place>
  );
}

/** Hai người đánh trống đồng, tiếng trống lan thành vòng. */
export function PlacedGreatDrum(props: ActorProps) {
  const box = DRUM_BOX;
  return (
    <Place {...props} box={box}>
      <Piece box={box}>
        <BronzeDrum s={0.94} />
      </Piece>
      <DrumSound />
      <PlacedFolk look="warrior" holds="beat" scene={box} x={-76} y={3} s={0.94} />
      <div className="absolute inset-0 -scale-x-100">
        <PlacedFolk look="warrior" holds="beat" scene={box} x={-76} y={3} s={0.94} delay={-0.25} />
      </div>
    </Place>
  );
}

/** Kiệu sơn son thếp vàng chở bánh chưng, bánh giầy và hoa quả. */
export function Palanquin() {
  const box = PALANQUIN_BOX;
  return (
    <Piece box={box} pivot={[0, -52]} className="theme-rock hungvuong-kieu">
      <path d="M-32-96V-54M32-96V-54" stroke="#a8201c" strokeWidth="5" />
      <path d="M-30-94H30V-56H-30z" fill="#7a1a14" opacity="0.35" />
      <BanhChung x={-13} y={-56} s={0.66} />
      <BanhChung x={12} y={-56} s={0.66} />
      <BanhGiay x={0} y={-74} s={0.62} />
      <circle cx="-3" cy="-87" r="3.400" fill="#ff8a3c" />
      <circle cx="4" cy="-87" r="3.400" fill="#e0301f" />
      <path d="M-107-49H107" stroke="#a8201c" strokeWidth="7" strokeLinecap="round" />
      <path d="M-107-49H-98M98-49H107" stroke="#ffd43c" strokeWidth="8" strokeLinecap="round" />
      <path d="M-42-58H42L38-40H-38z" fill="url(#hungvuong-red)" />
      <path
        d="M-42-57H42M-38.500-41H38.500"
        stroke="#ffd43c"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d={drumStar(10, 7, 3)} transform="translate(0 -49)" fill="#ffd43c" />
      <path d={LAC_GLYPH} transform="translate(-22 -49) scale(0.8)" fill="#ffd43c" />
      <path d={LAC_GLYPH} transform="translate(22 -49) scale(-0.8 0.8)" fill="#ffd43c" />
      <path d="M-34-40V-34M34-40V-34" stroke="#ffd43c" strokeWidth="5" strokeLinecap="round" />
      <path
        d="M-56-102Q-36-98-22-116H22Q36-98 56-102 50-90 34-90H-34Q-50-90-56-102z"
        fill="url(#hungvuong-gold)"
      />
      <path
        d="M-34-92H34L32-84Q26-88 22-84 16-88 11-84 5-88 0-84-5-88-11-84-16-88-22-84-26-88-32-84z"
        fill="url(#hungvuong-red)"
      />
      <path
        d="M-22-116H22M-20-114L-30-94M-7-115L-10-93M7-115L10-93M20-114L30-94"
        stroke="#c9781e"
        strokeWidth="1.800"
      />
      <circle cy="-120" r="4.600" fill="#e0301f" stroke="#ffd43c" strokeWidth="1.600" />
    </Piece>
  );
}

interface WalkerProps {
  box: Box;
  legs: readonly { x: number; far: boolean; art: ReactNode }[];
  top: number;
  far: boolean;
}

/** Chân của con vật bốn chân: hai cặp chéo bước ngược nhịp. */
function Legs({ box, legs, top, far }: WalkerProps) {
  return legs
    .filter((leg) => leg.far === far)
    .map(({ x, art }, i) => (
      <Piece
        key={x}
        box={box}
        pivot={[x, top]}
        className={`theme-beat ${(i % 2 === 0) === far ? 'hungvuong-stride' : 'hungvuong-stride-back'}`}
      >
        {art}
      </Piece>
    ));
}

const elephantLeg = (x: number, far: boolean) => ({
  x,
  far,
  art: (
    <>
      <path
        d={`M${x - 14}-58H${x + 14}L${x + 12}-2Q${x} 2 ${x - 13}-2z`}
        fill={far ? '#6c7090' : '#8c90b0'}
      />
      <path
        d={`M${x - 8}-3h.1M${x}-2.500h.1M${x + 7}-3h.1`}
        stroke="#fff3dc"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d={`M${x - 13.5}-16H${x + 12.5}`} stroke="#ffd43c" strokeWidth="4" />
    </>
  ),
});

const ELEPHANT_LEGS = [
  elephantLeg(-26, true),
  elephantLeg(48, true),
  elephantLeg(-6, false),
  elephantLeg(66, false),
];

/** Chín chiếc ngà xòe ra hai bên vòi. */
const TUSKS = [84, 62, 40, 18, -14, -32, -50, -68, -86];

/** Voi chín ngà chở bánh chưng, đi sang trái. */
export function Elephant() {
  const box = ELEPHANT_BOX;
  return (
    <>
      <Legs box={box} legs={ELEPHANT_LEGS} top={-52} far />
      <Piece box={box} pivot={[80, -84]} className="theme-rock quockhanh-wave">
        <path
          d="M78-88Q92-78 88-54"
          fill="none"
          stroke="#7c809e"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path d="M84-56L82-42 88-46 93-42 92-56z" fill="#4c4a68" />
      </Piece>
      <Legs box={box} legs={ELEPHANT_LEGS} top={-52} far={false} />
      <PieceGroup box={box} pivot={[20, -40]} className="theme-rock hungvuong-lumber">
        <Piece box={box}>
          <path
            d="M-42-76Q-40-116 20-118 84-116 86-74 88-42 54-38H-14Q-44-40-42-76z"
            fill="url(#hungvuong-elephant)"
          />
          <path d="M-8-116Q20-120 52-114L58-66Q24-56-10-66z" fill="url(#hungvuong-red)" />
          <path d="M-10-69Q24-59 58-69" fill="none" stroke="#ffd43c" strokeWidth="4.400" />
          <path d={drumStar(12, 13, 5)} transform="translate(24 -88)" fill="#ffd43c" />
          <path d="M-4-116H50L46-124H0z" fill="url(#hungvuong-wood)" />
          <BanhChung x={10} y={-123} s={0.78} />
          <BanhChung x={38} y={-123} s={0.78} />
          <BanhChung x={24} y={-143} s={0.72} />
        </Piece>
        <PieceGroup box={box} pivot={[-34, -88]} className="theme-rock quockhanh-head">
          <Piece box={box}>
            {TUSKS.map((turn, i) => (
              <path
                key={turn}
                transform={`translate(${-60 - turn * 0.24} ${-70 - Math.abs(turn) * 0.05}) rotate(${turn}) scale(${turn > 0 ? 1 : -1} 1)`}
                d="M-3.600 0Q-5 18-15 30 2 26 3.600 0z"
                fill={i % 2 ? '#fffdf4' : '#fff3d2'}
                stroke="#c9a06c"
                strokeWidth="1.300"
                strokeLinejoin="round"
              />
            ))}
            <path
              d="M-92-92Q-92-124-60-124T-28-92Q-28-68-44-62-60-56-76-62-92-68-92-92z"
              fill="url(#hungvuong-elephant)"
            />
            <path d="M-80-118Q-60-130-40-118L-46-106Q-60-114-74-106z" fill="url(#hungvuong-gold)" />
            <path d={drumStar(8, 6, 2.5)} transform="translate(-60 -114)" fill="#e0301f" />
            <circle cx="-84" cy="-80" r="5" fill="#ff9c9c" opacity="0.6" />
            <circle cx="-38" cy="-80" r="5" fill="#ff9c9c" opacity="0.6" />
          </Piece>
          {/* Vòi cuốn bông sen. */}
          <Piece box={box} pivot={[-61, -84]} className="theme-rock hungvuong-trunk">
            <Lotus x={-94} y={-50} s={0.66} turn={-10} />
            <path
              d="M-61-84Q-60-58-66-40-76-24-88-32-94-38-92-50"
              fill="none"
              stroke="#7c809e"
              strokeWidth="15.500"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M-61-84Q-60-58-66-40-76-24-88-32-94-38-92-50"
              fill="none"
              stroke="#a0a4c0"
              strokeWidth="13"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M-66-70h10M-66-60h10M-68-50l10 2M-72-40l9 5"
              stroke="#7c809e"
              strokeWidth="1.900"
              strokeLinecap="round"
            />
          </Piece>
          <Piece box={box} pivot={[-60, -90]} className="quockhanh-blink">
            <ellipse cx="-73" cy="-90" rx="4.200" ry="5.400" fill={INK} />
            <ellipse cx="-49" cy="-90" rx="4.200" ry="5.400" fill={INK} />
            <circle cx="-74.500" cy="-92" r="1.700" fill="#fff" />
            <circle cx="-50.500" cy="-92" r="1.700" fill="#fff" />
          </Piece>
          <Piece box={box} pivot={[-32, -100]} className="theme-rock hungvuong-ear">
            <path
              d="M-34-112Q-8-122-2-100 2-76-20-68-34-72-34-88z"
              fill="#a4a8c4"
              stroke="#7c809e"
              strokeWidth="1.600"
            />
            <path d="M-28-106Q-10-112-8-98-8-82-20-76-28-82-28-92z" fill="#f4b8c0" />
          </Piece>
        </PieceGroup>
      </PieceGroup>
    </>
  );
}

const horseLeg = (x: number, far: boolean) => ({
  x,
  far,
  art: (
    <>
      <path
        d={`M${x - 7}-46H${x + 7}L${x + 4.5}-8H${x - 4.5}z`}
        fill={far ? '#cfc4d8' : '#f0eaf4'}
      />
      <path d={`M${x - 5.5}-9H${x + 5.5}L${x + 7} 0H${x - 8}z`} fill="#e0402c" />
    </>
  ),
});

const HORSE_LEGS = [
  horseLeg(-24, true),
  horseLeg(36, true),
  horseLeg(-12, false),
  horseLeg(48, false),
];

/** Chín lọn bờm đỏ dọc theo cổ. */
const MANE = [
  [-52, -118, -30],
  [-44, -119, -8],
  [-36, -115, 14],
  [-30, -108, 24],
  [-26, -100, 30],
  [-23, -92, 34],
  [-20, -84, 38],
  [-16, -76, 44],
  [-11, -69, 52],
] as const;

/** Ngựa chín hồng mao, đi sang trái. */
export function RedManeHorse() {
  const box = HORSE_BOX;
  return (
    <>
      <Legs box={box} legs={HORSE_LEGS} top={-44} far />
      <Piece box={box} pivot={[54, -66]} className="theme-rock quockhanh-wave">
        <path
          d="M52-70Q74-76 76-52 76-36 82-26 66-24 62-40 60-54 50-58z"
          fill="url(#hungvuong-red)"
        />
        <path
          d="M60-64Q70-58 69-40"
          fill="none"
          stroke="#ffb03c"
          strokeWidth="2.600"
          strokeLinecap="round"
        />
      </Piece>
      <Legs box={box} legs={HORSE_LEGS} top={-44} far={false} />
      <PieceGroup box={box} pivot={[10, -40]} className="theme-rock hungvuong-lumber" delay={-1.3}>
        <Piece box={box}>
          <path
            d="M-34-60Q-34-78-8-76 20-72 40-78 62-76 60-54 58-34 34-36 10-30-14-36-34-40-34-60z"
            fill="url(#hungvuong-horse)"
          />
          <path d="M-4-77Q14-73 32-77L36-46Q14-38-6-46z" fill="url(#hungvuong-green)" />
          <path d="M-6-49Q14-41 36-49" fill="none" stroke="#ffd43c" strokeWidth="3.600" />
          <path d={drumStar(10, 8, 3.2)} transform="translate(15 -60)" fill="#ffd43c" />
        </Piece>
        <PieceGroup box={box} pivot={[-24, -66]} className="theme-rock quockhanh-head">
          <Piece box={box}>
            {MANE.map(([x, y, turn], i) => (
              <path
                key={x}
                transform={`translate(${x} ${y}) rotate(${turn})`}
                d="M-7 6Q-8-10 4-14 1-6 9-4 8 4 5 10z"
                fill={i % 2 ? '#f7543f' : '#d42a20'}
              />
            ))}
            <path
              d="M-36-56Q-38-74-46-82-58-78-68-74-80-74-80-86-78-96-66-98-60-116-42-116-28-110-24-88-18-72-10-60z"
              fill="url(#hungvuong-horse)"
            />
            <path d="M-48-114L-52-128-40-118zM-38-116L-34-128-30-112z" fill="#e8dfee" />
            <path d="M-44-114Q-58-112-58-100-50-104-46-110z" fill="#d42a20" />
            <path d="M-80-86Q-80-75-68-74-62-78-64-94-78-96-80-86z" fill="#f4c0c8" />
            <circle cx="-74" cy="-87" r="1.800" fill="#8a4a5c" />
            <path
              d="M-76-79Q-71-76-66-79"
              fill="none"
              stroke="#8a4a5c"
              strokeWidth="1.800"
              strokeLinecap="round"
            />
            <circle cx="-49" cy="-88" r="4" fill="#ff8f86" opacity="0.5" />
            <path
              d="M-64-97L-40-79M-46-84Q-30-80-24-70"
              fill="none"
              stroke="#c98a2c"
              strokeWidth="2.600"
            />
          </Piece>
          <Piece box={box} pivot={[-54, -96]} className="quockhanh-blink">
            <ellipse cx="-54" cy="-97" rx="3.800" ry="5" fill={INK} />
            <circle cx="-55.400" cy="-99" r="1.500" fill="#fff" />
          </Piece>
        </PieceGroup>
      </PieceGroup>
    </>
  );
}

/** Chân gà: `spurs` là số cựa vàng xòe quanh cẳng. */
const roosterLeg = (x: number, spurs: number) => ({
  x,
  far: x < 4,
  art: (
    <>
      <path
        d={`M${x}-28V-3M${x - 9} 0L${x}-4 ${x + 8} 0M${x}-4V0`}
        fill="none"
        stroke="#f0902c"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {Array.from({ length: spurs }, (_, i) => {
        const side = i % 2 ? 1 : -1;
        return (
          <path
            key={i}
            d={`M${x + side} ${-23 + i * 4}L${x + side * 10} ${-26.5 + i * 4} ${x + side} ${-18 + i * 4}z`}
            fill="#ffd43c"
            stroke="#c9781e"
            strokeWidth="0.600"
          />
        );
      })}
    </>
  ),
});

const ROOSTER_LEGS = [roosterLeg(-4, 4), roosterLeg(10, 5)];

/** Gà chín cựa, đi sang trái. */
export function Rooster() {
  const box = ROOSTER_BOX;
  return (
    <>
      <Legs box={box} legs={ROOSTER_LEGS} top={-26} far />
      <Legs box={box} legs={ROOSTER_LEGS} top={-26} far={false} />
      <PieceGroup box={box} pivot={[4, -28]} className="theme-rock hungvuong-lumber" delay={-0.7}>
        <Piece box={box} pivot={[18, -44]} className="theme-rock quockhanh-head">
          <path d="M16-34Q48-34 46-6 38-22 18-28z" fill="#2a6cc0" />
          <path d="M16-38Q54-48 48-20 38-34 18-32z" fill="#3aa07c" />
          <path d="M14-44Q50-66 50-38 36-46 18-36z" fill="#2c7040" />
          <path d="M12-48Q36-82 46-60 32-60 20-42z" fill="#e0402c" />
          <path d="M10-50Q20-80 34-76 24-66 18-46z" fill="#ffb03c" />
        </Piece>
        <Piece box={box}>
          <path
            d="M-22-60Q-8-66-4-50 10-46 24-50 26-26 4-22-18-22-22-40-24-50-22-60z"
            fill="url(#hungvuong-tunic)"
          />
          <path d="M-22-62Q-10-68-3-50-6-34-12-36-14-30-18-36-22-34-23-42z" fill="#ffc93c" />
        </Piece>
        <Piece box={box} pivot={[6, -42]} className="theme-rock hungvuong-ear">
          <path d="M0-46Q16-46 24-36 14-24 4-28-6-34 0-46z" fill="#c4401f" />
          <path
            d="M6-34Q14-32 20-36M4-39Q12-38 18-41"
            fill="none"
            stroke="#ffc93c"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </Piece>
        <PieceGroup box={box} pivot={[-16, -56]} className="theme-rock quockhanh-head">
          <Piece box={box}>
            <path
              d="M-26-76Q-34-88-26-90-22-88-22-84-20-94-13-92-11-88-13-84-6-90-2-84-2-78-8-74z"
              fill="#e0301f"
            />
            <path d="M-31-64Q-31-79-17-79T-3-64Q-3-50-17-50T-31-64z" fill="#ffd866" />
            <path d="M-31-68L-45-62-30-57z" fill="#f0902c" />
            <path d="M-32-57Q-37-48-31-46-26-48-27-56z" fill="#e0301f" />
            <circle cx="-13" cy="-59" r="3.400" fill="#ff8f6c" opacity="0.7" />
          </Piece>
          <Piece box={box} pivot={[-22, -67]} className="quockhanh-blink">
            <ellipse cx="-22" cy="-67" rx="3" ry="3.900" fill={INK} />
            <circle cx="-23" cy="-68.500" r="1.200" fill="#fff" />
          </Piece>
        </PieceGroup>
      </PieceGroup>
    </>
  );
}

const IRON = 'url(#hungvuong-steel)';
const IRON_FAR = 'url(#hungvuong-steeldark)';

/** Thánh Gióng cưỡi ngựa sắt phun lửa bay về trời, tay cầm tre đằng ngà. */
export function GiongRider() {
  const box = GIONG_BOX;
  return (
    <>
      <Piece box={box} pivot={[-60, 30]} className="theme-rock hungvuong-wake">
        <path
          d={blobs([
            [-134, 40, 14],
            [-112, 34, 20],
            [-84, 40, 22],
            [-54, 48, 20],
            [-26, 54, 16],
            [-150, 48, 9],
          ])}
          fill="#fff6e2"
          opacity="0.92"
        />
        <path d="M-156 58Q-90 74 2 62 -30 50-90 52z" fill="#ffdca4" opacity="0.8" />
      </Piece>
      <Piece box={box} pivot={[42, -18]} className="theme-beat hungvuong-gallop">
        <path
          d="M34-24L74-8 88 18"
          fill="none"
          stroke={IRON_FAR}
          strokeWidth="13"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M82 16L96 14 98 28 84 28z" fill="#4c5876" />
      </Piece>
      <Piece box={box} pivot={[-44, -14]} className="theme-beat hungvuong-gallop-back">
        <path
          d="M-40-18L-72 10-104 12"
          fill="none"
          stroke={IRON_FAR}
          strokeWidth="13"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M-102 4L-116 4-118 20-104 20z" fill="#4c5876" />
      </Piece>
      <Piece box={box} pivot={[-62, -44]} className="theme-rock quockhanh-wave">
        <path
          d="M-58-50Q-84-70-112-56-98-54-94-46-116-46-128-30-108-34-98-26-108-20-108-8-88-24-58-36z"
          fill="url(#hungvuong-flame)"
        />
      </Piece>
      <Piece box={box}>
        <path
          d="M-68-34Q-66-58-36-56-6-50 24-58 56-58 58-32 56-4 26-4-4 2-34-2-68-4-68-34z"
          fill={IRON}
        />
        <path
          d="M-40-55Q-48-28-36-3M30-58Q40-32 28-5"
          fill="none"
          stroke="#7484a4"
          strokeWidth="2.600"
        />
        <path
          d="M-58-42h.1M-60-28h.1M-56-14h.1M46-46h.1M49-32h.1M44-17h.1"
          stroke="#6c7a98"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path d="M-34-57Q-6-50 26-58L30-28Q-4-16-36-27z" fill="url(#hungvuong-red)" />
        <path d="M-36-30Q-4-19 30-31" fill="none" stroke="#ffd43c" strokeWidth="3.600" />
      </Piece>
      <Piece box={box} pivot={[36, -14]} className="theme-beat hungvuong-gallop-back">
        <path
          d="M34-20L82-26 104-6"
          fill="none"
          stroke={IRON}
          strokeWidth="14"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M98-10L112-14 118 0 104 4z" fill="#5c6a88" />
      </Piece>
      <Piece box={box} pivot={[-46, -14]} className="theme-beat hungvuong-gallop">
        <path
          d="M-46-16L-58 20-88 32"
          fill="none"
          stroke={IRON}
          strokeWidth="14"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M-84 24L-98 26-98 42-84 41z" fill="#5c6a88" />
      </Piece>
      <PieceGroup box={box} pivot={[44, -44]} className="theme-rock quockhanh-head">
        <Piece box={box} pivot={[128, -72]} className="theme-beat hungvuong-fire">
          <path
            d="M116-78Q134-96 156-88 148-82 158-74 148-70 156-60 138-58 116-70z"
            fill="url(#hungvuong-flame)"
          />
          <path d="M118-76Q130-84 142-78 136-74 142-68 130-66 118-71z" fill="#fff3a0" />
        </Piece>
        <Piece box={box}>
          <path
            d="M24-48Q30-80 46-94 34-100 26-114 44-112 50-104 48-116 56-126 62-114 66-108 58-84 44-52z"
            fill="url(#hungvuong-flame)"
          />
          <path
            d="M30-44Q34-76 56-98 72-110 88-100L118-82Q124-74 118-64 108-58 96-62L78-68Q66-52 58-28z"
            fill={IRON}
          />
          <path d="M62-102L62-120 76-106z" fill={IRON_FAR} />
          <path
            d="M100-90Q92-76 98-62M46-82Q58-70 72-66"
            fill="none"
            stroke="#7484a4"
            strokeWidth="2.600"
          />
          <circle cx="112" cy="-78" r="2.400" fill="#4c5876" />
          <path
            d="M104-66Q111-65 116-70"
            fill="none"
            stroke="#4c5876"
            strokeWidth="2.200"
            strokeLinecap="round"
          />
          <path
            d="M44-60h.1M54-72h.1M52-50h.1"
            stroke="#6c7a98"
            strokeWidth="4.600"
            strokeLinecap="round"
          />
          <path d="M98-74Q60-52 22-58" fill="none" stroke="#a8201c" strokeWidth="2.800" />
        </Piece>
        <Piece box={box} pivot={[84, -86]} className="quockhanh-blink">
          <ellipse cx="84" cy="-86" rx="4.600" ry="5.800" fill={INK} />
          <circle cx="82.400" cy="-88.400" r="1.900" fill="#fff" />
        </Piece>
      </PieceGroup>
      <Place scene={box} box={FOLK_BOX} x={-8} y={-24} s={1}>
        <Folk look="giong" holds="bamboo" riding />
      </Place>
      <Piece box={box}>
        <path
          d="M-10-46Q4-44 6-20"
          fill="none"
          stroke={HAND}
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path d="M1-22Q12-24 16-14L2-13z" fill="#8a5430" />
      </Piece>
    </>
  );
}

const ROWERS = [-104, -62, 24, 66] as const;

/** Người chèo thuyền đội mũ lông chim, vẽ ít nét; cằm ở gốc. */
function Rower({
  x,
  y,
  s = 1,
  colors,
}: {
  x: number;
  y: number;
  s?: number;
  colors: readonly string[];
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-12 22Q-13-1 0-1T12 22z" fill="url(#hungvuong-tunic)" />
      <path d="M-11 9H11" stroke="#ffd43c" strokeWidth="3.400" />
      <g transform="translate(0 -14) scale(0.72)">
        <FeatherFan colors={colors} />
      </g>
      <circle cy="-12" r="14" fill={HAIR} />
      <path d="M-12-10Q-12-20 0-20T12-10Q12 2 0 2T-12-10z" fill="#fcd6b2" />
      <path d="M-13-13Q-13-25 0-25T13-13Q0-19-13-13z" fill="#ffc93c" />
      <ellipse cx="-4" cy="-8.500" rx="2.200" ry="2.900" fill={INK} />
      <ellipse cx="6" cy="-8.500" rx="2.200" ry="2.900" fill={INK} />
      <circle cx="-8" cy="-4" r="2.400" fill="#ff8f86" opacity="0.65" />
      <circle cx="9.500" cy="-4" r="2.200" fill="#ff8f86" opacity="0.65" />
      <path d="M-3-3.500Q1-2 5-3.500 4 1.500 1 1.500T-3-3.500z" fill="#a8243a" />
    </g>
  );
}

const PLUMES = [
  ['#fff6e0', '#e8483a', '#fff6e0', '#e8483a', '#fff6e0'],
  ['#ffc93c', '#fff6e0', '#3aa07c', '#fff6e0', '#ffc93c'],
] as const;

/** Thuyền Đông Sơn mũi đầu chim, bơi sang phải; người giữa gõ trống giữ nhịp. */
export function DongSonBoat() {
  const box = BOAT_BOX;
  return (
    <PieceGroup box={box} pivot={[0, 0]} className="theme-rock hungvuong-boat">
      <Piece box={box}>
        {ROWERS.map((x, i) => (
          <Rower key={x} x={x} y={-34} s={0.94} colors={PLUMES[i % 2] ?? PLUMES[0]} />
        ))}
        <Rower x={-20} y={-52} s={1} colors={PLUMES[1]} />
        <path d="M-10-30Q-16-46-2-46T6-30z" fill="url(#hungvuong-bronze)" />
        <ellipse cx="-2" cy="-45" rx="9" ry="3" fill="#ffdf94" />
      </Piece>
      <Piece box={box}>
        <path
          d="M-150-14Q-176-34-172-72-160-56-154-70-150-52-140-58-142-36-126-26H122Q146-30 146-58 146-82 164-84 174-84 178-74L188-66 174-66Q166-60 168-44 168-10 128 4 60 12 0 12T-120 4Q-138-2-150-14z"
          fill="url(#hungvuong-bronze)"
          stroke="#7a4420"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M156-82Q148-96 134-94 142-88 146-78 138-82 130-78 140-72 146-62z" fill="#e8483a" />
        <circle cx="164" cy="-73" r="4" fill="#fff" />
        <circle cx="165" cy="-73" r="2.200" fill={INK} />
        <path d="M-132-19H134" stroke="#7a4420" strokeWidth="2.600" />
        <path
          d={Array.from({ length: 21 }, (_, i) => `M${-122 + i * 12}-13l5 9 5-9z`).join('')}
          fill="#7a4420"
          opacity="0.75"
        />
      </Piece>
      {[0, 1].map((side) => (
        <Piece
          key={side}
          box={box}
          pivot={[side ? 60 : -76, -22]}
          className="theme-beat hungvuong-paddle"
          delay={side * -0.12}
        >
          {ROWERS.filter((_, i) => i >> 1 === side).map((x) => (
            <g key={x}>
              <path
                d={`M${x + 2}-22L${x + 14}-26`}
                stroke={HAND}
                strokeWidth="6"
                strokeLinecap="round"
              />
              <path
                d={`M${x + 18}-38L${x + 4} 4`}
                stroke="#c98a4e"
                strokeWidth="3.600"
                strokeLinecap="round"
              />
              <path d={`M${x + 6}-2Q${x + 9} 6 ${x} 14 ${x - 6} 8 ${x + 1}-4z`} fill="#8a5430" />
            </g>
          ))}
        </Piece>
      ))}
    </PieceGroup>
  );
}

/** Sơn Tinh dâng núi: cột đá nhô lên từ từ. */
export function PlacedMountainLord(props: ActorProps) {
  const box = DUEL_BOX;
  return (
    <Place {...props} box={box}>
      <PieceGroup box={box} className="hungvuong-rise">
        <Piece box={box}>
          <path d="M-44 40L-40-44-28-74 28-76 40-50 46 40z" fill="url(#hungvuong-rock)" />
          <path d="M8-76L28-76 40-50 46 40H16L22-40z" fill="#5c4438" opacity="0.32" />
          <path
            d="M-40-36L-22-30-26-10M22-40L6-28 12-4M-30 0L-10-6"
            fill="none"
            stroke="#5c4438"
            strokeWidth="2.400"
            strokeLinecap="round"
            opacity="0.6"
          />
          <path
            d="M-34-68Q-38-82-22-80-12-88 0-81 14-88 24-80 38-80 34-68 26-60 20-68 12-58 4-67-6-58-12-67-24-58-34-68z"
            fill="url(#hungvuong-leaf)"
          />
        </Piece>
        <PlacedFolk
          look="sontinh"
          holds="staff"
          riding={false}
          scene={box}
          x={0}
          y={-74}
          s={0.78}
        />
      </PieceGroup>
      <Piece box={box}>
        <path
          d="M-84 6L-70-26-50-34-36-14-20-22-6 6zM10 6L20-20 40-28 58-34 76-14 88 6z"
          fill="url(#hungvuong-rock)"
        />
        <path
          d="M-70-26L-50-34-40-20-52-22-58-14zM40-28L58-34 72-18 60-20 52-14z"
          fill="url(#hungvuong-leaf)"
        />
      </Piece>
    </Place>
  );
}

/** Thủy Tinh cưỡi sóng, cá nhảy theo. */
export function PlacedWaterLord(props: ActorProps) {
  const box = DUEL_BOX;
  return (
    <Place {...props} box={box}>
      <Piece box={box} pivot={[0, 0]} className="theme-rock hungvuong-swell" delay={-2.6}>
        <path d="M-108 8Q-104-40-70-52-30-60 10-34 44-44 70-30 96-16 108 8z" fill="#2f94c4" />
      </Piece>
      <PieceGroup box={box} pivot={[0, 0]} className="theme-rock hungvuong-swell">
        <Piece box={box}>
          <path
            d="M-92 8Q-84-60-26-78 34-92 62-58 68-46 58-36 54-52 36-52 18-46 28-26 48-8 96 8z"
            fill="url(#hungvuong-wave)"
          />
          <path
            d="M-70-10Q-52-52-6-62M-44-4Q-30-36 4-44M-16-2Q-8-18 10-24"
            fill="none"
            stroke="#eafcff"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path
            d={blobs([
              [62, -46, 10],
              [55, -57, 10],
              [44, -66, 9],
              [32, -72, 8],
              [66, -35, 7],
              [20, -77, 6],
            ])}
            fill="#ffffff"
          />
        </Piece>
        <PlacedFolk
          look="thuytinh"
          holds="orb"
          scene={box}
          x={-14}
          y={-76}
          s={0.78}
          riding={false}
        />
      </PieceGroup>
      <Piece box={box} pivot={[-70, 0]} className="hungvuong-leap">
        <path
          d="M-84-14Q-74-30-58-24-50-18-46-22-44-14-48-8-54-12-60-8-74-4-84-14z"
          fill="#ff8a3c"
        />
        <path d="M-72-26Q-66-34-60-25z" fill="#ffd43c" />
        <circle cx="-77" cy="-16" r="2" fill={INK} />
      </Piece>
      <Piece box={box}>
        <path
          d="M-110 8Q-104-10-88-6-78-18-62-6-46-16-32-4-16-16 0-4 16-16 32-4 46-16 62-6 78-18 88-6 104-10 110 8z"
          fill="#7fdcee"
        />
        <path
          d="M-104 0Q-96-10-88-6-78-18-62-6-46-16-32-4-16-16 0-4 16-16 32-4 46-16 62-6 78-18 88-6 98-10 104 0"
          fill="none"
          stroke="#fff"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </Piece>
    </Place>
  );
}

const FLOCK_BOX: Box = [-210, -100, 420, 200];

/** [x, y, cỡ, trễ] của từng con trong đàn, con đầu đàn ở bên phải. */
const FLOCK = [
  [130, 0, 1.1, 0],
  [56, -36, 0.94, -0.3],
  [50, 34, 0.94, -0.2],
  [-22, -64, 0.84, -0.5],
  [-30, 62, 0.84, -0.1],
  [-118, -4, 0.8, -0.4],
] as const;

/** Đàn chim Lạc bay thành hình chữ V. */
export function LacFlock() {
  return FLOCK.map(([x, y, s, delay], i) => (
    <Place
      key={x}
      scene={FLOCK_BOX}
      box={LAC_BOX}
      x={x}
      y={y}
      s={s}
      className="theme-rock quockhanh-hover"
      delay={delay * 8}
    >
      <LacBird color={i % 2 ? 'white' : 'gold'} delay={delay} />
    </Place>
  ));
}

export const FLOCK_RATIO = `${FLOCK_BOX[2]} / ${FLOCK_BOX[3]}`;
