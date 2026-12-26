import type { ReactNode } from 'react';
import {
  BalloonBunch,
  ConeHat,
  HandFlag,
  Lotus,
  MusicNote,
  SnareDrum,
  WavingFlag,
} from './quockhanh-art';
import {
  COPTER_BOX,
  DAD_BOX,
  DIVER_BOX,
  FLAG,
  FLOAT_BOX,
  flagStar,
  JETS_BOX,
  KID_BOX,
} from './quockhanh-shapes';
import { type ActorProps, type Box, Piece, PieceGroup, Place } from './rig';
import { rays } from './trungthu-shapes';

/** Nhân vật của theme Quốc khánh, đứng trên gốc (0, 0); màu chuyển lấy từ `ArtDefs`. */

const INK = '#3a2436';
const HAIR = '#33222e';
const SHADOW = '#3a1410';

/**
 * Trang phục: áo cờ đỏ sao vàng, đội viên khăn quàng đỏ, áo dài nón lá, H'Mông, Tây Nguyên, áo bà ba khăn
 * rằn, chú bộ đội, ông cựu chiến binh.
 */
export type KidLook =
  'tee' | 'pioneer' | 'aodai' | 'hmong' | 'highland' | 'baba' | 'soldier' | 'veteran';

/** Đồ cầm ở tay phải; `drum` thì cả hai tay đánh trống. */
export type Holding =
  'flag' | 'banner' | 'lotus' | 'umbrella' | 'gong' | 'balloons' | 'drum' | 'horn' | 'salute';

const SKIN = 'url(#quockhanh-skin)';
const TAN = 'url(#quockhanh-tan)';

const LOOKS: Record<
  KidLook,
  { skin: string; leg: string; shoe: string; sleeve: string; hand: string; hair: string }
> = {
  tee: {
    skin: SKIN,
    leg: '#fbcfa8',
    shoe: '#ffffff',
    sleeve: '#ee3a2c',
    hand: '#fbcba4',
    hair: HAIR,
  },
  pioneer: {
    skin: SKIN,
    leg: '#33509e',
    shoe: '#ffffff',
    sleeve: '#ffffff',
    hand: '#fbcba4',
    hair: HAIR,
  },
  aodai: {
    skin: SKIN,
    leg: '#fff8ee',
    shoe: '#f5a92c',
    sleeve: '#f57aa3',
    hand: '#fbcba4',
    hair: HAIR,
  },
  hmong: {
    skin: SKIN,
    leg: '#3b3458',
    shoe: '#c4161a',
    sleeve: '#3b3458',
    hand: '#fbcba4',
    hair: HAIR,
  },
  highland: {
    skin: TAN,
    leg: '#e9ae7c',
    shoe: '#7f4627',
    sleeve: '#e9ae7c',
    hand: '#e9ae7c',
    hair: '#2a1c22',
  },
  baba: {
    skin: SKIN,
    leg: '#332c48',
    shoe: '#c98f45',
    sleeve: '#9a5fd6',
    hand: '#fbcba4',
    hair: HAIR,
  },
  soldier: {
    skin: SKIN,
    leg: '#5d8644',
    shoe: '#33402c',
    sleeve: '#6c9650',
    hand: '#fbcba4',
    hair: HAIR,
  },
  veteran: {
    skin: SKIN,
    leg: '#4f7440',
    shoe: '#4a3428',
    sleeve: '#6c9650',
    hand: '#f6c79e',
    hair: '#f4f4fa',
  },
};

function Leg({ x, look }: { x: number; look: KidLook }) {
  const { leg, shoe } = LOOKS[look];
  return (
    <>
      <path d={`M${x - 4.7}-26h9.400V-4h-9.400z`} fill={leg} />
      {look === 'tee' && <path d={`M${x - 5.7}-26h11.400V-13h-11.400z`} fill="#3f6fc0" />}
      {look === 'hmong' && <path d={`M${x - 4.7}-9h9.400`} stroke="#ffd43c" strokeWidth="2.600" />}
      <path
        d={`M${x - 5.5}-6h9.500q5 1 5 6h-14.500z`}
        fill={shoe}
        stroke={shoe === '#ffffff' ? '#c9d2e4' : 'none'}
        strokeWidth="0.8"
      />
    </>
  );
}

type Point = readonly [number, number];

function Arm({ look, from: [x, y], to: [tx, ty] }: { look: KidLook; from: Point; to: Point }) {
  const { sleeve, hand } = LOOKS[look];
  const short = look === 'tee' || look === 'pioneer';
  const k = short ? 0.5 : 1;
  return (
    <>
      {short && (
        <path
          d={`M${x} ${y}L${tx} ${ty}`}
          stroke={hand}
          strokeWidth="6.600"
          strokeLinecap="round"
        />
      )}
      <path
        d={`M${x} ${y}L${x + (tx - x) * k} ${y + (ty - y) * k}`}
        stroke={sleeve}
        strokeWidth="9"
        strokeLinecap="round"
      />
      {look === 'pioneer' && (
        <path
          d={`M${x} ${y}L${x + (tx - x) * k} ${y + (ty - y) * k}`}
          stroke="#cdd7ea"
          strokeWidth="1"
          strokeLinecap="round"
          transform="translate(0 4.400)"
        />
      )}
      {look === 'hmong' && (
        <path
          d={`M${x + (tx - x) * 0.55} ${y + (ty - y) * 0.55}L${x + (tx - x) * 0.72} ${y + (ty - y) * 0.72}`}
          stroke="#ff5f8a"
          strokeWidth="9"
        />
      )}
      {look === 'highland' && (
        <path
          d={`M${x + (tx - x) * 0.68} ${y + (ty - y) * 0.68}L${x + (tx - x) * 0.78} ${y + (ty - y) * 0.78}`}
          stroke="#ffd43c"
          strokeWidth="9"
        />
      )}
      <circle cx={tx} cy={ty} r="5" fill={hand} />
    </>
  );
}

function Torso({ look }: { look: KidLook }) {
  switch (look) {
    case 'tee':
      return (
        <>
          <path d="M-12-50Q0-53 12-50L14.500-20Q0-17-14.500-20z" fill={FLAG.red} />
          <path d={flagStar(9, 0, -34)} fill={FLAG.star} />
        </>
      );
    case 'pioneer':
      return (
        <>
          <path d="M-12-50Q0-53 12-50L14-21H-14z" fill="url(#quockhanh-white)" />
          <path d="M-14-26H14V-20H-14z" fill="#33509e" />
          <path d="M-10-51Q0-44 10-51L11-45Q0-37-11-45z" fill="#e8281f" />
          <path d="M-2-42L-9-25-3-28 0-40 4-27 9-29 2-42z" fill="#e8281f" />
          <circle cy="-42" r="3" fill="#b8141a" />
        </>
      );
    case 'aodai':
      return (
        <>
          <path d="M-12-26H12V-8H-12z" fill="#fff8ee" />
          <path d="M-10-50Q0-53 10-50L12-28 17-7Q0-2-17-7L-12-28z" fill="url(#quockhanh-pink)" />
          <path d="M-4-52H4V-47H-4z" fill="#ee5f8f" />
          <path d="M0-47Q8-44 11-38" fill="none" stroke="#c23a6e" strokeWidth="1.500" />
          {[
            [-5, -34],
            [5, -22],
            [-7, -15],
          ].map(([x, y]) => (
            <path
              key={x}
              d={rays(5, 0.5, 2.6)}
              transform={`translate(${x} ${y})`}
              stroke="#fff3c4"
              strokeWidth="2.600"
              strokeLinecap="round"
            />
          ))}
        </>
      );
    case 'hmong':
      return (
        <>
          <path d="M-11-32H11L21-9Q0-3-21-9z" fill="#e8387a" />
          <path
            d="M-14-24H14L16.500-19H-16.500zM-18.500-14H18.500L20-10Q0-5-20-10z"
            fill="#ffd43c"
          />
          <path d="M-16.500-19H16.500L18.500-14H-18.500z" fill="#37a7dc" />
          <path
            d="M-8-32L-13-7M0-32V-5M8-32L13-7"
            stroke="#8a1450"
            strokeWidth="1.300"
            opacity="0.5"
          />
          <path d="M-11-50Q0-53 11-50L12.500-30H-12.500z" fill="url(#quockhanh-ink)" />
          <path d="M-8-51L0-34 8-51" fill="none" stroke="#ff5f8a" strokeWidth="4" />
          <path d="M-12.500-34H12.500V-29H-12.500z" fill="#5cc46a" />
          <path d="M-8-47Q0-36 8-47" fill="none" stroke="#e8edf6" strokeWidth="2.400" />
        </>
      );
    case 'highland':
      return (
        <>
          <path d="M-12-50Q0-53 12-50L13-24H-13z" fill={TAN} />
          <path
            d="M-12-50L-5-51-3-24H-13.500zM12-50L5-51 3-24H13.500z"
            fill="url(#quockhanh-ink)"
          />
          <path d="M-6-50L-4.500-26M6-50L4.500-26" stroke="#e8281f" strokeWidth="2.600" />
          <path d="M-13-38H-5M13-38H5" stroke="#ffd43c" strokeWidth="2" />
          <path d="M-14-27H14L15-14H-15z" fill="url(#quockhanh-ink)" />
          <path d="M-14.500-19H14.500" stroke="#e8281f" strokeWidth="3" />
          <path d="M-5-27H5L6-9H-6z" fill="#e8281f" />
          <path d="M-5.500-15H5.500M-5-21H5" stroke="#ffd43c" strokeWidth="1.800" />
          <path
            d="M-7-48Q0-39 7-48"
            fill="none"
            stroke="#fff6dc"
            strokeWidth="2.600"
            strokeDasharray="0.1 3.400"
            strokeLinecap="round"
          />
        </>
      );
    case 'baba':
      return (
        <>
          <path d="M-11-50Q0-53 11-50L15-20Q0-17-15-20z" fill="url(#quockhanh-purple)" />
          <path d="M0-49V-19" stroke="#6a35ac" strokeWidth="1.500" />
          <path
            d="M2-40h1M2-33h1M2-26h1"
            stroke="#fff3c4"
            strokeWidth="2.400"
            strokeLinecap="round"
          />
          <path d="M-12-51Q0-43 12-51L12-45Q0-37-12-45z" fill="#fdfbff" />
          <path d="M-9-45L-14-24-7-23-4-42z" fill="#fdfbff" />
          <path
            d="M-10-49.500Q0-42 10-49.500M-11-46.500Q0-39 11-46.500M-7-48v5M0-45v5M7-48v5M-11-38h6M-12-31h6M-8-43l-3 19"
            fill="none"
            stroke="#3b3458"
            strokeWidth="1.300"
          />
        </>
      );
    case 'soldier':
    case 'veteran':
      return (
        <>
          <path d="M-12-50Q0-53 12-50L14-20H-14z" fill="url(#quockhanh-army)" />
          <path d="M0-48V-21" stroke="#3f6130" strokeWidth="1.400" />
          <path d="M-9-51L0-44-7-41zM9-51L0-44 7-41z" fill="#b9d592" />
          {look === 'soldier' && (
            <>
              <path d="M-14-29H14V-24H-14z" fill="#6b4526" />
              <path d="M-4-30H4V-23H-4z" fill="#ffd43c" />
              <path
                d="M-10-41H-3V-34H-10zM3-41H10V-34H3z"
                fill="none"
                stroke="#3f6130"
                strokeWidth="1.300"
              />
            </>
          )}
          {look === 'veteran' &&
            [
              [-9, '#e8281f'],
              [-3.5, '#ffd43c'],
              [4.5, '#e8281f'],
            ].map(([x, fill]) => (
              <g key={x} transform={`translate(${x} -39)`}>
                <path d="M-2-2.500h4.200v5h-4.200z" fill={fill as string} />
                <circle
                  cy="5"
                  r="2.800"
                  fill="url(#quockhanh-gold)"
                  stroke="#c98a1c"
                  strokeWidth="0.7"
                />
              </g>
            ))}
        </>
      );
  }
}

const SMILE = 'M-6.500-57.500Q0-55 6.500-57.500 6-48.500 0-48.500T-6.500-57.500z';

function Face({ look }: { look: KidLook }) {
  const { skin, hair } = LOOKS[look];
  const flagCheek = look === 'tee';
  return (
    <>
      <circle cx="-19" cy="-64" r="4.200" fill={skin} />
      <circle cx="19" cy="-64" r="4.200" fill={skin} />
      <path d="M-19-68Q-19-86 0-86T19-68Q19-46 0-46T-19-68z" fill={skin} />
      <circle cx="-12.500" cy="-57.500" r="4" fill="#ff8f86" opacity="0.6" />
      <circle cx="12.500" cy="-57.500" r="4" fill="#ff8f86" opacity="0.6" />
      {flagCheek && (
        <g transform="translate(12.500 -57.500) rotate(-8)">
          <path d="M-4-2.700h8v5.400h-8z" fill={FLAG.red} />
          <path d={flagStar(2.2)} fill={FLAG.star} />
        </g>
      )}
      <path d={SMILE} fill="#a8243a" />
      <path d="M-5.400-57.200Q0-55 5.400-57.200L4.700-55Q0-53.500-4.700-55z" fill="#fff" />
      <path
        d="M-11.500-74q3.500-2.400 6.500-.6M11.500-74q-3.500-2.400-6.500-.6"
        fill="none"
        stroke={hair}
        strokeWidth={look === 'veteran' ? 3 : 1.9}
        strokeLinecap="round"
      />
      {look === 'veteran' && (
        <path
          d="M0-58.500Q-5-62-11-57-6-55 0-57 6-55 11-57 5-62 0-58.500z"
          fill="#fbfbff"
          stroke="#d3d6e6"
          strokeWidth="0.6"
        />
      )}
    </>
  );
}

function Eyes() {
  return (
    <>
      <ellipse cx="-8" cy="-65.500" rx="3.500" ry="4.500" fill={INK} />
      <ellipse cx="8" cy="-65.500" rx="3.500" ry="4.500" fill={INK} />
      <circle cx="-9.200" cy="-67.400" r="1.500" fill="#fff" />
      <circle cx="6.800" cy="-67.400" r="1.500" fill="#fff" />
    </>
  );
}

function BackHair({ look }: { look: KidLook }) {
  switch (look) {
    case 'aodai':
      return <path d="M-20-70Q-23-54-19-46H19Q23-54 20-70z" fill={HAIR} />;
    case 'hmong':
      return <path d="M-20-68Q-23-52-17-46H17Q23-52 20-68z" fill={HAIR} />;
    case 'baba':
      return (
        <>
          <circle cy="-70" r="21" fill={HAIR} />
          <path d="M14-58Q27-52 24-34 20-26 15-31 20-44 11-52z" fill={HAIR} />
          <path d="M17-37l8 2" stroke="#ff8fb4" strokeWidth="3.600" strokeLinecap="round" />
        </>
      );
    default:
      return <circle cy="-70" r="21" fill={LOOKS[look].hair} />;
  }
}

/** Tóc mái, mũ và khăn. */
function Hat({ look }: { look: KidLook }) {
  switch (look) {
    case 'tee':
      return (
        <>
          <path
            d="M-20-66Q-22-91 1-91T20-66Q18-72 15-76 7-73 3-78-4-71-13-76-18-72-20-66z"
            fill={HAIR}
          />
          <path d="M-20.500-76Q0-85 20.500-76L20-69.500Q0-78-20-69.500z" fill={FLAG.red} />
          <path d={flagStar(4.2, 0, -77.5)} fill={FLAG.star} />
        </>
      );
    case 'pioneer':
      return (
        <>
          <path d="M-20-65Q-21-86 0-87T20-65Q18-72 14-76 4-71-13-76-18-72-20-65z" fill={HAIR} />
          <path d="M-20-80Q-14-98 4-99 18-95 21-79 0-87-20-80z" fill="url(#quockhanh-white)" />
          <path d="M-20-80Q0-88 21-79L20-75Q0-83-19-75.500z" fill="#e8281f" />
          <path d={flagStar(4, 1, -90)} fill="#ffc21f" />
        </>
      );
    case 'aodai':
      return (
        <>
          <path d="M-20-64Q-22-86 0-87T20-64Q18-74 12-78 0-72-12-78-18-74-20-64z" fill={HAIR} />
          <path
            d="M-19-72Q-20-54-9-45M19-72Q20-54 9-45"
            fill="none"
            stroke="#e8281f"
            strokeWidth="1.700"
          />
          <ConeHat y={-77} s={0.94} />
        </>
      );
    case 'hmong':
      return (
        <>
          <path d="M-20-65Q-20-84 0-85T20-65Q17-73 12-76 0-71-12-76-17-73-20-65z" fill={HAIR} />
          <path d="M-23-76Q-26-98 0-99T23-76Q0-87-23-76z" fill="url(#quockhanh-ink)" />
          <path d="M-23-78Q0-90 23-78L23-73Q0-85-23-73z" fill="#e8281f" />
          <path d="M-21-85Q0-97 21-85" fill="none" stroke="#ffd43c" strokeWidth="3" />
          <path d="M-18-91Q0-101 18-91" fill="none" stroke="#37a7dc" strokeWidth="2.600" />
          {[-22, -13, 0, 13, 22].map((x, i) => (
            <circle
              key={x}
              cx={x}
              cy={-74 - (1 - Math.abs(x) / 22) * 7}
              r="2.800"
              fill={['#ff8fb4', '#5cc46a', '#ffd43c', '#5cc46a', '#ff8fb4'][i]}
            />
          ))}
          <path d="M-24-73v9M24-73v9" stroke="#ff8fb4" strokeWidth="3" strokeLinecap="round" />
        </>
      );
    case 'highland':
      return (
        <>
          <path d="M9-80Q16-102 10-112 1-104 3-82z" fill="#5cbf5c" />
          <path d="M8-82Q11-98 9-108" stroke="#2f7d4a" strokeWidth="1.300" fill="none" />
          <path d="M-20-64Q-23-91 0-91T20-64Q18-72 14-76 0-73-14-76-18-72-20-64z" fill="#2a1c22" />
          <path d="M-21-76Q0-86 21-76L20.500-69Q0-79-20.500-69z" fill="#e8281f" />
          <path
            d="M-20-73Q0-82.500 20-73"
            fill="none"
            stroke="#ffd43c"
            strokeWidth="2.200"
            strokeDasharray="4 3"
          />
        </>
      );
    case 'baba':
      return (
        <>
          <path d="M-20-64Q-22-90 0-90T20-64Q18-73 13-77 5-70-13-76-18-72-20-64z" fill={HAIR} />
          <path d="M-17-80q-6-2-5-8 5 0 7 4 4-5 8-3-1 6-6 8z" fill="#ff8fb4" />
          <circle cx="-14.500" cy="-83" r="2.200" fill="#ffd43c" />
        </>
      );
    case 'soldier':
      return (
        <>
          <path d="M-20-65L-19-76H19L20-65Q18-71 15-73H-15Q-18-71-20-65z" fill={HAIR} />
          <path d="M-19-76Q-19-98 0-99T19-76Q0-82-19-76z" fill="url(#quockhanh-army)" />
          <path d="M-28-71Q-14-82 0-82T28-71Q14-76 0-76T-28-71z" fill="#5d8644" />
          <circle cy="-88" r="5.600" fill={FLAG.red} stroke="#ffd43c" strokeWidth="1.200" />
          <path d={flagStar(4.2, 0, -87.7)} fill={FLAG.star} />
        </>
      );
    case 'veteran':
      return (
        <path
          d="M-20-62Q-26-74-19-83-12-94 1-92 16-94 20-82 26-74 20-62 19-71 15-76 8-82 0-79-10-83-15-75-19-71-20-62z"
          fill="#f4f4fa"
          stroke="#d3d6e6"
          strokeWidth="0.8"
        />
      );
  }
}

function KidHead({ look, box = KID_BOX }: { look: KidLook; box?: Box }) {
  return (
    <PieceGroup box={box} pivot={[0, -48]} className="theme-rock quockhanh-head">
      <Piece box={box}>
        <BackHair look={look} />
        <Face look={look} />
      </Piece>
      <Piece box={box} pivot={[0, -65.5]} className="quockhanh-blink">
        <Eyes />
      </Piece>
      <Piece box={box}>
        <Hat look={look} />
      </Piece>
    </PieceGroup>
  );
}

const UMBRELLA = ['#ff5f8a', '#ffd43c', '#37a7dc', '#5cc46a', '#ff5f8a'];

/** Đồ cầm, đi liền với cánh tay phải. */
function Held({ holds }: { holds: Holding }) {
  switch (holds) {
    case 'flag':
      return <HandFlag x={27} y={-61} turn={8} />;
    case 'banner':
      return <HandFlag x={24} y={-50} turn={4} size={1.7} lift={24} flip />;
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
    case 'umbrella':
      return (
        <g transform="translate(28 -52) rotate(14)">
          <path d="M0 14V-62" stroke="#8a4a2a" strokeWidth="2.600" strokeLinecap="round" />
          {UMBRELLA.map((fill, i) => {
            const x = -42 + i * 16.8;
            return (
              <path
                key={i}
                d={`M0-74Q${(x * 1.02).toFixed(1)}-70 ${x}-40q8.400-7 16.800 0Q${((x + 16.8) * 1.02).toFixed(1)}-70 0-74z`}
                fill={fill}
              />
            );
          })}
          <path
            d="M-42-40q8.400-7 16.800 0t16.800 0 16.800 0 16.800 0 16.800 0"
            fill="none"
            stroke="#fff6e0"
            strokeWidth="1.600"
          />
          <circle cy="-75" r="2.800" fill="#ffd43c" />
        </g>
      );
    case 'gong':
      return (
        <g transform="translate(26 -34)">
          <path d="M-9-2L0-13 9-2" fill="none" stroke="#8a4a2a" strokeWidth="1.800" />
          <circle
            cy="8"
            r="14.500"
            fill="url(#quockhanh-gold)"
            stroke="#b97818"
            strokeWidth="1.800"
          />
          <circle cy="8" r="9.500" fill="none" stroke="#c98a1c" strokeWidth="1.400" />
          <circle cy="8" r="4.500" fill="#ffd75a" stroke="#c98a1c" strokeWidth="1.200" />
        </g>
      );
    case 'balloons':
      return <BalloonBunch x={27} y={-62} s={0.94} />;
    default:
      return null;
  }
}

const REACH: Record<Holding, { left: Point; right: Point }> = {
  flag: { left: [-31, -60], right: [27, -61] },
  banner: { left: [-27, -38], right: [24, -50] },
  lotus: { left: [-31, -59], right: [27, -36] },
  umbrella: { left: [-32, -52], right: [28, -52] },
  gong: { left: [-24, -40], right: [26, -46] },
  balloons: { left: [-32, -58], right: [27, -62] },
  drum: { left: [-16, -33], right: [16, -33] },
  horn: { left: [-20, -36], right: [18, -52] },
  salute: { left: [-19, -28], right: [18, -72] },
};

interface KidProps {
  look: KidLook;
  holds?: Holding;
  /** Hai chân bước đều. */
  marching?: boolean;
}

const DRUMSTICK = 'M0 0L-9 11';

/** Một bé (hoặc một người lớn, tùy `look`). */
export function Kid({ look, holds = 'flag', marching = false }: KidProps) {
  const box = KID_BOX;
  const { left, right } = REACH[holds];
  const drumming = holds === 'drum';
  const rightArm = (
    <>
      {holds === 'salute' ? (
        <>
          <path
            d="M11-45L30-54"
            stroke={LOOKS[look].sleeve}
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d="M30-54L20-70"
            stroke={LOOKS[look].sleeve}
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path d="M22-68L11-76" stroke={LOOKS[look].hand} strokeWidth="6" strokeLinecap="round" />
        </>
      ) : (
        <Arm look={look} from={[11, -45]} to={right} />
      )}
      {drumming && (
        <path
          d={DRUMSTICK}
          transform="translate(16 -33)"
          stroke="#c9824a"
          strokeWidth="2.600"
          strokeLinecap="round"
        />
      )}
    </>
  );
  return (
    <>
      {marching ? (
        [-6, 6].map((x) => (
          <Piece
            key={x}
            box={box}
            pivot={[x, -25]}
            className={`theme-beat ${x < 0 ? 'quockhanh-step' : 'quockhanh-step-back'}`}
          >
            <Leg x={x} look={look} />
          </Piece>
        ))
      ) : (
        <Piece box={box}>
          <ellipse rx="20" ry="3.800" fill={SHADOW} opacity="0.26" />
          <Leg x={-6.5} look={look} />
          <Leg x={6.5} look={look} />
        </Piece>
      )}
      {look === 'aodai' && (
        <Piece box={box}>
          <path d="M-17-56Q-23-38-17-24-8-20 0-21T17-24Q23-38 17-56z" fill={HAIR} />
        </Piece>
      )}
      {holds === 'gong' && (
        <Piece box={box} pivot={[26, -47]} className="theme-rock quockhanh-gong">
          <Held holds="gong" />
        </Piece>
      )}
      <Piece box={box}>
        <Torso look={look} />
        {drumming && <SnareDrum y={-20} s={0.98} />}
      </Piece>
      {holds === 'salute' && <KidHead look={look} />}
      <Piece
        box={box}
        pivot={[-11, -45]}
        className={drumming ? 'theme-beat quockhanh-beat-left' : 'theme-rock quockhanh-wave'}
      >
        <Arm look={look} from={[-11, -45]} to={left} />
        {drumming && (
          <path
            d="M0 0L9 11"
            transform="translate(-16 -33)"
            stroke="#c9824a"
            strokeWidth="2.600"
            strokeLinecap="round"
          />
        )}
        {holds === 'gong' && (
          <g transform="translate(-24 -40)">
            <path d="M0 0L-4-13" stroke="#8a4a2a" strokeWidth="2.600" strokeLinecap="round" />
            <circle cx="-4.500" cy="-15" r="4.500" fill="#e8281f" />
          </g>
        )}
      </Piece>
      {holds !== 'salute' && holds !== 'horn' && <KidHead look={look} />}
      {holds === 'gong' ? (
        <Piece box={box}>{rightArm}</Piece>
      ) : (
        holds !== 'horn' && (
          <Piece
            box={box}
            pivot={[11, -45]}
            className={
              drumming
                ? 'theme-beat quockhanh-beat-right'
                : holds === 'salute'
                  ? ''
                  : 'theme-rock quockhanh-hold'
            }
          >
            <Held holds={holds} />
            {rightArm}
          </Piece>
        )
      )}
      {holds === 'horn' && (
        <>
          <KidHead look={look} />
          <Piece box={box} pivot={[4, -52]} className="theme-beat quockhanh-horn">
            <path d="M4-54L30-62" stroke="#f0a81e" strokeWidth="5" strokeLinecap="round" />
            <path d="M26-64Q36-68 44-78L49-60Q38-60 28-57z" fill="url(#quockhanh-gold)" />
            <ellipse
              cx="46.500"
              cy="-69"
              rx="3"
              ry="9.500"
              transform="rotate(-16 46.500 -69)"
              fill="#d98a1c"
            />
            <path d="M12-56q2 9 9 5l3-7" fill="none" stroke="#f0a81e" strokeWidth="3" />
            {rightArm}
          </Piece>
        </>
      )}
    </>
  );
}

export function PlacedKid({ look, holds, ...props }: ActorProps & KidProps) {
  return (
    <Place
      {...props}
      box={KID_BOX}
      className={`theme-rock quockhanh-body ${props.className ?? ''}`}
    >
      <Kid look={look} holds={holds} />
    </Place>
  );
}

/** Bố công kênh bé trên vai, bé giơ cao lá cờ. */
export function PlacedDad(props: ActorProps) {
  const box = DAD_BOX;
  const shift = (children: ReactNode) => <g transform="translate(0 -84)">{children}</g>;
  return (
    <Place {...props} box={box} className={`theme-rock quockhanh-body ${props.className ?? ''}`}>
      <Piece box={box}>
        <ellipse rx="27" ry="4.600" fill={SHADOW} opacity="0.26" />
        <path d="M-15-44H-1V-5H-15zM1-44H15V-5H1z" fill="#4f6690" />
        <path d="M-17-7H-3Q-1-4-1 0H-20Q-20-5-17-7zM17-7H3Q1-4 1 0H20Q20-5 17-7z" fill="#6b4526" />
        <path d="M-17-82Q0-87 17-82L20-40H-20z" fill="url(#quockhanh-navy)" />
        <path d="M-19-58H19M-19.500-49H19.500" stroke="#ffffff" strokeWidth="3.600" opacity="0.9" />
        <path d="M-7-85L0-76 7-85z" fill="#fff" />
      </Piece>
      <PieceGroup box={box} pivot={[0, -96]} className="theme-rock quockhanh-ride">
        <Piece box={box}>{shift(<path d="M-11-52Q0-55 11-52L13-28H-13z" fill={FLAG.red} />)}</Piece>
        <Piece box={box} pivot={[-11, -130]} className="theme-beat quockhanh-cheer">
          {shift(<Arm look="tee" from={[-10, -47]} to={[-30, -66]} />)}
        </Piece>
        <Piece box={box}>
          {shift(
            <g transform="translate(0 -1) scale(0.94)">
              <path
                d="M-20-72Q-27-66-31-73-31-60-20-60zM20-72Q27-66 31-73 31-60 20-60z"
                fill={HAIR}
              />
              <BackHair look="tee" />
              <Face look="tee" />
              <Eyes />
              <Hat look="tee" />
            </g>,
          )}
        </Piece>
        <Piece box={box} pivot={[11, -130]} className="theme-rock quockhanh-hold">
          {shift(
            <>
              <HandFlag x={28} y={-64} turn={10} size={1.15} />
              <Arm look="tee" from={[10, -47]} to={[28, -64]} />
            </>,
          )}
        </Piece>
      </PieceGroup>
      <Piece box={box} pivot={[0, -82]} className="theme-rock quockhanh-head">
        <g transform="translate(0 -34)">
          <circle cy="-70" r="20" fill={HAIR} />
          <Face look="baba" />
          <Eyes />
          <path
            d="M-20-64Q-24-88-2-88T20-64Q18-72 15-77 9-74 2-79-6-73-14-77-18-72-20-64z"
            fill={HAIR}
          />
        </g>
      </Piece>
      <Piece box={box}>
        {[-1, 1].map((side) => (
          <g key={side} transform={`scale(${side} 1)`}>
            <path
              d="M14-76L31-62 27-76"
              fill="none"
              stroke="#2f4f9e"
              strokeWidth="8.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M12-124Q24-120 23-106V-66"
              fill="none"
              stroke="#fbcfa8"
              strokeWidth="8.5"
              strokeLinecap="round"
            />
            <path d="M12-124Q25-120 23-102" fill="none" stroke="#ffc21f" strokeWidth="11" />
            <path
              d="M17.5-68h11q6 4 6 10.500H17.500z"
              fill="#ffffff"
              stroke="#c9d2e4"
              strokeWidth="1"
            />
            <path d="M17.5-59.500h17" stroke="#e8281f" strokeWidth="2.400" />
            <path
              d="M18-78.500h10.500"
              stroke="#f6bd92"
              strokeWidth="7.500"
              strokeLinecap="round"
            />
            <path d="M18-74.500h10.500" stroke="#e5a77c" strokeWidth="1" strokeLinecap="round" />
          </g>
        ))}
      </Piece>
    </Place>
  );
}

const BIG_DRUM_BOX: Box = [-58, -166, 116, 172];

const NOTES = [
  { x: -40, y: -104, fill: '#ffd43c', delay: 0 },
  { x: 42, y: -112, fill: '#ff8fb4', delay: -1.7 },
  { x: -26, y: -140, fill: '#8fe0ff', delay: -3.3 },
] as const;

/** Bé đánh trống hội, nốt nhạc bay lên theo nhịp. */
export function PlacedBigDrum(props: ActorProps) {
  const box = BIG_DRUM_BOX;
  return (
    <Place {...props} box={box}>
      <Piece box={box}>
        <ellipse rx="46" ry="5" fill={SHADOW} opacity="0.26" />
      </Piece>
      <PieceGroup box={box} pivot={[0, -60]} className="theme-rock quockhanh-body">
        <Piece box={box}>
          <g transform="translate(0 -50)">
            <Torso look="tee" />
          </g>
        </Piece>
        <PieceGroup box={box} pivot={[0, -98]} className="theme-rock quockhanh-head">
          <Piece box={box}>
            <g transform="translate(0 -50)">
              <BackHair look="tee" />
              <Face look="tee" />
              <Eyes />
              <Hat look="tee" />
            </g>
          </Piece>
        </PieceGroup>
      </PieceGroup>
      <Piece box={box}>
        <path d="M-40-20L-30 0H-20L-28-20zM40-20L30 0H20L28-20z" fill="url(#quockhanh-wood)" />
        <path d="M-38-66Q-52-38-36-8 0 3 36-8 52-38 38-66z" fill="url(#quockhanh-red)" />
        <path d="M-38-66Q-52-38-36-8L-27-5Q-40-38-29-62z" fill="#8f0f14" opacity="0.3" />
        <circle cy="-31" r="17" fill="none" stroke="#ffd43c" strokeWidth="2.600" />
        <path d={flagStar(13, 0, -30)} fill="url(#quockhanh-gold)" />
        <path
          d="M-40.500-62Q0-48 40.500-62M-37-12Q0-1 37-12"
          fill="none"
          stroke="#ffd43c"
          strokeWidth="3.600"
        />
        <path
          d="M-40-56Q0-42 40-56M-38.500-18Q0-7 38.500-18"
          fill="none"
          stroke="#ffe9a0"
          strokeWidth="3.400"
          strokeLinecap="round"
          strokeDasharray="0.1 9"
        />
        <ellipse cy="-66" rx="38" ry="10" fill="#fff4d6" stroke="#ffd43c" strokeWidth="3" />
        <ellipse cy="-66" rx="24" ry="5.600" fill="none" stroke="#e6c88a" strokeWidth="1.600" />
      </Piece>
      {[-1, 1].map((side) => (
        <Piece
          key={side}
          box={box}
          pivot={[side * 12, -95]}
          className={`theme-beat ${side < 0 ? 'quockhanh-beat-left' : 'quockhanh-beat-right'}`}
        >
          <Arm look="tee" from={[side * 12, -95]} to={[side * 29, -88]} />
          <path
            d={`M${side * 32}-91L${side * 13}-70`}
            stroke="#c9824a"
            strokeWidth="3.600"
            strokeLinecap="round"
          />
          <circle cx={side * 13} cy="-70" r="4" fill="#e8281f" />
          <path
            d={`M${side * 32}-91q${side * 9}-1 ${side * 11} 8M${side * 32}-91q${side * 5} 5 ${side * 4} 12`}
            fill="none"
            stroke="#ffd43c"
            strokeWidth="2.600"
            strokeLinecap="round"
          />
        </Piece>
      ))}
      {NOTES.map(({ x, y, fill, delay }) => (
        <Piece key={x} box={box} pivot={[x, y]} className="quockhanh-note" delay={delay}>
          <MusicNote x={x} y={y} fill={fill} s={0.92} />
        </Piece>
      ))}
    </Place>
  );
}

/** Xe hoa: bông sen lớn nở ra ngôi sao vàng, hai bên có các bé vẫy tay. */
export function Float() {
  const box = FLOAT_BOX;
  return (
    <>
      <Piece box={box}>
        <ellipse rx="140" ry="4.600" fill={SHADOW} opacity="0.24" />
        <circle cy="-88" r="72" fill="url(#quockhanh-halo)" opacity="0.75" />
      </Piece>
      <Piece box={box} pivot={[0, -96]} className="theme-rock quockhanh-star">
        <path
          d={flagStar(37, 0, -98)}
          fill="url(#quockhanh-gold)"
          stroke="#e8981c"
          strokeWidth="2.400"
          strokeLinejoin="round"
        />
        <path
          d="M0-131L6-107M-32-108L-12-101"
          stroke="#fffbe0"
          strokeWidth="3.400"
          strokeLinecap="round"
          opacity="0.85"
        />
      </Piece>
      <Place scene={box} box={KID_BOX} x={-86} y={-48} s={0.72}>
        <Kid look="aodai" holds="lotus" />
      </Place>
      <Place scene={box} box={KID_BOX} x={86} y={-48} s={0.72} delay={-2}>
        <Kid look="pioneer" holds="flag" />
      </Place>
      <Piece box={box}>
        <Lotus y={-44} s={2.1} />
        <path
          d="M-138-50H122Q142-48 148-26V-8H-146V-42Q-146-50-138-50z"
          fill="url(#quockhanh-red)"
        />
        <path d="M126-44Q138-40 142-26H122V-44z" fill="url(#quockhanh-glass)" />
        <path d="M-146-46H120" stroke="#ffd43c" strokeWidth="6" strokeLinecap="round" />
        <path
          d={Array.from({ length: 13 }, (_, i) => `M${-146 + i * 20.5}-43q10.250 15 20.500 0`).join(
            '',
          )}
          fill="#ffe27a"
          stroke="#f0a81e"
          strokeWidth="1.600"
        />
        <rect x="-100" y="-31" width="200" height="19" rx="6" fill="#a30f14" />
        <text
          y="-16.500"
          textAnchor="middle"
          fontSize="15"
          fontWeight="800"
          fill="#fff3a0"
          textLength="184"
          lengthAdjust="spacingAndGlyphs"
        >
          MỪNG QUỐC KHÁNH 2 - 9
        </text>
        <path d="M-148-9H150" stroke="#ffd43c" strokeWidth="4" strokeLinecap="round" />
        <circle cx="143" cy="-17" r="4.400" fill="#fff6c8" />
      </Piece>
      {[-108, 108].map((x) => (
        <Piece key={x} box={box} pivot={[x, -8]} className="quockhanh-wheel">
          <circle cx={x} cy="-8" r="13" fill="#3a3048" />
          <circle cx={x} cy="-8" r="8.400" fill="#ffd43c" />
          <path
            d={rays(5, 0, 8)}
            transform={`translate(${x} -8)`}
            stroke="#c4161a"
            strokeWidth="2.600"
          />
        </Piece>
      ))}
    </>
  );
}

/** Một chiếc máy bay mũm mĩm, có mặt cười. */
function Jet({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-10-6L-30-30H-18L14-8z" fill="#9fb4d2" />
      <path d="M-40-4L-58-32H-42L-20-8z" fill="url(#quockhanh-red)" />
      <path d={flagStar(5.6, -40, -18)} fill={FLAG.star} />
      <path
        d="M-56-8Q-60 2-54 11-30 18 6 17 50 14 60 2 52-13 8-17-34-17-56-8z"
        fill="url(#quockhanh-steel)"
      />
      <path
        d="M-55 6Q-54 9-54 11-30 18 6 17 50 14 60 2 20 11-55 6z"
        fill="#8fa6c8"
        opacity="0.55"
      />
      <path d="M-58-7H-52V10H-58z" fill="#5d6c8c" />
      <path
        d="M-4-16Q4-31 20-28 32-24 36-11 14-12-4-16z"
        fill="url(#quockhanh-glass)"
        stroke="#ffffff"
        strokeWidth="2"
      />
      <path
        d="M4-19q5-6 12-5"
        fill="none"
        stroke="#fff"
        strokeWidth="2.400"
        strokeLinecap="round"
      />
      <ellipse cx="38" cy="-3.500" rx="3" ry="4" fill={INK} />
      <ellipse cx="49" cy="-2.500" rx="2.500" ry="3.500" fill={INK} />
      <circle cx="37" cy="-5" r="1.200" fill="#fff" />
      <circle cx="48.200" cy="-4" r="1" fill="#fff" />
      <path
        d="M38 5.500Q44 10 50 5"
        fill="none"
        stroke={INK}
        strokeWidth="2.200"
        strokeLinecap="round"
      />
      <circle cx="32" cy="4" r="3" fill="#ff9fb0" opacity="0.8" />
      <path d="M8 4L-26 27H-40L-22 3z" fill="#c9d8ec" stroke="#9fb4d2" strokeWidth="1.200" />
      <circle cx="-6" cy="-3" r="8" fill={FLAG.red} stroke="#ffeb00" strokeWidth="1.600" />
      <path d={flagStar(6, -6, -2.7)} fill={FLAG.star} />
    </g>
  );
}

const JETS = [
  { x: -46, y: -50, s: 0.76, smoke: 'red', delay: 0 },
  { x: 14, y: 2, s: 0.94, smoke: 'gold', delay: -1.4 },
  { x: -46, y: 54, s: 0.76, smoke: 'red', delay: -0.8 },
] as const;

/** Phi đội ba chiếc thả khói đỏ vàng. */
export function JetSquad() {
  const box = JETS_BOX;
  return (
    <>
      {JETS.map(({ x, y, s, smoke, delay }) => {
        const tail = x - 56 * s;
        return (
          <Piece
            key={y}
            box={box}
            pivot={[tail, y]}
            className="theme-rock quockhanh-smoke"
            delay={delay}
          >
            <path
              d={`M${tail} ${y - 5}Q${tail - 50} ${y - 13} ${tail - 90} ${y - 11}T${tail - 170} ${y - 17} ${tail - 238} ${y - 12}Q${tail - 252} ${y + 2} ${tail - 236} ${y + 13}T${tail - 160} ${y + 14} ${tail - 80} ${y + 13} ${tail} ${y + 6}z`}
              fill={`url(#quockhanh-smoke-${smoke})`}
            />
          </Piece>
        );
      })}
      {JETS.map(({ x, y, s, delay }) => (
        <Piece
          key={y}
          box={box}
          pivot={[x, y]}
          className="theme-rock quockhanh-hover"
          delay={delay}
        >
          <Jet x={x} y={y} s={s} />
        </Piece>
      ))}
    </>
  );
}

/** Trực thăng kéo lá cờ lớn. */
export function FlagCopter() {
  const box = COPTER_BOX;
  return (
    <>
      <Piece box={box}>
        <path d="M-6 10V128" stroke="#5a4a4a" strokeWidth="2.400" />
        <path d="M-12 126H0L-2 136H-10z" fill="#5a4a4a" />
        <path d="M24-16L92-26Q99-26 98-19L30 4z" fill="url(#quockhanh-copter)" />
        <path d="M84-24L94-46H103L99-20z" fill="url(#quockhanh-red)" />
        <path
          d="M-58-6Q-58-36-18-38 26-40 36-14 38 12-4 14-54 15-58-6z"
          fill="url(#quockhanh-copter)"
        />
        <path
          d="M-57-10Q-55-34-24-36L-22-10Q-40-5-57-10z"
          fill="url(#quockhanh-glass)"
          stroke="#ffffff"
          strokeWidth="2"
        />
        <g transform="translate(-35 29) scale(0.68)">
          <circle cy="-70" r="17" fill={HAIR} />
          <circle cy="-68" r="15" fill="#fcd6b2" />
          <circle cx="-6" cy="-68" r="2.600" fill={INK} />
          <circle cx="4" cy="-68" r="2.600" fill={INK} />
          <path
            d="M-6-62Q0-57 5-62"
            fill="none"
            stroke="#a8243a"
            strokeWidth="2.400"
            strokeLinecap="round"
          />
          <path d="M-17-70Q-16-88 0-88T17-70Q0-79-17-70z" fill="#5d8644" />
          <circle cx="15" cy="-66" r="5" fill="#3b3458" />
        </g>
        <path
          d="M-50 6Q0 14 33 0"
          fill="none"
          stroke="#ffd43c"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="4" cy="-13" r="10.500" fill={FLAG.red} stroke="#ffeb00" strokeWidth="1.800" />
        <path d={flagStar(8, 4, -12.5)} fill={FLAG.star} />
        <path d="M-10-38H2L0-52H-8z" fill="#4a5a48" />
        <path
          d="M-40 15L-44 25M16 14L20 25M-54 25H30Q36 25 37 20"
          fill="none"
          stroke="#5a4a4a"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </Piece>
      <Piece box={box} pivot={[-4, -53]} className="theme-beat quockhanh-rotor">
        <path
          d="M-78-53Q-40-59-4-55-40-49-78-53zM70-53Q32-59-4-55 32-49 70-53z"
          fill="#5a6a78"
          opacity="0.85"
        />
        <circle cx="-4" cy="-54" r="4.600" fill="#ffd43c" />
      </Piece>
      <Piece box={box} pivot={[98, -34]} className="quockhanh-tailrotor">
        <path
          d="M95.500-34Q92-48 98-52 104-48 100.500-34 104-20 98-16 92-20 95.500-34z"
          fill="#5a6a78"
          opacity="0.8"
        />
        <circle cx="98" cy="-34" r="2.800" fill="#ffd43c" />
      </Piece>
      <Place scene={box} box={[0, 0, FLAG.width, FLAG.height]} x={-6} y={42} s={0.74}>
        <WavingFlag />
      </Place>
    </>
  );
}

/** Bé nhảy dù, dù đỏ vàng có ngôi sao. */
export function Parachutist() {
  const box = DIVER_BOX;
  return (
    <>
      <Piece box={box}>
        <path
          d="M-54-78L-9-6M-27-82L-5-6M27-82L5-6M54-78L9-6"
          stroke="#fff6e0"
          strokeWidth="1.500"
        />
        <path
          d="M-56-76Q-52-130 0-130T56-76Q47-85 38-79 28-87 18-80 9-87 0-80-9-87-18-80-28-87-38-79-47-85-56-76z"
          fill="url(#quockhanh-red)"
        />
        <path
          d="M-38-79Q-36-118 0-130-14-116-18-80-28-87-38-79zM38-79Q36-118 0-130 14-116 18-80 28-87 38-79z"
          fill="#ffd94a"
        />
        <path d={flagStar(10, 0, -101)} fill={FLAG.star} />
      </Piece>
      <Place scene={box} box={KID_BOX} x={0} y={52} s={0.6}>
        <Kid look="tee" holds="flag" marching />
      </Place>
    </>
  );
}
