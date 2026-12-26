import type { CSSProperties, ReactNode } from 'react';
import { ConeHat } from './quockhanh-art';
import { FLAG, flagStar } from './quockhanh-shapes';
import { type ActorProps, type Box, Piece, PieceGroup, Place } from './rig';
import { Helmet, RiceSheaf } from './thongnhat-art';
import {
  BIKE_BOX,
  BUFFALO_BOX,
  digitDots,
  ENGINE_BOX,
  gear,
  MIXER_BOX,
  PLANE_BOX,
  starDots,
  TRACTOR_BOX,
  TRAIN_BOX,
  WORKER_BOX,
} from './thongnhat-shapes';
import { blobs, rays } from './trungthu-shapes';

/** Nhân vật của theme 30/4 - 1/5, đứng trên gốc (0, 0); màu chuyển lấy từ `ArtDefs`. */

const INK = '#3a2436';
const HAIR = '#33222e';
const SHADOW = '#0d2a4a';
const SKIN = 'url(#quockhanh-skin)';
const HAND = '#fbcba4';

/** Nghề của từng người; mỗi nghề có quần áo, mũ và đồ nghề riêng. */
export type Job =
  | 'builder'
  | 'worker'
  | 'engineer'
  | 'doctor'
  | 'teacher'
  | 'chef'
  | 'farmer'
  | 'firefighter'
  | 'cleaner'
  | 'scientist';

type Point = readonly [number, number];

const JOBS: Record<
  Job,
  { leg: string; shoe: string; sleeve: string; left: Point; right: Point; girl?: boolean }
> = {
  builder: {
    leg: '#3a5690',
    shoe: '#8a5a34',
    sleeve: '#4f93e6',
    left: [-31, -60],
    right: [27, -44],
  },
  worker: {
    leg: '#2560b4',
    shoe: '#5a3c2c',
    sleeve: '#ffcf3c',
    left: [-24, -30],
    right: [27, -63],
  },
  engineer: {
    leg: '#4a5470',
    shoe: '#3a3040',
    sleeve: '#d6ecff',
    left: [-31, -59],
    right: [22, -38],
  },
  doctor: {
    leg: '#4fc0ae',
    shoe: '#ffffff',
    sleeve: '#f2f7fd',
    left: [-31, -59],
    right: [23, -38],
    girl: true,
  },
  teacher: {
    leg: '#fff8ee',
    shoe: '#f5a92c',
    sleeve: '#ffd24a',
    left: [-32, -62],
    right: [22, -38],
    girl: true,
  },
  chef: { leg: '#47507a', shoe: '#3a3040', sleeve: '#f2f7fd', left: [-24, -32], right: [25, -40] },
  farmer: {
    leg: '#3b3048',
    shoe: '#c98f45',
    sleeve: '#9a6640',
    left: [-31, -60],
    right: [25, -40],
    girl: true,
  },
  firefighter: {
    leg: '#33426c',
    shoe: '#2a2436',
    sleeve: '#3c4c7a',
    left: [17, -31],
    right: [28, -42],
  },
  cleaner: {
    leg: '#2a7a54',
    shoe: '#ffffff',
    sleeve: '#4fb47c',
    left: [2, -32],
    right: [22, -45],
    girl: true,
  },
  scientist: {
    leg: '#6a5aa8',
    shoe: '#3a3040',
    sleeve: '#f2f7fd',
    left: [-24, -34],
    right: [27, -58],
  },
};

function Leg({ x, job }: { x: number; job: Job }) {
  const { leg, shoe } = JOBS[job];
  return (
    <>
      <path d={`M${x - 4.7}-26h9.400V-4h-9.400z`} fill={leg} />
      {job === 'firefighter' && (
        <path d={`M${x - 4.7}-10h9.400`} stroke="#ffe24a" strokeWidth="3" />
      )}
      <path
        d={`M${x - 5.5}-6h9.500q5 1 5 6h-14.500z`}
        fill={shoe}
        stroke={shoe === '#ffffff' ? '#c9d2e4' : 'none'}
        strokeWidth="0.800"
      />
    </>
  );
}

function Arm({ job, from: [x, y], to: [tx, ty] }: { job: Job; from: Point; to: Point }) {
  const { sleeve } = JOBS[job];
  const pale = ['engineer', 'doctor', 'chef', 'scientist'].includes(job);
  return (
    <>
      {pale && (
        <path
          d={`M${x} ${y}L${tx} ${ty}`}
          stroke="#b9cbe0"
          strokeWidth="10.400"
          strokeLinecap="round"
        />
      )}
      <path d={`M${x} ${y}L${tx} ${ty}`} stroke={sleeve} strokeWidth="9" strokeLinecap="round" />
      {job === 'firefighter' && (
        <path
          d={`M${x + (tx - x) * 0.55} ${y + (ty - y) * 0.55}L${x + (tx - x) * 0.72} ${y + (ty - y) * 0.72}`}
          stroke="#ffe24a"
          strokeWidth="9"
        />
      )}
      <circle cx={tx} cy={ty} r="5" fill={HAND} />
    </>
  );
}

const TRUNK = 'M-12-50Q0-53 12-50L14-20H-14z';

/** Áo phản quang mặc ngoài. */
const Vest = () => (
  <>
    <path
      d="M-12.500-50L-5-51-3-20H-14.500zM12.500-50L5-51 3-20H14.500z"
      fill="url(#thongnhat-vest)"
    />
    <path
      d="M-13.800-30H-3.500M13.800-30H3.500M-9-50L-9.500-21M9-50L9.500-21"
      stroke="#fff29a"
      strokeWidth="2.600"
    />
  </>
);

const Coat = ({ inner }: { inner: string }) => (
  <>
    <path d={TRUNK} fill={inner} />
    <path
      d="M-12-50L-5-51-2-13H-15.500zM12-50L5-51 2-13H15.500z"
      fill="url(#thongnhat-coat)"
      stroke="#b9cbe0"
      strokeWidth="0.900"
    />
    <path d="M-6-51L-9-42-3-36zM6-51L9-42 3-36z" fill="#fff" stroke="#b9cbe0" strokeWidth="0.900" />
  </>
);

function Torso({ job }: { job: Job }) {
  switch (job) {
    case 'builder':
      return (
        <>
          <path d={TRUNK} fill="#4f93e6" />
          <Vest />
          <path d="M-14-25H14V-20H-14z" fill="#7a4f30" />
          <path d="M-3-26H3V-19H-3z" fill="#ffd43c" />
        </>
      );
    case 'worker':
      return (
        <>
          <path d={TRUNK} fill="#ffcf3c" />
          <path
            d="M-10-41H10V-31H14L14.500-19H-14.500L-14-31H-10z"
            fill="url(#thongnhat-overall)"
          />
          <path
            d="M-8-40L-9-51M8-40L9-51"
            stroke="#2f72cc"
            strokeWidth="4.400"
            strokeLinecap="round"
          />
          <circle cx="-8" cy="-39" r="1.800" fill="#fff3a0" />
          <circle cx="8" cy="-39" r="1.800" fill="#fff3a0" />
          <path d={gear(6)} transform="translate(0 -30)" fill="#ffe04a" />
          <circle cy="-30" r="2.200" fill="#2f72cc" />
        </>
      );
    case 'engineer':
      return (
        <>
          <path d={TRUNK} fill="#d6ecff" />
          <path d="M-6-51L0-44-5-40zM6-51L0-44 5-40z" fill="#fff" />
          <path d="M-2.400-45H2.400L4-28 0-24-4-28z" fill="#e8453a" />
          <path d="M-14-25H14V-20H-14z" fill="#4a5470" />
          <path d="M6-40h6v7h-6z" fill="none" stroke="#7fb0dc" strokeWidth="1.300" />
        </>
      );
    case 'doctor':
      return (
        <>
          <Coat inner="#4fc0ae" />
          <path
            d="M-7-50Q-9-36-1-34M7-50Q8-40 6-36"
            fill="none"
            stroke="#3a5a8c"
            strokeWidth="1.900"
          />
          <circle cx="6" cy="-34" r="3" fill="#d5dfec" stroke="#3a5a8c" strokeWidth="1.500" />
          <path d="M-10.500-29h6v5h-6z" fill="none" stroke="#b9cbe0" strokeWidth="1.200" />
        </>
      );
    case 'teacher':
      return (
        <>
          <path d="M-12-26H12V-8H-12z" fill="#fff8ee" />
          <path d="M-10-50Q0-53 10-50L12-28 17-7Q0-2-17-7L-12-28z" fill="url(#thongnhat-gold)" />
          <path d="M-4-52H4V-47H-4z" fill="#f4a81c" />
          <path d="M0-47Q8-44 11-38" fill="none" stroke="#d0801c" strokeWidth="1.500" />
          {[
            [-5, -33],
            [6, -21],
            [-8, -14],
          ].map(([x, y]) => (
            <path
              key={x}
              d={rays(5, 0.5, 2.6)}
              transform={`translate(${x} ${y})`}
              stroke="#ff6a5a"
              strokeWidth="2.600"
              strokeLinecap="round"
            />
          ))}
        </>
      );
    case 'chef':
      return (
        <>
          <path d={TRUNK} fill="url(#thongnhat-coat)" stroke="#b9cbe0" strokeWidth="0.900" />
          <path
            d="M-5-39h.1M5-39h.1M-5-31h.1M5-31h.1"
            stroke="#e8453a"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path d="M-14-26H14L15-14Q0-9-15-14z" fill="#e8453a" />
          <path d="M-10-51Q0-43 10-51L9-45Q0-38-9-45z" fill="#e8453a" />
        </>
      );
    case 'farmer':
      return (
        <>
          <path d="M-11-50Q0-53 11-50L15-20Q0-17-15-20z" fill="url(#thongnhat-brown)" />
          <path d="M0-46V-19" stroke="#5f3a22" strokeWidth="1.500" />
          <path d="M-12-51Q0-43 12-51L12-45Q0-37-12-45z" fill="#fdfbff" />
          <path d="M8-45L13-25 6-24 3-42z" fill="#fdfbff" />
          <path
            d="M-10-49.500Q0-42 10-49.500M-11-46.500Q0-39 11-46.500M-7-48v5M0-45v5M7-48v5M10-38H4M12-31H5M7-43l3 19"
            fill="none"
            stroke="#3b3458"
            strokeWidth="1.300"
          />
        </>
      );
    case 'firefighter':
      return (
        <>
          <path d="M-12-50Q0-53 12-50L15-16H-15z" fill="url(#thongnhat-navy)" />
          <path d="M-13.800-34H13.800M-15-20H15" stroke="#ffe24a" strokeWidth="4.400" />
          <path d="M-13.800-34H13.800M-15-20H15" stroke="#ffffff" strokeWidth="1.300" />
          <path d="M0-50V-17" stroke="#1f2a4c" strokeWidth="1.500" />
        </>
      );
    case 'cleaner':
      return (
        <>
          <path d={TRUNK} fill="url(#thongnhat-greenwear)" />
          <Vest />
        </>
      );
    case 'scientist':
      return (
        <>
          <Coat inner="#8d7ad0" />
          <path d="M5-38h6v7h-6z" fill="none" stroke="#b9cbe0" strokeWidth="1.200" />
          <path d="M7-41v5M9.500-41v5" stroke="#e8453a" strokeWidth="1.600" />
        </>
      );
  }
}

function BackHair({ job }: { job: Job }) {
  switch (job) {
    case 'teacher':
      return <circle cy="-70" r="21" fill={HAIR} />;
    case 'doctor':
      return (
        <>
          <circle cy="-70" r="21" fill={HAIR} />
          <circle cx="17" cy="-88" r="8" fill={HAIR} />
        </>
      );
    case 'farmer':
      return <path d="M-20-70Q-23-54-18-46H18Q23-54 20-70z" fill={HAIR} />;
    case 'cleaner':
      return (
        <>
          <circle cy="-70" r="21" fill={HAIR} />
          <path d="M-14-58Q-28-52-25-34-20-28-15-33-20-44-11-52z" fill={HAIR} />
          <path d="M-18-37l-8 2" stroke="#ffd43c" strokeWidth="3.600" strokeLinecap="round" />
        </>
      );
    case 'scientist':
      return (
        <path
          d="M-17-54Q-31-56-25-66-34-74-23-79-25-92-13-90-6-101 3-93 14-100 17-89 29-88 23-77 33-70 24-64 29-55 17-54z"
          fill="#8a5a3a"
        />
      );
    default:
      return <circle cy="-70" r="21" fill={HAIR} />;
  }
}

const SMILE = 'M-6.500-57.500Q0-55 6.500-57.500 6-48.500 0-48.500T-6.500-57.500z';

function Face({ job }: { job: Job }) {
  const { girl } = JOBS[job];
  return (
    <>
      <circle cx="-19" cy="-64" r="4.200" fill={SKIN} />
      <circle cx="19" cy="-64" r="4.200" fill={SKIN} />
      <path d="M-19-68Q-19-86 0-86T19-68Q19-46 0-46T-19-68z" fill={SKIN} />
      <circle cx="-12.500" cy="-57.500" r="4" fill="#ff8f86" opacity="0.6" />
      <circle cx="12.500" cy="-57.500" r="4" fill="#ff8f86" opacity="0.6" />
      <path d={SMILE} fill="#a8243a" />
      <path d="M-5.400-57.200Q0-55 5.400-57.200L4.700-55Q0-53.500-4.700-55z" fill="#fff" />
      {job === 'chef' && (
        <path
          d="M0-59Q-6-63-13-57.500-14-61-16-60-14-53-7-55-2-56 0-57 2-56 7-55 14-53 16-60 14-61 13-57.500 6-63 0-59z"
          fill={HAIR}
        />
      )}
      <path
        d="M-11.500-74q3.500-2.400 6.500-.6M11.500-74q-3.500-2.400-6.500-.6"
        fill="none"
        stroke={HAIR}
        strokeWidth="1.900"
        strokeLinecap="round"
      />
      {girl && (
        <path
          d="M-11-68l-3-2M-11.500-66l-3.400-.4M11-68l3-2M11.500-66l3.400-.4"
          stroke={INK}
          strokeWidth="1.500"
          strokeLinecap="round"
        />
      )}
    </>
  );
}

function Eyes({ job }: { job: Job }) {
  return (
    <>
      <ellipse cx="-8" cy="-65.500" rx="3.500" ry="4.500" fill={INK} />
      <ellipse cx="8" cy="-65.500" rx="3.500" ry="4.500" fill={INK} />
      <circle cx="-9.200" cy="-67.400" r="1.500" fill="#fff" />
      <circle cx="6.800" cy="-67.400" r="1.500" fill="#fff" />
      {job === 'teacher' && (
        <path
          d="M-15-65.500a7 7 0 1 0 14 0a7 7 0 1 0-14 0zM1-65.500a7 7 0 1 0 14 0a7 7 0 1 0-14 0zM-1-66.500Q0-68 1-66.500"
          fill="none"
          stroke="#c4381f"
          strokeWidth="1.700"
        />
      )}
    </>
  );
}

const FRINGE = 'M-20-64Q-21-86 0-87T20-64Q18-73 13-76 4-70-13-76-18-72-20-64z';

/** Tóc mái và mũ nghề. */
function Hat({ job }: { job: Job }) {
  switch (job) {
    case 'builder':
      return (
        <>
          <path d={FRINGE} fill={HAIR} />
          <Helmet y={-75} s={0.98} />
        </>
      );
    case 'engineer':
      return (
        <>
          <path d={FRINGE} fill={HAIR} />
          <Helmet y={-75} s={0.98} tone="helmetwhite" shade="#9fb4d0" />
          <path d={gear(5)} transform="translate(0 -88)" fill="#2560b4" />
          <circle cy="-88" r="1.800" fill="#fff" />
        </>
      );
    case 'firefighter':
      return (
        <>
          <path d={FRINGE} fill={HAIR} />
          <Helmet y={-75} s={1.04} tone="helmetred" shade="#a8161a" />
          <path d="M-7-96H7L6-83 0-79-6-83z" fill="url(#thongnhat-gold)" stroke="#c98a1c" />
          <path d="M0-93Q5-88 3-84-3-82-3-86-1-87 0-93z" fill="#e8301f" />
        </>
      );
    case 'worker':
      return (
        <>
          <path d={FRINGE} fill={HAIR} />
          <path d="M-20-76Q-22-97 0-98T20-76Q0-84-20-76z" fill="url(#thongnhat-overall)" />
          <path d="M-22-73Q-20-82 2-82T27-72Q10-77-2-76T-22-73z" fill="#1f56a4" />
          <path d={flagStar(4.4, 0, -89)} fill="#ffe04a" />
        </>
      );
    case 'doctor':
      return (
        <>
          <path d="M-20-64Q-22-87 0-87T20-64Q17-75 8-79-6-70-16-74-19-70-20-64z" fill={HAIR} />
          <path d="M-18-79Q-14-97 0-97T18-79Q0-88-18-79z" fill="#fff" stroke="#b9cbe0" />
          <path
            d="M0-86.500Q-6-90.500-3.500-93.500-1-95 0-92.500 1-95 3.500-93.500 6-90.500 0-86.500z"
            fill="#ff5a6e"
          />
        </>
      );
    case 'teacher':
      return (
        <>
          <path d="M-20-62Q-23-88 0-89T20-62Q18-74 10-79-2-71-15-75-19-70-20-62z" fill={HAIR} />
          <path d="M-20-75Q-12-88 0-89T20-75Q12-84 0-85T-20-75z" fill="#ff6a5a" />
          <circle cx="-15" cy="-83" r="3.400" fill="#fff" />
          <circle cx="-15" cy="-83" r="1.500" fill="#ffd43c" />
        </>
      );
    case 'chef':
      return (
        <>
          <path d={FRINGE} fill={HAIR} />
          <path
            d={blobs([
              [-13, -98, 10],
              [0, -104, 12],
              [13, -98, 10],
            ])}
            fill="#fff"
            stroke="#c4d3e6"
          />
          <path d="M-17-76Q0-83 17-76L18-96H-18z" fill="#fff" />
          <path d="M-17.500-76Q0-83 17.500-76L17-82Q0-89-17-82z" fill="#e8453a" />
          <path d="M-7-87V-97M0-89V-100M7-87V-97" stroke="#d3deec" strokeWidth="1.600" />
        </>
      );
    case 'farmer':
      return (
        <>
          <path d="M-20-64Q-22-86 0-87T20-64Q18-74 12-78 0-72-12-78-18-74-20-64z" fill={HAIR} />
          <path
            d="M-19-72Q-20-54-9-45M19-72Q20-54 9-45"
            fill="none"
            stroke="#e8453a"
            strokeWidth="1.700"
          />
          <ConeHat y={-79.5} s={0.94} />
        </>
      );
    case 'cleaner':
      return (
        <>
          <path d="M-20-64Q-22-88 0-88T20-64Q17-74 10-78-2-70-14-76-18-72-20-64z" fill={HAIR} />
          <path d="M-20-77Q-20-97 0-98T20-77Q0-85-20-77z" fill="url(#thongnhat-greenwear)" />
          <path d="M-29-71Q-20-82 0-82 14-82 20-77 6-79-8-76T-29-71z" fill="#2a7a54" />
        </>
      );
    case 'scientist':
      return (
        <>
          <path
            d="M-20-66Q-22-86-6-88 10-91 17-80 21-74 20-66 16-74 9-78-4-71-13-76-18-73-20-66z"
            fill="#8a5a3a"
          />
          <path d="M-20-80Q0-90 20-80" fill="none" stroke="#3a3a5c" strokeWidth="3.600" />
          <rect
            x="-14"
            y="-91"
            width="13"
            height="11"
            rx="5"
            fill="#a8ecff"
            stroke="#3a3a5c"
            strokeWidth="2.200"
          />
          <rect
            x="1"
            y="-91"
            width="13"
            height="11"
            rx="5"
            fill="#a8ecff"
            stroke="#3a3a5c"
            strokeWidth="2.200"
          />
        </>
      );
  }
}

/** Đồ nghề, đi liền với cánh tay phải. */
function Tool({ job }: { job: Job }) {
  switch (job) {
    case 'builder':
      return (
        <>
          <path d="M27-44L38-40" stroke="#8a4a2a" strokeWidth="4.600" strokeLinecap="round" />
          <path d="M36-46L58-34 40-31z" fill="#c9d6e6" stroke="#8fa2bc" strokeWidth="1.200" />
          <path d="M43-41Q50-46 56-36 48-33 42-34z" fill="#e6e0d4" />
        </>
      );
    case 'worker':
      return (
        <g transform="translate(27 -63) rotate(18)">
          <path d="M0 12V-20" stroke="#93a6c2" strokeWidth="6" strokeLinecap="round" />
          <path
            d="M-9-34Q-10-22 0-20T9-34L4-29H-4z"
            fill="#b7c7dc"
            stroke="#7f92b0"
            strokeWidth="1.400"
          />
        </g>
      );
    case 'engineer':
      return (
        <g transform="translate(24 -42) rotate(-6)">
          <path d="M-6-15H26V13H-6z" fill="#2f7ad4" />
          <path d="M-6-15H26V13H-6z" fill="none" stroke="#bfe2ff" strokeWidth="1.400" />
          <path
            d="M2 7V-3L10-9 18-3V7zM7 7V1H13V7M22-10V8"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.700"
            strokeLinejoin="round"
          />
          <path d="M-7-15V13M27-15V13" stroke="#7fc0ff" strokeWidth="4" strokeLinecap="round" />
        </g>
      );
    case 'doctor':
      return (
        <g transform="translate(29 -44) rotate(8)">
          <rect x="-11" y="-15" width="22" height="28" rx="3" fill="#c98a4c" />
          <rect x="-8.500" y="-11" width="17" height="22" rx="1.500" fill="#fff" />
          <path d="M-4-17H4V-12H-4z" fill="#93a6c2" />
          <path d="M0 3Q-9-3-5.500-7.500-2-10 0-6 2-10 5.500-7.500 9-3 0 3z" fill="#ff5a6e" />
          <path d="M-5 7H5" stroke="#b9cbe0" strokeWidth="1.800" strokeLinecap="round" />
        </g>
      );
    case 'teacher':
      return (
        <g transform="translate(29 -44) rotate(-8)">
          <path d="M-15-9Q-7-14 0-9 7-14 15-9V11Q7 6 0 11-7 6-15 11z" fill="#e8453a" />
          <path d="M-13-10Q-6-14 0-9 6-14 13-10V8Q6 4 0 9-6 4-13 8z" fill="#fffdf4" />
          <path
            d="M0-9V9M-10-5l7 1M-10 0l7 1M4-4l6-1.500M4 1l6-1.500"
            stroke="#b8a98c"
            strokeWidth="1.300"
          />
        </g>
      );
    case 'chef':
      return (
        <>
          <path d="M25-40L37-38" stroke="#5a3c2c" strokeWidth="4.600" strokeLinecap="round" />
          <path d="M35-42H67Q66-32 57-32H45Q36-32 35-42z" fill="#47507a" />
          <ellipse cx="51" cy="-42" rx="16" ry="3.600" fill="#6d78a8" />
        </>
      );
    case 'farmer':
      return <RiceSheaf x={29} y={-43} s={0.8} turn={34} />;
    case 'firefighter':
      return (
        <>
          <path
            d="M20-32Q0-22-10-12T-34-3"
            fill="none"
            stroke="#ffcf3c"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path d="M18-33L36-46" stroke="#cc1f1c" strokeWidth="7" strokeLinecap="round" />
          <path d="M33-49L40-41 45-50 40-55z" fill="url(#thongnhat-gold)" />
        </>
      );
    case 'cleaner':
      return (
        <>
          <path d="M-6-22L34-58" stroke="#c98a4c" strokeWidth="3.600" strokeLinecap="round" />
          <path d="M-4-26L-34-8-24 1-2-20z" fill="#f0c04a" />
          <path d="M-9-20l-16 15M-13-19L-30-6" stroke="#c98f2c" strokeWidth="1.500" />
          <path d="M-3-28L3-20" stroke="#cc1f1c" strokeWidth="4" strokeLinecap="round" />
        </>
      );
    case 'scientist':
      return (
        <g transform="translate(28 -66) rotate(8)">
          <path
            d="M-4-18V-6L-13 9Q-14 14-9 14H9Q14 14 13 9L4-6V-18z"
            fill="#e4f7ff"
            opacity="0.92"
          />
          <path d="M-9 3H9L13 9Q14 14 9 14H-9Q-14 14-13 9z" fill="#5ce08a" />
          <path d="M-6-18H6" stroke="#9fc4dc" strokeWidth="3" strokeLinecap="round" />
          <circle cx="-3" cy="8" r="2" fill="#d6ffe2" />
          <circle cx="4" cy="6" r="1.500" fill="#d6ffe2" />
        </g>
      );
  }
}

/** Phần cử động riêng của vài nghề: trứng tung trên chảo, vòi nước, bọt trong bình. */
function Extra({ job }: { job: Job }) {
  const box = WORKER_BOX;
  if (job === 'chef') {
    return (
      <Piece box={box} pivot={[51, -46]} className="thongnhat-toss">
        <path d="M37-47Q38-54 47-52 53-57 60-52 68-49 63-44 52-41 43-43 36-43 37-47z" fill="#fff" />
        <ellipse cx="51" cy="-48.500" rx="6" ry="4" fill="#ffb92c" />
      </Piece>
    );
  }
  if (job === 'firefighter') {
    return (
      <Piece box={box} pivot={[42, -50]} className="theme-beat thongnhat-spray">
        <g fill="none" strokeLinecap="round">
          <path d="M44-53Q78-84 110-8" stroke="#6fd0f6" strokeWidth="6" />
          <path d="M44-51Q74-70 96-6" stroke="#b6ecff" strokeWidth="4" />
          <path d="M44-55Q84-94 124-14" stroke="#e4faff" strokeWidth="3" strokeDasharray="9 7" />
        </g>
      </Piece>
    );
  }
  if (job === 'scientist') {
    return (
      <>
        {[
          [26, -90, 3.6, 0],
          [34, -94, 2.6, -1.8],
          [29, -98, 3, -3.4],
        ].map(([x = 0, y = 0, r, delay]) => (
          <Piece key={x} box={box} pivot={[x, y]} className="quockhanh-note" delay={delay}>
            <circle cx={x} cy={y} r={r} fill="#8df0ae" stroke="#e8fff0" strokeWidth="1.200" />
          </Piece>
        ))}
      </>
    );
  }
  return null;
}

function Head({ job, box = WORKER_BOX }: { job: Job; box?: Box }) {
  return (
    <PieceGroup box={box} pivot={[0, -48]} className="theme-rock quockhanh-head">
      <Piece box={box}>
        <BackHair job={job} />
        <Face job={job} />
      </Piece>
      <Piece box={box} pivot={[0, -65.5]} className="quockhanh-blink">
        <Eyes job={job} />
      </Piece>
      <Piece box={box}>
        <Hat job={job} />
      </Piece>
    </PieceGroup>
  );
}

const RIGHT_MOVE: Partial<Record<Job, string>> = {
  builder: 'thongnhat-trowel',
  chef: 'thongnhat-pan',
  cleaner: 'thongnhat-sweep',
};

/** Một người lao động cầm đồ nghề; tay trái vẫy nếu đang rảnh. */
export function PlacedWorker({ job, ...props }: ActorProps & { job: Job }) {
  const box = WORKER_BOX;
  const { left, right } = JOBS[job];
  const busy = job === 'firefighter' || job === 'cleaner';
  const leftArm = <Arm job={job} from={[-11, -45]} to={left} />;
  return (
    <Place {...props} box={box} className={`theme-rock quockhanh-body ${props.className ?? ''}`}>
      <Piece box={box}>
        <ellipse rx="20" ry="3.800" fill={SHADOW} opacity="0.26" />
        {job === 'teacher' && (
          <path d="M-19-62Q-25-40-18-26-9-22 0-23T18-26Q25-40 19-62z" fill={HAIR} />
        )}
        <Leg x={-6.5} job={job} />
        <Leg x={6.5} job={job} />
        <Torso job={job} />
      </Piece>
      {!busy && (
        <Piece box={box} pivot={[-11, -45]} className="theme-rock quockhanh-wave">
          {leftArm}
        </Piece>
      )}
      <Head job={job} />
      <Extra job={job} />
      <Piece
        box={box}
        pivot={[11, -45]}
        className={`theme-rock ${RIGHT_MOVE[job] ?? 'quockhanh-hold'}`}
      >
        <Tool job={job} />
        {busy && leftArm}
        <Arm job={job} from={[11, -45]} to={right} />
      </Piece>
    </Place>
  );
}

interface RiderLook {
  hair?: string;
  shirt: string;
  hat?: 'cone' | 'helmet' | 'cap' | 'band';
}

/** Hành khách nhìn qua cửa sổ, vẽ ít nét; cằm ở gốc. */
function Rider({ x, y, s = 1, look }: { x: number; y: number; s?: number; look: RiderLook }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-13 14Q-13-1 0-1T13 14z" fill={look.shirt} />
      <circle cy="-12" r="14" fill={look.hair ?? HAIR} />
      <path d="M-12-10Q-12-20 0-20T12-10Q12 2 0 2T-12-10z" fill="#fcd6b2" />
      <path
        d="M-13-10Q-13-25 0-25T13-10Q10-18 5-19-3-14-9-18-12-15-13-10z"
        fill={look.hair ?? HAIR}
      />
      <ellipse cx="-5" cy="-9" rx="2.200" ry="2.900" fill={INK} />
      <ellipse cx="5" cy="-9" rx="2.200" ry="2.900" fill={INK} />
      <circle cx="-8.500" cy="-4.500" r="2.400" fill="#ff8f86" opacity="0.65" />
      <circle cx="8.500" cy="-4.500" r="2.400" fill="#ff8f86" opacity="0.65" />
      <path d="M-4-4Q0-2.500 4-4 3 1 0 1T-4-4z" fill="#a8243a" />
      {look.hat === 'cone' && <ConeHat y={-16} s={0.64} />}
      {look.hat === 'helmet' && <Helmet y={-15} s={0.64} />}
      {look.hat === 'cap' && (
        <>
          <path d="M-13-15Q-13-29 0-29T13-15Q0-20-13-15z" fill="#5d8644" />
          <circle cy="-23" r="2.800" fill="#ffd43c" />
        </>
      )}
      {look.hat === 'band' && <path d="M-13-17Q0-23 13-17L13-13Q0-19-13-13z" fill={FLAG.red} />}
    </g>
  );
}

function Wheel({ x, r, box }: { x: number; r: number; box: Box }) {
  return (
    <Piece box={box} pivot={[x, -r]} className="quockhanh-wheel">
      <circle cx={x} cy={-r} r={r} fill="#3a3048" />
      <circle cx={x} cy={-r} r={r * 0.72} fill="#ffcf3c" />
      <path
        d={rays(6, 0, r * 0.7)}
        transform={`translate(${x} ${-r})`}
        stroke="#cc1f1c"
        strokeWidth={r * 0.18}
      />
      <circle cx={x} cy={-r} r={r * 0.2} fill="#fff3a0" />
    </Piece>
  );
}

/** Đầu máy hơi nước mặt cười, nhả khói trắng. */
export function Engine() {
  const box = ENGINE_BOX;
  return (
    <>
      {[0, -1, -2].map((delay) => (
        <Piece key={delay} box={box} pivot={[41, -104]} className="thongnhat-puff" delay={delay}>
          <path
            d={blobs([
              [32, -108, 9],
              [44, -113, 11],
              [52, -105, 8],
              [40, -102, 9],
            ])}
            fill="#ffffff"
          />
        </Piece>
      ))}
      <PieceGroup box={box} pivot={[0, -10]} className="theme-beat quockhanh-roll">
        <Piece box={box}>
          <path d="M-82-20H76V-11H-82z" fill="#3a3048" />
          <path d="M58-18L90-3H52z" fill="url(#thongnhat-gold)" />
          <path d="M64-15L78-4M72-13L66-4" stroke="#c98a1c" strokeWidth="1.600" />
          <path d="M31-68L28-94H54L51-68z" fill="#3a3048" />
          <path d="M24-93H58L55-101H27z" fill="url(#thongnhat-gold)" />
          <path d="M-10-66Q-10-82 5-82T20-66z" fill="url(#thongnhat-gold)" />
          <path d="M-34-70H54Q74-70 74-46T54-20H-34z" fill="url(#thongnhat-red)" />
          <path d="M-20-70V-20M26-70V-20" stroke="#ffd43c" strokeWidth="4.400" />
          <path
            d="M-32-62Q0-66 22-63"
            fill="none"
            stroke="#ffb09a"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.8"
          />
          <path d="M-80-20V-88H-32V-20z" fill="url(#thongnhat-red)" />
          <path d="M-88-86Q-56-104-24-86L-26-79H-86z" fill="#2560b4" />
          <path d="M-72-76H-40V-50H-72z" fill="url(#thongnhat-window)" />
          <circle
            cx="-56"
            cy="-35"
            r="9.500"
            fill={FLAG.red}
            stroke="#ffeb00"
            strokeWidth="1.800"
          />
          <path d={flagStar(7, -56, -34.6)} fill={FLAG.star} />
          <Rider x={-56} y={-54} s={0.86} look={{ shirt: '#2f72cc', hat: 'cap' }} />
          <path d="M-74-50H-38V-46H-74z" fill="#ffd43c" />
          <circle cx="70" cy="-73" r="6.500" fill="#fff6c8" stroke="#c98a1c" strokeWidth="2" />
        </Piece>
        <Piece box={box} pivot={[52, -50]} className="quockhanh-blink">
          <ellipse cx="42" cy="-51" rx="4.600" ry="6" fill={INK} />
          <ellipse cx="60" cy="-51" rx="4.200" ry="5.600" fill={INK} />
          <circle cx="40.500" cy="-53.500" r="1.900" fill="#fff" />
          <circle cx="58.600" cy="-53.500" r="1.700" fill="#fff" />
        </Piece>
        <Piece box={box}>
          <path d="M43-38Q52-35 61-38 59-27 52-27T43-38z" fill="#7a0f1c" />
          <circle cx="35" cy="-40" r="4.600" fill="#ffb09a" opacity="0.85" />
          <circle cx="67" cy="-40" r="4" fill="#ffb09a" opacity="0.85" />
        </Piece>
      </PieceGroup>
      <Wheel x={-58} r={14} box={box} />
      <Wheel x={-22} r={14} box={box} />
      <Wheel x={14} r={14} box={box} />
      <Piece box={box}>
        <circle cx="46" cy="-9" r="9" fill="#3a3048" />
        <circle cx="46" cy="-9" r="5.500" fill="#ffcf3c" />
      </Piece>
      <Piece box={box} className="theme-beat thongnhat-rod">
        <path d="M-58-14H14" stroke="#e8eef8" strokeWidth="4.400" strokeLinecap="round" />
        <circle cx="-58" cy="-14" r="3" fill="#8fa2bc" />
        <circle cx="-22" cy="-14" r="3" fill="#8fa2bc" />
        <circle cx="14" cy="-14" r="3" fill="#8fa2bc" />
      </Piece>
    </>
  );
}

interface CarProps {
  x: number;
  tone: 'blue' | 'teal' | 'vest';
  roof: string;
  label: string;
  riders: readonly [RiderLook, RiderLook];
}

/** Ba toa, chữ trên thành toa đọc nối từ trái sang phải. */
const CARS: readonly CarProps[] = [
  {
    x: -244,
    tone: 'teal',
    roof: '#14695e',
    label: 'BẮC - NAM',
    riders: [
      { shirt: '#9a6640', hat: 'cone' },
      { shirt: '#ee3a2c', hat: 'band' },
    ],
  },
  {
    x: -118,
    tone: 'vest',
    roof: '#b84a14',
    label: 'SUM HỌP',
    riders: [
      { shirt: '#f57aa3', hair: '#5a3428' },
      { shirt: '#7fa657', hair: '#eceef6' },
    ],
  },
  {
    x: 8,
    tone: 'blue',
    roof: '#174a8c',
    label: 'MỘT NHÀ',
    riders: [{ shirt: '#4f93e6', hat: 'helmet' }, { shirt: '#9a5fd6' }],
  },
];

function Car({ x, tone, roof, label, riders }: CarProps) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M-70-18H70V-12H-70z" fill="#3a3048" />
      <path d="M-58-14V-78Q-58-84-50-84H50Q58-84 58-78V-14z" fill="url(#thongnhat-cream)" />
      <path d="M-62-80Q-56-98 0-98T62-80V-76H-62z" fill={roof} />
      {[-28, 28].map((wx, i) => (
        <g key={wx}>
          <rect x={wx - 21} y="-72" width="42" height="32" rx="6" fill="#bfeaff" />
          <Rider x={wx} y={-46} s={0.86} look={riders[i]!} />
          <rect
            x={wx - 21}
            y="-72"
            width="42"
            height="32"
            rx="6"
            fill="none"
            stroke={`url(#thongnhat-${tone})`}
            strokeWidth="3.600"
          />
        </g>
      ))}
      <path d="M-58-38H58V-14H-58z" fill={`url(#thongnhat-${tone})`} />
      <path d="M-58-38H58" stroke="#ffd43c" strokeWidth="3" />
      <text
        y="-20.500"
        textAnchor="middle"
        fontSize="15.500"
        fontWeight="800"
        fill="#ffffff"
        textLength={label.length * 10.4}
        lengthAdjust="spacingAndGlyphs"
      >
        {label}
      </text>
      {[-36, 36].map((wx) => (
        <g key={wx}>
          <circle cx={wx} cy="-9" r="9" fill="#3a3048" />
          <circle cx={wx} cy="-9" r="5.500" fill="#ffcf3c" />
          <circle cx={wx} cy="-9" r="2" fill="#cc1f1c" />
        </g>
      ))}
    </g>
  );
}

/** Tàu Thống Nhất nối hai miền. */
export function Train() {
  const box = TRAIN_BOX;
  return (
    <>
      {CARS.map((car, i) => (
        <Piece key={car.x} box={box} className="theme-beat thongnhat-sway" delay={i * -0.4}>
          <Car {...car} />
        </Piece>
      ))}
      {[
        [-272, -54, '#fcd6b2'],
        [-90, -54, '#fcd6b2'],
      ].map(([x, y]) => (
        <Piece
          key={x}
          box={box}
          pivot={[Number(x) - 14, Number(y) + 6]}
          className="theme-beat quockhanh-cheer"
        >
          <path
            d={`M${Number(x) - 14} ${Number(y) + 6}l-10-16`}
            stroke={x === -272 ? '#9a6640' : '#7fa657'}
            strokeWidth="6"
            strokeLinecap="round"
          />
          <circle cx={Number(x) - 25} cy={Number(y) - 12} r="4.400" fill="#fcd6b2" />
        </Piece>
      ))}
      <Place scene={box} box={ENGINE_BOX} x={166} y={0}>
        <Engine />
      </Place>
    </>
  );
}

/** Mặt cười trên đầu xe, nhìn sang trái. */
function CarFace({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="-7" cy="0" rx="3.200" ry="4.400" fill={INK} />
      <ellipse cx="6" cy="0" rx="3.400" ry="4.600" fill={INK} />
      <circle cx="-8" cy="-1.800" r="1.300" fill="#fff" />
      <circle cx="4.800" cy="-1.800" r="1.400" fill="#fff" />
      <path d="M-6 7Q0 9 6 7 5 14 0 14T-6 7z" fill="#7a0f1c" />
    </g>
  );
}

/** Xe trộn bê tông. */
export function MixerTruck() {
  const box = MIXER_BOX;
  return (
    <>
      <PieceGroup box={box} className="theme-beat quockhanh-roll">
        <Piece box={box}>
          <ellipse rx="88" ry="4" fill={SHADOW} opacity="0.22" />
          <path d="M-84-22H84V-12H-84z" fill="#3a3f5c" />
          <path d="M66-24L76-78H84L82-24z" fill="#5a6684" />
        </Piece>
        <Piece box={box} pivot={[24, -54]} className="theme-rock thongnhat-drum">
          <path
            d="M-20-42Q-18-62 8-80L58-88Q80-86 78-66L68-44Q40-22 8-26-16-30-20-42z"
            fill="url(#thongnhat-coat)"
          />
          <path
            d="M-10-54Q12-46 10-26L26-25Q32-52 8-80L-2-72zM30-84Q56-58 46-30L62-38Q72-62 52-87z"
            fill="url(#thongnhat-vest)"
          />
        </Piece>
        <Piece box={box}>
          <path d="M-86-16V-52Q-84-82-62-84H-32V-16z" fill="url(#thongnhat-gold)" />
          <path d="M-79-56Q-77-76-60-77H-40V-56z" fill="#dff6ff" />
          <Rider x={-56} y={-60} s={0.66} look={{ shirt: '#ff9a3c', hat: 'helmet' }} />
          <CarFace x={-67} y={-42} />
          <circle cx="-48" cy="-36" r="4" fill="#ff8f5a" opacity="0.7" />
          <path d="M-90-18H-60V-11H-90z" fill="#cc1f1c" />
        </Piece>
      </PieceGroup>
      {[-58, 32, 62].map((x) => (
        <Wheel key={x} x={x} r={13} box={box} />
      ))}
    </>
  );
}

/** Bạn giao hàng đi xe máy, thùng hàng thắt nơ. */
export function DeliveryBike() {
  const box = BIKE_BOX;
  return (
    <>
      <PieceGroup box={box} className="theme-beat quockhanh-roll">
        <Piece box={box}>
          <ellipse rx="50" ry="3.600" fill={SHADOW} opacity="0.22" />
          <rect x="10" y="-74" width="40" height="36" rx="5" fill="url(#thongnhat-red)" />
          <path d="M27-74H33V-38H27zM10-59H50V-53H10z" fill="#ffd43c" />
          <path
            d="M30-74Q18-88 16-79 17-74 30-74 42-88 45-79 43-74 30-74z"
            fill="none"
            stroke="#ffd43c"
            strokeWidth="3.600"
          />
          <path d="M-34-15L-28-54" stroke="#5a6684" strokeWidth="5" strokeLinecap="round" />
          <path d="M-38-56L-24-58" stroke="#3a3048" strokeWidth="4.600" strokeLinecap="round" />
          <path
            d="M-32-44Q-24-22-10-22H34Q46-24 44-38H8Q-6-36-14-30-22-40-28-50z"
            fill="url(#thongnhat-teal)"
          />
          <path d="M-4-42H44Q48-36 40-34H4z" fill="#3a3048" />
          <circle cx="-34" cy="-45" r="4.600" fill="#fff6c8" stroke="#c98a1c" />
          <path
            d="M2-38L-10-24H-2"
            fill="none"
            stroke="#3a5690"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M-12-20H2V-14H-14z" fill="#fff" />
          <path d="M-8-38Q-10-62 2-64T16-38z" fill="url(#thongnhat-greenwear)" />
        </Piece>
        <Piece box={box} pivot={[2, -62]} className="theme-rock quockhanh-head">
          <Rider x={1} y={-65} s={1.04} look={{ shirt: 'none' }} />
          <path d="M-15-76Q-16-95 1-95T17-76L14-72H-12z" fill="url(#thongnhat-gold)" />
          <path
            d="M-17-77Q-4-83 12-79"
            fill="none"
            stroke="#d0801c"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="-4" cy="-74" r="2.300" fill={INK} />
          <circle cx="6" cy="-74" r="2.300" fill={INK} />
        </Piece>
        <Piece box={box}>
          <path d="M1-57L-24-54" stroke="#4fb47c" strokeWidth="7.600" strokeLinecap="round" />
          <circle cx="-28" cy="-54.500" r="4.400" fill={HAND} />
        </Piece>
      </PieceGroup>
      <Wheel x={-34} r={12} box={box} />
      <Wheel x={34} r={12} box={box} />
    </>
  );
}

/** Máy cày kéo rơ-moóc đầy lúa. */
export function RiceTractor() {
  const box = TRACTOR_BOX;
  return (
    <>
      <PieceGroup box={box} className="theme-beat quockhanh-roll">
        <Piece box={box}>
          <ellipse cx="28" rx="104" ry="4" fill={SHADOW} opacity="0.22" />
          <path d="M30-18H70" stroke="#5a6684" strokeWidth="5" />
          <path
            d={blobs([
              [76, -58, 13],
              [94, -66, 15],
              [114, -62, 14],
              [128, -56, 11],
            ])}
            fill="url(#thongnhat-rice)"
          />
          {[72, 92, 112].map((x, i) => (
            <RiceSheaf key={x} x={x} y={-60} s={0.6} turn={-14 + i * 12} />
          ))}
          <path d="M60-52H140L134-16H66z" fill="url(#thongnhat-blue)" />
          <path d="M62-42H138M64-30H136" stroke="#bfe2ff" strokeWidth="2.400" opacity="0.7" />
          <path d="M-58-58L-60-86H-52L-50-58z" fill="#3a3048" />
          <path d="M-78-20V-46Q-76-58-60-58H-20V-20z" fill="url(#thongnhat-red)" />
          <path d="M-22-18V-52H26Q40-50 40-30V-18z" fill="url(#thongnhat-red)" />
          <path d="M-20-54V-104M34-52V-104" stroke="#cc1f1c" strokeWidth="4" />
          <path d="M-28-102H42L38-110H-22z" fill="#2560b4" />
          <Rider x={8} y={-62} s={0.94} look={{ shirt: '#9a6640', hat: 'cone' }} />
          <path d="M-22-52L-8-60" stroke="#3a3048" strokeWidth="3.600" strokeLinecap="round" />
          <CarFace x={-62} y={-42} s={0.94} />
          <circle cx="-46" cy="-36" r="3.600" fill="#ffb09a" />
        </Piece>
      </PieceGroup>
      <Wheel x={-54} r={12} box={box} />
      <Wheel x={14} r={22} box={box} />
      <Wheel x={102} r={12} box={box} />
    </>
  );
}

const BANNER = { width: 280, height: 42 } as const;
const BANNER_SHAPE = 'M0 0H280L265 21 280 42H0z';
const FOLDS = 14;
const FOLD = BANNER.width / FOLDS;
/** Mỗi dải trễ hơn dải trước một chút nên sóng chạy từ máy bay ra đuôi băng. */
const FOLD_LAG = 0.27;

/** Một dải của băng chữ; dải sau nằm trong dải trước nên mép luôn liền (cùng cách với `WavingFlag`). */
function BannerFold({ index }: { index: number }) {
  // Phần thừa nằm dưới dải kế tiếp để không hở khe khi vẽ nhỏ.
  const wide = FOLD + (index < FOLDS - 1 ? 3 : 0);
  const delay = `${(index * FOLD_LAG - 10).toFixed(2)}s`;
  const slice = {
    viewBox: `${index * FOLD} 0 ${wide} ${BANNER.height}`,
    preserveAspectRatio: 'none',
    style: { width: `${(wide / FOLD) * 100}%`, animationDelay: delay },
  } as const;
  return (
    <div
      className="theme-rock thongnhat-ripple absolute inset-0 origin-left"
      style={
        {
          '--rest': `${Math.round(Math.sin(index * 0.85 + 0.6) * 60) / 10}deg`,
          animationDelay: delay,
        } as CSSProperties
      }
    >
      <svg {...slice} className="absolute top-0 left-0 h-full max-w-none">
        <path d={BANNER_SHAPE} fill="url(#thongnhat-red)" />
        <path d="M0 2.500H279M0 39.500H279" stroke="#ffd43c" strokeWidth="3" />
        <text
          x="136"
          y="30"
          textAnchor="middle"
          fontSize="25"
          fontWeight="800"
          fill="#fff3a0"
          textLength="236"
          lengthAdjust="spacingAndGlyphs"
        >
          MỪNG 30 - 4 VÀ 1 - 5
        </text>
      </svg>
      <svg {...slice} className="thongnhat-shade absolute top-0 left-0 h-full max-w-none">
        <path d={BANNER_SHAPE} fill="#4a0408" />
      </svg>
      {index < FOLDS - 1 && (
        <div className="absolute inset-y-0 left-full w-full">
          <BannerFold index={index + 1} />
        </div>
      )}
    </div>
  );
}

/** Máy bay cánh quạt có mặt cười, kéo băng chữ mừng ngày lễ. */
export function BannerPlane() {
  const box = PLANE_BOX;
  return (
    <>
      <PieceGroup box={box} pivot={[52, -2]} className="theme-rock thongnhat-banner">
        <Piece box={box}>
          <path d="M52-2L104-21M52-2L104 19" stroke="#fff6e0" strokeWidth="1.800" />
        </Piece>
        <Place scene={box} box={[0, 0, BANNER.width, BANNER.height]} x={104} y={-22}>
          <div className="absolute inset-y-0 left-0" style={{ width: `${100 / FOLDS}%` }}>
            <BannerFold index={0} />
          </div>
        </Place>
        <Piece box={box}>
          <path d="M104-24V22" stroke="#8a5a34" strokeWidth="4.600" strokeLinecap="round" />
          <circle cx="104" cy="-25" r="3" fill="#ffd43c" />
          <circle cx="104" cy="23" r="3" fill="#ffd43c" />
        </Piece>
      </PieceGroup>
      <Piece box={box}>
        <path d="M34-4L52-34H62L56 0z" fill="url(#thongnhat-blue)" />
        <path d="M-34-28H22" stroke="#e8962c" strokeWidth="6.600" strokeLinecap="round" />
        <path d="M-22-26L-18 8M8-26L6 8" stroke="#5a6684" strokeWidth="2.600" />
        <Rider x={8} y={-18} s={0.86} look={{ shirt: '#8a5a34', hat: 'cap' }} />
        <path
          d="M-46-12Q-48 8-36 14 0 24 34 8L60-4Q40-16-10-16-40-18-46-12z"
          fill="url(#thongnhat-gold)"
        />
        <path d="M-46-12Q-50 0-42 10L-34 14V-15z" fill="url(#thongnhat-red)" />
        <CarFace x={-25} y={-4} s={0.82} />
        <circle cx="-13" cy="4" r="3" fill="#ff9a6a" />
        <circle cx="28" cy="-1" r="6.600" fill={FLAG.red} stroke="#ffeb00" strokeWidth="1.400" />
        <path d={flagStar(5, 28, -0.7)} fill={FLAG.star} />
        <path d="M-30 12H20" stroke="#e8962c" strokeWidth="6.600" strokeLinecap="round" />
        <path d="M-14 18L-18 30M4 18L4 30" stroke="#5a6684" strokeWidth="2.600" />
        <circle cx="-19" cy="33" r="6" fill="#3a3048" />
        <circle cx="4" cy="33" r="6" fill="#3a3048" />
        <path d="M44-2H60" stroke="#2f72cc" strokeWidth="5" strokeLinecap="round" />
      </Piece>
      <Piece box={box} pivot={[-51, -1]} className="theme-beat thongnhat-prop">
        <path
          d="M-51-1Q-56-18-51-28-46-18-51-1zM-51-1Q-56 16-51 26-46 16-51-1z"
          fill="#5a6684"
          opacity="0.85"
        />
        <circle cx="-51" cy="-1" r="4.600" fill="#ffd43c" />
      </Piece>
    </>
  );
}

/** Bé ngồi lưng trâu thổi sáo. */
export function PlacedBuffalo(props: ActorProps) {
  const box = BUFFALO_BOX;
  return (
    <Place {...props} box={box}>
      <Piece box={box}>
        <ellipse rx="60" ry="5" fill={SHADOW} opacity="0.24" />
        <path d="M-44-34H-30V0H-46zM16-34H30V0H14z" fill="#474260" />
      </Piece>
      <Piece box={box} pivot={[-52, -54]} className="theme-rock quockhanh-wave">
        <path
          d="M-50-56Q-66-46-62-22"
          fill="none"
          stroke="#55506e"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path d="M-66-24Q-60-10-56-24z" fill="#3a3048" />
      </Piece>
      <Piece box={box}>
        <path d="M-32-34H-18V0H-34zM26-34H40V0H24z" fill="#55506e" />
        <path d="M-46-3H-30V0H-46zM-34-3H-18V0H-34zM14-3H30V0H14zM24-3H40V0H24z" fill="#2a2438" />
        <path
          d="M-56-48Q-54-68-28-68-4-64 14-68 42-70 44-46 42-24 20-23-10-18-36-22-56-28-56-48z"
          fill="url(#thongnhat-buffalo)"
        />
        <path d="M-34-68H-2L2-50Q-16-44-36-50z" fill="url(#thongnhat-red)" />
        <path d="M-35-53Q-16-47 1-53" fill="none" stroke="#ffd43c" strokeWidth="3" />
      </Piece>
      <PieceGroup box={box} pivot={[-16, -62]} className="theme-rock quockhanh-body">
        <Piece box={box}>
          <path
            d="M-22-68L-10-52-4-40"
            fill="none"
            stroke="#3b3048"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="-3" cy="-38" r="4.600" fill={HAND} />
          <path d="M-29-64Q-28-88-17-89T-5-64z" fill="url(#thongnhat-brown)" />
          <Rider x={-17} y={-90} s={0.98} look={{ shirt: 'none' }} />
          <ConeHat x={-17} y={-108} s={0.7} />
          <path d="M-17-90L16-84" stroke="#c98a4c" strokeWidth="3.600" strokeLinecap="round" />
          <path d="M-12-82L2-86" stroke="#b07848" strokeWidth="6.600" strokeLinecap="round" />
          <circle cx="4" cy="-86" r="3.800" fill={HAND} />
        </Piece>
      </PieceGroup>
      <PieceGroup box={box} pivot={[36, -58]} className="theme-rock quockhanh-head">
        <Piece box={box}>
          <path
            d="M34-74Q18-78 16-96 30-88 44-82M60-74Q76-78 78-96 64-88 50-82"
            fill="none"
            stroke="#e9dfcc"
            strokeWidth="6.600"
            strokeLinecap="round"
          />
          <path d="M28-70L14-64 28-60zM66-70L80-64 66-60z" fill="#6d688a" />
          <path
            d="M28-68Q28-84 47-84T66-68Q66-46 60-38 47-30 34-38 28-46 28-68z"
            fill="url(#thongnhat-buffalo)"
          />
          <path d="M33-46Q47-54 61-46 64-34 47-32 30-34 33-46z" fill="#c4b4c4" />
          <circle cx="41" cy="-43" r="2" fill="#4a3f55" />
          <circle cx="53" cy="-43" r="2" fill="#4a3f55" />
          <path
            d="M40-38Q47-34 54-38"
            fill="none"
            stroke="#4a3f55"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </Piece>
        <Piece box={box} pivot={[47, -62]} className="quockhanh-blink">
          <ellipse cx="38.500" cy="-62" rx="4" ry="5" fill={INK} />
          <ellipse cx="55.500" cy="-62" rx="4" ry="5" fill={INK} />
          <circle cx="37" cy="-64" r="1.600" fill="#fff" />
          <circle cx="54" cy="-64" r="1.600" fill="#fff" />
        </Piece>
      </PieceGroup>
    </Place>
  );
}

const SHOW_BOX: Box = [-150, -60, 300, 120];

const FORMATIONS = [
  { dots: digitDots('30-4'), color: '#ffe04a' },
  { dots: digitDots('1-5'), color: '#8df0ff' },
  { dots: starDots(56), color: '#ffd43c' },
] as const;

/** Mỗi đội hình tách ba tốp, bay tới từ ba phía rồi ráp lại; chỉ là vài nét chấm nên rất nhẹ. */
const SQUADS = [0, 1, 2] as const;

/** Màn trình diễn drone: lần lượt xếp thành 30-4, 1-5 và ngôi sao. */
export function DroneShow() {
  return FORMATIONS.map(({ dots, color }, act) =>
    SQUADS.map((squad): ReactNode => {
      const d = dots
        .filter((_, i) => i % 3 === squad)
        .map(([x, y]) => `M${x.toFixed(1)} ${y.toFixed(1)}h.1`)
        .join('');
      return (
        <Piece
          key={`${act}-${squad}`}
          box={SHOW_BOX}
          pivot={[0, 0]}
          className={`thongnhat-drones thongnhat-act-${act} thongnhat-squad-${squad}`}
        >
          <g fill="none" strokeLinecap="round" stroke={color}>
            <path d={d} strokeWidth="11" opacity="0.28" />
            <path d={d} strokeWidth="5.400" />
            <path d={d} strokeWidth="2.400" stroke="#ffffff" />
          </g>
        </Piece>
      );
    }),
  );
}
