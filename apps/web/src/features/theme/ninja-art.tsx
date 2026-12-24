import { MAPLE_LEAF, roof } from './ninja-shapes';
import { type ActorProps, type Box, Gradient, Piece, Place } from './rig';

/** Cảnh vật của theme Ninja, tất cả tự vẽ; đứng trên gốc (0, 0). */

type Stops = readonly (readonly [offset: number, color: string, opacity?: number])[];

const VERTICAL: Record<string, Stops> = {
  blue: [
    [0, '#5f90f5'],
    [1, '#2f50ae'],
  ],
  pink: [
    [0, '#f27ab8'],
    [1, '#b8347f'],
  ],
  green: [
    [0, '#4fc88a'],
    [1, '#1f7d52'],
  ],
  red: [
    [0, '#f7616a'],
    [1, '#b8233f'],
  ],
  teal: [
    [0, '#5bc0b4'],
    [1, '#2b827e'],
  ],
  'teal-dark': [
    [0, '#2b827e'],
    [1, '#1a5653'],
  ],
  gold: [
    [0, '#ffec9c'],
    [1, '#efa51e'],
  ],
  skin: [
    [0, '#ffe4c8'],
    [1, '#f8bd94'],
  ],
  white: [
    [0, '#ffffff'],
    [1, '#ddd6ec'],
  ],
  torii: [
    [0, '#ff7158'],
    [1, '#cf2f35'],
  ],
  roof: [
    [0, '#7b74b8'],
    [1, '#443c80'],
  ],
  plaster: [
    [0, '#fffaf0'],
    [1, '#eadcd2'],
  ],
  wood: [
    [0, '#b8733f'],
    [1, '#7a4425'],
  ],
  stone: [
    [0, '#c9c4d9'],
    [1, '#8a83a6'],
  ],
  'bamboo-leaf': [
    [0, '#a5e06a'],
    [1, '#3f9a4a'],
  ],
  water: [
    [0, '#8fdcf2'],
    [1, '#3b93cc'],
  ],
  iron: [
    [0, '#e3e8f3'],
    [1, '#7f8aa6'],
  ],
  straw: [
    [0, '#f8dc94'],
    [1, '#cf9a45'],
  ],
};

const ACROSS: Record<string, Stops> = {
  bamboo: [
    [0, '#b5e57a'],
    [0.45, '#7cc455'],
    [1, '#3f8a43'],
  ],
  trunk: [
    [0, '#a87550'],
    [1, '#5f3a2c'],
  ],
  lantern: [
    [0, '#ff8a5c'],
    [0.5, '#f5484a'],
    [1, '#b8213a'],
  ],
};

const ROUND: Record<string, Stops> = {
  maple: [
    [0, '#ffb458'],
    [0.55, '#f5703a'],
    [1, '#cf3a33'],
  ],
  'maple-back': [
    [0, '#ef7a3c'],
    [1, '#a82a38'],
  ],
  cat: [
    [0, '#ffc277'],
    [1, '#ef8a35'],
  ],
  frog: [
    [0, '#b2ec74'],
    [1, '#45ae52'],
  ],
  rock: [
    [0, '#bdb7d2'],
    [1, '#6d6590'],
  ],
};

/** Màu chuyển dùng chung; đặt một lần ở đầu mỗi nền, không đặt trong phần tử `display: none`. */
export function ArtDefs() {
  return (
    <svg className="absolute size-0">
      <defs>
        {Object.entries(VERTICAL).map(([id, stops]) => (
          <Gradient key={id} id={`ninja-${id}`} stops={stops} />
        ))}
        {Object.entries(ACROSS).map(([id, stops]) => (
          <Gradient key={id} id={`ninja-${id}`} flat stops={stops} />
        ))}
        {Object.entries(ROUND).map(([id, stops]) => (
          <Gradient key={id} id={`ninja-${id}`} radial stops={stops} />
        ))}
        <radialGradient id="ninja-halo">
          <stop offset="0" stopColor="#ffeaa8" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ffc05c" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

interface ArtProps {
  x?: number;
  y?: number;
  s?: number;
  turn?: number;
}

const at = ({ x = 0, y = 0, s = 1, turn = 0 }: ArtProps) =>
  `translate(${x} ${y})${turn ? ` rotate(${turn})` : ''} scale(${s})`;

/** Phi tiêu bốn cánh bán kính 26; `plain` thì tô một màu cho bản rất nhỏ. */
export function Shuriken({ plain, ...place }: ArtProps & { plain?: string }) {
  const star = 'M0-26Q3-9 8-8T26 0Q9 3 8 8T0 26Q-3 9-8 8T-26 0Q-9-3-8-8T0-26z';
  return (
    <g transform={at(place)}>
      {plain ? (
        <path d={star} fill={plain} />
      ) : (
        <>
          <path d={star} fill="url(#ninja-iron)" stroke="#4d5674" strokeWidth="2" />
          <path d="M0-24 0-6 6-6zM24 0H6V6zM0 24V6H-6zM-24 0H-6V-6z" fill="#fff" opacity="0.6" />
          <circle r="4.4" fill="#4d5674" />
        </>
      )}
    </g>
  );
}

/** Cổng đỏ hai tầng xà, mái đen cong. */
export function Torii(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <path d="M-46-2-41-104H-31L-34-2zM46-2 41-104H31L34-2z" fill="url(#ninja-torii)" />
      <path d="M-40-60-41-104H-37L-38-2H-42z" fill="#fff" opacity="0.22" />
      <path d="M-49-10h18V0h-18zM31-10h18V0H31z" fill="#3a2f52" />
      <path d="M-54-84H54V-73H-54z" fill="url(#ninja-torii)" />
      <path d="M-54-75.5H54V-73H-54z" fill="#8c1a2c" opacity="0.5" />
      <path d="M-66-112Q0-100 66-112L62-97Q0-90-62-97z" fill="url(#ninja-torii)" />
      <path d="M-72-121Q0-106 72-121L68-110Q0-97-68-110z" fill="#3a2f52" />
      <path
        d="M-70-120Q0-105 70-120"
        fill="none"
        stroke="#7b74b8"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M-10-101H10V-76H-10z" fill="#3a2f52" stroke="url(#ninja-gold)" strokeWidth="2" />
      <Shuriken y={-88.5} s={0.29} plain="#ffd45c" />
      <path d="M-34-68Q0-54 34-68" fill="none" stroke="#e8c98a" strokeWidth="4" />
      {[-18, 0, 18].map((x) => (
        <path
          key={x}
          d={`M${x - 3} ${x ? -61 : -59}h6l3 7h-5l3 7h-5l2 6-9-9h5l-3-7z`}
          fill="#fffaf0"
        />
      ))}
    </g>
  );
}

const TORO_BOX: Box = [-24, -72, 48, 76];

/** Đèn đá, lửa bên trong lập lòe. */
export function PlacedStoneLantern(props: ActorProps) {
  const box = TORO_BOX;
  return (
    <Place {...props} box={box} className={props.className}>
      <Piece box={box} pivot={[0, -42]} className="ninja-glow">
        <circle cy="-42" r="38" fill="url(#ninja-halo)" opacity="0.8" />
      </Piece>
      <Piece box={box}>
        <path d="M-15-6H15L18 0H-18zM-6-30H6L8-6H-8zM-14-34H14L9-28H-9z" fill="url(#ninja-stone)" />
        <path d="M-10-50H10V-34H-10z" fill="#ffd86b" />
        <path d="M-12-50H-6V-34H-12zM6-50H12V-34H6zM-2-50H2V-34H-2z" fill="#8a83a6" />
        <path d="M-22-49Q-10-52-6-61H6Q10-52 22-49L19-46H-19z" fill="url(#ninja-stone)" />
        <path d="M0-71Q5-65 4-61H-4Q-5-65 0-71z" fill="#a8a2c0" />
        <path
          d="M-17-47.5q6-2 9-8M-7-8l1-20"
          stroke="#fff"
          strokeWidth="1.8"
          opacity="0.5"
          fill="none"
        />
        <path d="M-15-2q6-5 12-1 5 2 9 2v1h-22z" fill="#7cc455" opacity="0.8" />
      </Piece>
    </Place>
  );
}

const BAMBOO_BOX: Box = [-40, -190, 80, 194];

const SPRIG = 'M0 0Q14-14 30-10 20 0 0 0zM0 0Q18 2 28 14 12 14 0 0zM0 0Q8-18 20-26 20-10 0 0z';

/** Cây trúc cao, thân nhiều đốt, đung đưa theo gió. */
export function PlacedBamboo({ flip = false, ...props }: ActorProps & { flip?: boolean }) {
  const box = BAMBOO_BOX;
  return (
    <Place {...props} box={box} className={`theme-rock ninja-bamboo ${props.className ?? ''}`}>
      <Piece box={box}>
        <g transform={flip ? 'scale(-1 1)' : undefined}>
          <path d="M-5 2Q-6-90 3-184L8-183Q5-90 6 2z" fill="url(#ninja-bamboo)" />
          {[-28, -58, -88, -118, -146].map((y, i) => (
            <path
              key={y}
              d={`M${-4.8 + 5.4 * ((i + 1) / 6.3) ** 2} ${y}q5.4 2.6 10.6-.4`}
              stroke="#2f7340"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />
          ))}
          {[
            [4, -118, 1, 0.95],
            [0, -146, -1, 0.9],
            [5, -164, 1, 0.9],
            [-3, -88, -1, 0.75],
            [5, -183, -1, 0.72],
            [5, -183, 1, 0.8],
          ].map(([x, y, side, s]) => (
            <path
              key={`${y}${side}`}
              d={SPRIG}
              transform={`translate(${x} ${y}) scale(${(side ?? 1) * (s ?? 1)} ${s})`}
              fill="url(#ninja-bamboo-leaf)"
            />
          ))}
        </g>
      </Piece>
    </Place>
  );
}

const MAPLE_BOX: Box = [-86, -160, 172, 164];

type Blob = readonly [x: number, y: number, r: number];

/** Gộp nhiều hình tròn thành một mảng lá, để màu chuyển phủ đều cả tán. */
const blobs = (list: readonly Blob[]) =>
  list
    .map(([x, y, r]) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0 ${r} ${r} 0 1 0 ${-2 * r} 0z`)
    .join('');

const CROWN: {
  back: readonly Blob[];
  front: readonly Blob[];
  light: readonly Blob[];
  leaves: readonly (readonly [x: number, y: number, turn: number, fill: string])[];
} = {
  back: [
    [-62, -78, 17],
    [-42, -68, 17],
    [-18, -70, 18],
    [10, -70, 18],
    [36, -68, 18],
    [62, -80, 18],
    [0, -92, 40],
    [-46, -96, 24],
    [48, -98, 24],
  ],
  front: [
    [-54, -96, 19],
    [-36, -86, 18],
    [-10, -88, 18],
    [18, -86, 18],
    [42, -88, 18],
    [58, -102, 17],
    [-42, -116, 21],
    [44, -120, 20],
    [-20, -132, 21],
    [8, -138, 21],
    [28, -132, 18],
    [0, -108, 32],
  ],
  light: [
    [-36, -120, 12],
    [-14, -138, 13],
    [12, -143, 12],
    [-52, -100, 9],
  ],
  leaves: [
    [-30, -102, -20, '#ffd98a'],
    [6, -120, 14, '#ffd98a'],
    [38, -108, 40, '#ffc46b'],
    [-8, -94, 160, '#b32a35'],
    [26, -92, -30, '#b32a35'],
    [-52, -84, 30, '#ffb458'],
    [54, -88, -12, '#ffb458'],
    [-16, -124, 70, '#c9393a'],
    [24, -132, 10, '#c9393a'],
  ],
};

/** Cây phong đỏ, tán lá rung nhẹ. */
export function PlacedMaple(props: ActorProps) {
  const box = MAPLE_BOX;
  return (
    <Place {...props} box={box} className={props.className}>
      <Piece box={box}>
        <path
          d="M-15 2Q-7-10-8-34-10-56-34-72L-29-78Q-8-68-1-54 1-76-6-96L3-98Q10-76 9-60 20-74 40-80L43-74Q18-62 12-42 9-16 20 2 8-3 2 0-6-3-15 2z"
          fill="url(#ninja-trunk)"
        />
      </Piece>
      <Piece box={box} pivot={[0, -60]} className="theme-rock ninja-crown">
        <path d={blobs(CROWN.back)} fill="url(#ninja-maple-back)" />
        <path d={blobs(CROWN.front)} fill="url(#ninja-maple)" />
        <path d={blobs(CROWN.light)} fill="#ffc46b" opacity="0.5" />
        {CROWN.leaves.map(([x, y, turn, fill]) => (
          <path
            key={`${x},${y}`}
            d={MAPLE_LEAF}
            transform={`translate(${x} ${y}) rotate(${turn}) scale(0.62)`}
            fill={fill}
          />
        ))}
      </Piece>
    </Place>
  );
}

export function PaperLantern(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <circle cy="13" r="24" fill="url(#ninja-halo)" opacity="0.7" />
      <path d="M0-4V2" stroke="#3a2f52" strokeWidth="1.6" />
      <ellipse cy="13" rx="9.5" ry="11.5" fill="url(#ninja-lantern)" />
      <path
        d="M-8.6 8Q0 10.6 8.6 8M-9.4 13.4Q0 16 9.4 13.4M-8 19Q0 21.4 8 19"
        fill="none"
        stroke="#8c1a2c"
        strokeWidth="1"
        opacity="0.55"
      />
      <path d="M-5 .5H5V3H-5zM-5 23H5V25.6H-5z" fill="#3a2f52" />
      <path d="M0 25.6V32" stroke="#ffd45c" strokeWidth="2.6" />
    </g>
  );
}

/** Võ đường: mái cong lớn, rèm in phi tiêu, đèn lồng đỏ hai bên. */
export function Dojo(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <path d="M-80-8H80V2H-80z" fill="url(#ninja-stone)" />
      <path d="M-68-66H68V-8H-68z" fill="url(#ninja-plaster)" />
      <path
        d="M-68-66h7v58h-7zM61-66h7v58h-7zM-32-66h6v58h-6zM26-66h6v58h-6zM-68-14H68v6H-68z"
        fill="url(#ninja-wood)"
      />
      <path d="M-26-58H26V-8H-26z" fill="#4a2f3f" />
      <path
        d="M-26-58H26V-30Q20-27 14-30 8-27 1-30H-1Q-8-27-14-30-20-27-26-30z"
        fill="url(#ninja-blue)"
      />
      <path d="M0-58V-30M-13-58V-30M13-58V-30" stroke="#223a86" strokeWidth="1.4" />
      <Shuriken y={-44} s={0.38} plain="#fff8ea" />
      {[-46.5, 46.5].map((x) => (
        <g key={x}>
          <path d={`M${x - 10} -46h20v20h-20z`} fill="#ffd978" />
          <path
            d={`M${x - 10} -46h20v20h-20zM${x} -46v20M${x - 10} -36h20`}
            fill="none"
            stroke="#7a4425"
            strokeWidth="2.2"
          />
        </g>
      ))}
      <path d={roof(-64, 92, 34)} fill="url(#ninja-roof)" />
      <path
        d="M-40-96-62-66M-24-97-36-65M-8-97-12-65M8-97 12-65M24-97 36-65M40-96 62-66"
        stroke="#312a63"
        strokeWidth="1.8"
        opacity="0.55"
      />
      <path d="M-86-63.5H86" stroke="#a9a2e0" strokeWidth="2.6" />
      <path d="M-54-103H54V-95H-54z" fill="#312a63" />
      <path d="M-54-104q-9-2-9-11 8 3 13 6zM54-104q9-2 9-11-8 3-13 6z" fill="url(#ninja-gold)" />
      <path d="M-20-84H20V-68H-20z" fill="url(#ninja-wood)" stroke="#ffd45c" strokeWidth="1.8" />
      {[-12, 0, 12].map((x) => (
        <Shuriken key={x} x={x} y={-76} s={x ? 0.13 : 0.2} plain="#ffe9b0" />
      ))}
      <PaperLantern x={-78} y={-60} s={0.9} />
      <PaperLantern x={78} y={-60} s={0.9} />
    </g>
  );
}

/** Bia rơm tròn trên giá gỗ, đã cắm sẵn hai phi tiêu. */
export function Target(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <path
        d="M-16-30-24 0M16-30 24 0M-20-12H20"
        stroke="#7a4425"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cy="-46" r="30" fill="url(#ninja-straw)" stroke="#a8713a" strokeWidth="2.6" />
      <circle cy="-46" r="22" fill="#fff8ea" />
      <circle cy="-46" r="15.5" fill="#ff5a4f" />
      <circle cy="-46" r="8.5" fill="#fff8ea" />
      <circle cy="-46" r="3.6" fill="#ff5a4f" />
      <Shuriken x={14} y={-60} s={0.3} turn={20} />
      <Shuriken x={-15} y={-37} s={0.3} turn={-14} />
    </g>
  );
}

/** Hình nhân gỗ để tập võ. */
export function Dummy(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <path d="M-26 0Q-24-7 0-7T26 0z" fill="#5f3a2c" />
      <path d="M-26-44H26" stroke="#7a4425" strokeWidth="7" strokeLinecap="round" />
      <path d="M-9-66Q0-72 9-66L10-4H-10z" fill="url(#ninja-trunk)" />
      <path d="M-11-54H11V-34H-11z" fill="url(#ninja-straw)" />
      <path d="M-11-49 11-51M-11-44 11-46M-11-39 11-41" stroke="#a8713a" strokeWidth="1.6" />
      <circle cy="-78" r="16" fill="url(#ninja-straw)" stroke="#a8713a" strokeWidth="1.6" />
      <path
        d="M-9-82l6 6M-3-82l-6 6M3-82l6 6M9-82l-6 6"
        stroke="#4a2f3f"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path d="M-6-70q3-3 6 0t6 0" stroke="#4a2f3f" strokeWidth="2" fill="none" />
      <path d="M-15.8-83Q0-91 15.8-83L14-89Q0-97-14-89z" fill="#ff5a4f" />
    </g>
  );
}

/** Khúc gỗ thế thân, còn quấn khăn đỏ. */
export function Log(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <path d="M-11-46V-2Q0 4 11-2V-46z" fill="url(#ninja-trunk)" />
      <path d="M11-32 21-38 23-33 11-25z" fill="#7a4a34" />
      <ellipse cx="22" cy="-35.6" rx="2.2" ry="3" fill="#f3d3a4" />
      <ellipse cy="-46" rx="11" ry="4.6" fill="#f3d3a4" stroke="#7a4a34" strokeWidth="1.4" />
      <ellipse cy="-46" rx="5.4" ry="2.2" fill="none" stroke="#c98f5c" strokeWidth="1.2" />
      <path d="M-11-24Q0-19 11-24V-16Q0-11-11-16z" fill="#ff5a4f" />
      <path d="M-10-20-22-26-20-19-24-13-10-15z" fill="#cf2f3d" />
      <path
        d="M-5-38V-30M5-12V-5M4-40v5"
        stroke="#5f3a2c"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </g>
  );
}

/** Đám khói của bom khói, tâm ở gốc, rộng chừng 100. */
export function Smoke() {
  return (
    <>
      <g fill="#cfc6ea">
        <circle cx="-30" cy="12" r="18" />
        <circle cx="30" cy="12" r="19" />
        <circle cy="18" r="20" />
        <circle cx="-20" cy="-14" r="18" />
        <circle cx="21" cy="-15" r="19" />
      </g>
      <g fill="#fff">
        <circle cx="-31" cy="7" r="15.5" />
        <circle cx="29" cy="7" r="16.5" />
        <circle cx="-2" cy="12" r="18" />
        <circle cx="-19" cy="-18" r="15.5" />
        <circle cx="19" cy="-19" r="16.5" />
        <circle cy="-6" r="19" />
      </g>
      <path
        d="M-12-6q0-10 10-10t9 8-8 6M20 8q8-2 8 5t-8 5M-34 6q0-6 7-6"
        fill="none"
        stroke="#b7abdc"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </>
  );
}

export function Rock(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <path d="M-44 2Q-48-14-32-20-22-30 2-29 28-30 36-18 48-12 43 2z" fill="url(#ninja-rock)" />
      <path d="M-30-17Q-18-26 4-25 22-26 31-17 10-21-30-17z" fill="#fff" opacity="0.4" />
      <path d="M-38 2q3-9 12-6 6-6 13 0 7-3 10 6z" fill="#7cc455" />
    </g>
  );
}

/** Cầu gỗ đỏ cong qua hồ, hai đầu ở x = ±78. */
export function Bridge(place: ArtProps) {
  const posts = [-66, -40, -14, 14, 40, 66];
  const deck = (x: number) => -30 * (1 - (x / 84) ** 2);
  return (
    <g transform={at(place)}>
      <path
        d="M-84 4Q-50-32 0-32T84 4H70Q46-18 0-18T-70 4z"
        fill="url(#ninja-wood)"
        stroke="#5f3322"
        strokeWidth="1.4"
      />
      <path d="M-84 2Q-50-34 0-34T84 2" fill="none" stroke="#e8a868" strokeWidth="3" />
      {posts.map((x) => (
        <g key={x}>
          <path d={`M${x} ${deck(x)}v-23`} stroke="#d93f3c" strokeWidth="5" strokeLinecap="round" />
          <circle cx={x} cy={deck(x) - 25} r="3.8" fill="url(#ninja-gold)" />
        </g>
      ))}
      <path
        d="M-78-19Q-46-50 0-50T78-19M-74-8Q-44-39 0-39T74-8"
        fill="none"
        stroke="#e8504a"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </g>
  );
}

/** Lá sen có khía; `flower` thì nở bông sen hồng. */
export function LilyPad({ flower = false, ...place }: ArtProps & { flower?: boolean }) {
  return (
    <g transform={at(place)}>
      <path d="M0 0 22-5Q25 8 0 9T-25 0Q-22-9 6-8z" fill="#2f8f4e" transform="translate(0 2)" />
      <path d="M0 0 22-5Q25 8 0 9T-25 0Q-22-9 6-8z" fill="#7bd45e" />
      {flower && (
        <g transform="translate(-12 -2)">
          <path d="M-13-6Q-9 3 0 3T13-6Q6-6 0 0-6-6-13-6z" fill="#f27ab8" />
          <path d="M-7-13Q-10-2 0 2 10-2 7-13 2-9 0-5-2-9-7-13z" fill="#ff9fcb" />
          <path d="M0-17Q-6-7 0 1 6-7 0-17z" fill="#ffd3e6" />
        </g>
      )}
    </g>
  );
}

/** Ba cọc gỗ cao thấp để tập đứng; mặt cọc giữa ở (0, -44). */
export function Poles(place: ArtProps) {
  return (
    <g transform={at(place)}>
      {[
        [-32, 26],
        [32, 32],
        [0, 44],
      ].map(([x = 0, h = 0]) => (
        <g key={x}>
          <path d={`M${x - 10} ${-h}V-1Q${x} 4 ${x + 10}-1V${-h}z`} fill="url(#ninja-trunk)" />
          <ellipse
            cx={x}
            cy={-h}
            rx="10"
            ry="4"
            fill="#f3d3a4"
            stroke="#7a4a34"
            strokeWidth="1.3"
          />
          <path d={`M${x - 10} ${-h + 10}q10 4 20 0v5q-10 4-20 0z`} fill="#e8c98a" />
        </g>
      ))}
    </g>
  );
}

/** Cuộn mật thư buộc dây đỏ. */
export function Scroll(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <path d="M-22-8H22V8H-22z" fill="#fff4d8" stroke="#cf9a45" strokeWidth="1.4" />
      <path d="M-29-6H-22V6H-29zM22-6H29V6H22z" fill="url(#ninja-wood)" />
      <path d="M-24-9.5H-19V9.5H-24zM19-9.5H24V9.5H19z" fill="#5a3fb0" />
      <path d="M-4-8.6H4V8.6H-4z" fill="#ff5a4f" />
      <circle r="5.6" fill="url(#ninja-gold)" stroke="#b8730f" strokeWidth="1" />
    </g>
  );
}

/** Ô giấy đỏ thả cuộn mật thư xuống như dù. */
export function UmbrellaScroll() {
  return (
    <>
      <path d="M0 6V74" stroke="#7a4425" strokeWidth="3.4" strokeLinecap="round" />
      <path
        d="M-42 34Q-34 2 0 0T42 34Q31 27 21 34 10 27 0 34-10 27-21 34-31 27-42 34z"
        fill="url(#ninja-lantern)"
      />
      <path
        d="M-21 34Q-19 8 0 0 19 8 21 34 10 27 0 34-10 27-21 34z"
        fill="#ffb65c"
        opacity="0.85"
      />
      <path
        d="M0 0V33M-42 34Q-34 2 0 0 34 2 42 34"
        stroke="#8c1a2c"
        strokeWidth="1.4"
        fill="none"
        opacity="0.6"
      />
      <circle cy="-1" r="3.4" fill="#3a2f52" />
      <path d="M0 70-15 82M0 70 15 82" stroke="#e8c98a" strokeWidth="1.8" />
      <Scroll y={88} s={0.9} />
    </>
  );
}

/** Mây cuộn xoáy kiểu tranh khắc gỗ. */
export function Cloud({ fill, shade }: { fill: string; shade: string }) {
  return (
    <svg viewBox="0 0 200 74" className="w-full">
      <path
        d="M12 66a13 13 0 0 1 4-25 22 22 0 0 1 36-14 30 30 0 0 1 54-6 24 24 0 0 1 40 13 19 19 0 0 1 32 14 9 9 0 0 1 6 18z"
        fill={fill}
      />
      <path
        d="M58 44a14 14 0 1 1 14 14M66 45a6.5 6.5 0 1 1 6.5 6M124 48a11 11 0 1 1 11 11M28 52a8 8 0 1 1 8 8M12 66H184"
        fill="none"
        stroke={shade}
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Bóng cây trúc ở xa hoặc trên phong nền tối. */
export function BambooShadow({ x = 0, y = 0, s = 1, fill }: ArtProps & { fill: string }) {
  return (
    <g transform={at({ x, y, s })} fill={fill}>
      <path d="M-4 2Q-5-90 3-184L7-183Q4-90 5 2z" />
      {[
        [4, -118, 1],
        [0, -146, -1],
        [5, -164, 1],
        [-3, -88, -1],
        [5, -183, -1],
      ].map(([px, py, side = 1]) => (
        <path key={py} d={SPRIG} transform={`translate(${px} ${py}) scale(${side} 1)`} />
      ))}
    </g>
  );
}
