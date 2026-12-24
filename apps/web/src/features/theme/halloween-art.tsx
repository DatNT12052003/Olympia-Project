import type { ReactNode } from 'react';
import { BAT_BOX, PUMPKIN_FACES, type PumpkinFace } from './halloween-shapes';
import { type ActorProps, type Box, Gradient, Piece, PieceGroup, Place } from './rig';
import { blobs } from './trungthu-shapes';

/** Cảnh vật và đồ vật của theme Halloween, tất cả tự vẽ; đứng trên gốc (0, 0). */

type Stops = readonly (readonly [offset: number, color: string, opacity?: number])[];

const two = (from: string, to: string): Stops => [
  [0, from],
  [1, to],
];

const VERTICAL: Record<string, Stops> = {
  orange: two('#ffb356', '#ea6a1f'),
  purple: two('#a978ee', '#6536b4'),
  dusk: two('#6d4aa6', '#38215f'),
  black: two('#5a4775', '#2c1d42'),
  red: two('#ff6f5e', '#c4223c'),
  green: two('#a8e05e', '#4b9a3a'),
  monster: two('#c3e88a', '#83bf55'),
  teal: two('#5cd3bd', '#1f8a86'),
  gold: two('#ffeea6', '#efa51e'),
  skin: two('#ffe6cc', '#f9c09a'),
  pale: two('#fdf6ff', '#dccbf2'),
  white: two('#ffffff', '#dcdcf5'),
  ghost: two('#ffffff', '#c3c8fb'),
  bone: two('#fffef6', '#e2dac6'),
  wrap: two('#fffaf0', '#dfd3bd'),
  stone: two('#cdc6e0', '#837b9f'),
  wood: two('#c07a44', '#74412a'),
  iron: two('#6b6184', '#2b2340'),
  slime: two('#c6f55f', '#54b83c'),
  swamp: two('#8ad858', '#2f7d4a'),
  flame: two('#ffe66b', '#ff6a2a'),
  lit: two('#fff6b0', '#ffb52e'),
  wall: two('#8a6bc0', '#54398a'),
  roof: two('#4b356e', '#2a1b45'),
};

const ACROSS: Record<string, Stops> = {
  trunk: two('#8a6a9c', '#46305c'),
};

const ROUND: Record<string, Stops> = {
  pumpkin: [
    [0, '#ffbe5e'],
    [0.55, '#fb8a2c'],
    [1, '#dd5a18'],
  ],
  'pumpkin-side': two('#f58128', '#c74a14'),
  moon: [
    [0, '#fff6cf'],
    [0.6, '#ffd785'],
    [1, '#ffae4e'],
  ],
  cauldron: two('#7a7096', '#2a2240'),
};

/** Màu chuyển dùng chung; đặt một lần ở đầu mỗi nền, không đặt trong phần tử `display: none`. */
export function ArtDefs() {
  return (
    <svg className="absolute size-0">
      <defs>
        {Object.entries(VERTICAL).map(([id, stops]) => (
          <Gradient key={id} id={`halloween-${id}`} stops={stops} />
        ))}
        {Object.entries(ACROSS).map(([id, stops]) => (
          <Gradient key={id} id={`halloween-${id}`} flat stops={stops} />
        ))}
        {Object.entries(ROUND).map(([id, stops]) => (
          <Gradient key={id} id={`halloween-${id}`} radial stops={stops} />
        ))}
        {/* Thân và cành là hai mảnh nên màu tính theo tọa độ chung, không theo từng mảnh. */}
        <linearGradient
          id="halloween-bark"
          gradientUnits="userSpaceOnUse"
          x1="-70"
          y1="0"
          x2="80"
          y2="0"
        >
          <stop offset="0" stopColor="#a98aa8" />
          <stop offset="1" stopColor="#5a3d6b" />
        </linearGradient>
        <radialGradient id="halloween-halo">
          <stop offset="0" stopColor="#ffd27a" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#ff9a3c" stopOpacity="0.4" />
          <stop offset="1" stopColor="#ff7a28" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="halloween-brew">
          <stop offset="0" stopColor="#d9ff7a" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#8be04a" stopOpacity="0.36" />
          <stop offset="1" stopColor="#5fc43a" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

export interface ArtProps {
  x?: number;
  y?: number;
  s?: number;
  turn?: number;
}

const at = ({ x = 0, y = 0, s = 1, turn = 0 }: ArtProps) =>
  `translate(${x} ${y})${turn ? ` rotate(${turn})` : ''} scale(${s})`;

/** Quả bí ngô cao chừng 60, rộng 66; `face` thì khoét mặt và sáng đèn bên trong. */
export function Pumpkin({
  face,
  glow = false,
  stem = true,
  ...place
}: ArtProps & { face?: PumpkinFace; glow?: boolean; stem?: boolean }) {
  return (
    <g transform={at(place)}>
      {glow && <circle cy="-20" r="62" fill="url(#halloween-halo)" opacity="0.7" />}
      <ellipse cx="-20" cy="-21" rx="14" ry="18" fill="url(#halloween-pumpkin-side)" />
      <ellipse cx="20" cy="-21" rx="14" ry="18" fill="url(#halloween-pumpkin-side)" />
      <ellipse cx="-10.5" cy="-22.5" rx="15" ry="21.5" fill="url(#halloween-pumpkin)" />
      <ellipse cx="10.5" cy="-22.5" rx="15" ry="21.5" fill="url(#halloween-pumpkin)" />
      <ellipse cy="-23" rx="11.5" ry="23" fill="url(#halloween-pumpkin)" />
      <path
        d="M-9.5-40Q-14-23-9-4M9.5-40Q14-23 9-4M-23-34Q-28-21-22-8M23-34Q28-21 22-8"
        fill="none"
        stroke="#c04a12"
        strokeWidth="1.7"
        strokeLinecap="round"
        opacity="0.55"
      />
      {stem && (
        <>
          <path d="M-6-42Q-4-52-12-57L-5-62Q5-56 6-42 0-39-6-42z" fill="url(#halloween-green)" />
          <path
            d="M5-46Q14-56 20-48 26-42 20-40"
            fill="none"
            stroke="#4b9a3a"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </>
      )}
      {face && (
        <path
          d={PUMPKIN_FACES[face]}
          fill="url(#halloween-lit)"
          stroke="#8f330a"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      )}
    </g>
  );
}

const PUMPKIN_BOX: Box = [-40, -66, 80, 72];

/** Bí ngô khoét mặt, ánh nến bập bùng. */
export function PlacedPumpkin({
  face = 'grin',
  children,
  ...props
}: ActorProps & { face?: PumpkinFace; children?: ReactNode }) {
  const box = PUMPKIN_BOX;
  return (
    <Place {...props} box={box} className={props.className}>
      <Piece box={box} pivot={[0, -20]} className="halloween-flicker" delay={props.delay}>
        <circle cy="-20" r="66" fill="url(#halloween-halo)" />
      </Piece>
      <Piece box={box}>
        <ellipse rx="34" ry="4.4" fill="#1a0d28" opacity="0.32" />
        <Pumpkin face={face} />
      </Piece>
      {children}
    </Place>
  );
}

const CANDY: Record<string, readonly [string, string]> = {
  orange: ['#ff9a3d', '#fff0c4'],
  purple: ['#a978ee', '#f2e4ff'],
  green: ['#7fcf4a', '#f3ffd8'],
  pink: ['#ff7fb0', '#fff0f6'],
};
export type CandyColor = 'orange' | 'purple' | 'green' | 'pink';

/** Viên kẹo gói giấy xoắn hai đầu, tâm ở gốc. */
export function Candy({ color = 'orange', ...place }: ArtProps & { color?: CandyColor }) {
  const [base = '', stripe = ''] = CANDY[color] ?? [];
  return (
    <g transform={at(place)}>
      <path d="M-8 0-20-8-18 0-20 8zM8 0 20-8 18 0 20 8z" fill={base} />
      <path d="M-9 0-18-4M-9 0-18 4M9 0 18-4M9 0 18 4" stroke={stripe} strokeWidth="1.3" />
      <circle r="10" fill={base} />
      <path
        d="M-3-9.5Q4-4 1 9.9M-9-4Q-3 0-5 8.6M4-9.2Q10-2 7 7"
        fill="none"
        stroke={stripe}
        strokeWidth="2.6"
      />
      <circle cx="-3.6" cy="-4" r="2.2" fill="#fff" opacity="0.75" />
    </g>
  );
}

/** Xô kẹo hình bí ngô, quai xách ở gốc (0, 0). */
export function Bucket(place: ArtProps) {
  return (
    <g transform={at(place)}>
      <path d="M-12 14Q-10 0 0 0T12 14" fill="none" stroke="#3d2a55" strokeWidth="2.4" />
      <Candy x={-6} y={12} s={0.46} turn={-30} color="pink" />
      <Candy x={6} y={11} s={0.46} turn={24} color="green" />
      <Candy x={0} y={9} s={0.44} turn={80} color="purple" />
      <g transform="translate(0 38) scale(0.52 0.56)">
        <ellipse cx="-20" cy="-21" rx="14" ry="18" fill="url(#halloween-pumpkin-side)" />
        <ellipse cx="20" cy="-21" rx="14" ry="18" fill="url(#halloween-pumpkin-side)" />
        <ellipse cx="-10" cy="-22" rx="15" ry="21" fill="url(#halloween-pumpkin)" />
        <ellipse cx="10" cy="-22" rx="15" ry="21" fill="url(#halloween-pumpkin)" />
        <ellipse cy="-22" rx="12" ry="22" fill="url(#halloween-pumpkin)" />
        <path d={PUMPKIN_FACES.grin} fill="#4a1c2e" />
      </g>
    </g>
  );
}

/** Mũ phù thủy, vành mũ nằm ngang ở y = 0, rộng 72; `band` là màu dải ruy băng. */
export function WitchHat({
  fill = 'url(#halloween-dusk)',
  brim = '#38215f',
  band = '#ff9a3d',
  ...place
}: ArtProps & { fill?: string; brim?: string; band?: string }) {
  return (
    <g transform={at(place)}>
      <path d="M-20-1Q-14-26-6-42 0-55 15-55 24-54 22-46 14-50 11-41 15-22 20-1z" fill={fill} />
      <path d="M7-40q6 3 10 1M9-30q5 2 9 0" stroke={brim} strokeWidth="2" strokeLinecap="round" />
      <path d="M-20-4Q-18-13-17-15 0-8 17.5-14L20-4Q0 4-20-4z" fill={band} />
      <path d="M-36 1Q-24-7-19-5 0 3 19-5 24-7 36 1 22 10 0 10T-36 1z" fill={brim} />
      <path d="M-30 0.5Q0 9 30 0.5" fill="none" stroke="#8d64cc" strokeWidth="1.6" opacity="0.7" />
      <path d="M-5.5-11h11v9.6h-11z" fill="none" stroke="#ffe07a" strokeWidth="2.8" />
    </g>
  );
}

/** Bia mộ; `cross` là bia chữ thập, còn lại là bia tròn đầu. */
export function Grave({ cross = false, ...place }: ArtProps & { cross?: boolean }) {
  return (
    <g transform={at(place)}>
      {cross ? (
        <path d="M-7 0V-34H-21V-48H-7V-62Q0-66 7-62V-48H21V-34H7V0z" fill="url(#halloween-stone)" />
      ) : (
        <>
          <path d="M-22 0V-38Q-22-60 0-60T22-38V0z" fill="url(#halloween-stone)" />
          <path
            d="M-16-2V-38Q-16-54 0-54T16-38V-2"
            fill="none"
            stroke="#6f678c"
            strokeWidth="1.8"
          />
          <g fill="#6f678c">
            <circle cx="0" cy="-37" r="8" />
            <path d="M-5-32H5V-26H-5z" />
          </g>
          <circle cx="-3" cy="-37" r="2.2" fill="#cdc6e0" />
          <circle cx="3" cy="-37" r="2.2" fill="#cdc6e0" />
          <path d="M-9-20H9M-6-14H6" stroke="#6f678c" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}
      <path
        d="M12-58 8-49 13-43"
        fill="none"
        stroke="#6f678c"
        strokeWidth="1.6"
        opacity={cross ? 0 : 1}
      />
      <path d="M-28 2Q-24-8-16-5-8-11 0-5 10-10 17-5 25-7 28 2z" fill="#4f8a4a" />
    </g>
  );
}

const LIMBS =
  'M-15 0Q-6-6-8-34-10-62-30-74-46-80-62-74-48-86-32-84-36-98-50-108-32-104-22-88-10-76-7-60-4-84-14-104-20-116-16-134-10-116-2-104 2-120 14-132 8-112 6-92 16-104 32-106 50-108 60-122 58-102 42-98 22-94 11-70 26-78 48-72 26-68 12-52 8-30 10-16 11-4 18 0z';

/** Cây khô trơ cành nhìn từ xa. */
export function BareTree({ fill, ...place }: ArtProps & { fill: string }) {
  return <path d={LIMBS} fill={fill} transform={at(place)} />;
}

/** Lâu đài ma trên đồi: bóng tối, cửa sổ sáng đèn. */
export function Castle({ fill, light, ...place }: ArtProps & { fill: string; light: string }) {
  return (
    <g transform={at(place)}>
      <g fill={fill}>
        <path d="M-62 8V-42H-34V-34H-26V-42H-14V-34H-2V-42H10V-34H22V-42H34V-34H52V8z" />
        <path d="M-68 8V-64H-40V8zM-74-62-54-104-34-62z" />
        <path d="M-20-30V-92H14V-30zM-28-90-3-142 22-90z" />
        <path d="M34 8V-58H60V8zM28-56 47-92 66-56z" />
        <path d="M-32-30V-68H-22V-30zM-37-67-27-88-17-67z" />
        <path d="M-54-103V-116L-42-111-54-107M-3-140V-156L11-150-3-145M47-91V-103L58-98.5 47-95" />
      </g>
      <g fill={light}>
        <path d="M-58-48V-54a4 5 0 0 1 8 0V-48zM-8-66V-74a5 6 0 0 1 10 0V-66zM43-40V-46a4 5 0 0 1 8 0V-40z" />
        <path d="M-9 8V-12a10 12 0 0 1 20 0V8z" />
        <path d="M-58-22h8v9h-8zM43-20h8v9h-8zM-30-20h7v9h-7zM22-20h7v9h-7z" />
        <circle cx="-3" cy="-98" r="4.4" />
      </g>
    </g>
  );
}

/** Hàng rào gỗ xiêu vẹo, dài `count` nan. */
export function Fence({ count, ...place }: ArtProps & { count: number }) {
  const lean = [-5, 3, -2, 6, -4, 2];
  return (
    <g transform={at(place)}>
      <path
        d={`M-4-25L${count * 17 - 9}-27M-4-11L${count * 17 - 9}-12`}
        stroke="#6b4a86"
        strokeWidth="4.4"
        strokeLinecap="round"
      />
      {Array.from({ length: count }, (_, i) => (
        <path
          key={i}
          d="M-5 2V-32L0-39 5-32V2z"
          fill="url(#halloween-trunk)"
          transform={`translate(${i * 17} 0) rotate(${lean[i % lean.length]})`}
        />
      ))}
    </g>
  );
}

const pane = (x: number, y: number, w: number, h: number) =>
  `M${x} ${y}h${w}v${-h * 0.62}q0${-h * 0.38}${-w / 2}${-h * 0.38}t${-w / 2} ${h * 0.38}z`;

/** Ngôi nhà ma xiêu vẹo nhưng vui: cửa là cái miệng, hai cửa sổ trên là đôi mắt. */
function MansionBody() {
  return (
    <>
      <path d="M-104 0H104L112 6H-112z" fill="#6f678c" />
      <path d="M-96 0-90-70H-38L-40 0z" fill="url(#halloween-wall)" />
      <path d="M44 0 40-62H94L100 0z" fill="url(#halloween-wall)" />
      <path d="M-50 0-46-104H46L52 0z" fill="url(#halloween-wall)" />
      <path
        d="M-92-52H-40M-94-28H-41M42-44H95M43-22H97M-47-84H47M-48-58H48M-49-30H50"
        stroke="#45306f"
        strokeWidth="1.4"
        opacity="0.45"
      />
      <path d="M-102-64-66-108-28-66Q-66-76-102-64z" fill="url(#halloween-roof)" />
      <path d="M30-58 68-96 106-56Q68-68 30-58z" fill="url(#halloween-roof)" />
      <path d="M56-86V-108H70V-74z" fill="#6f4a8c" />
      <path d="M53-108H73V-103H53z" fill="#8a6bc0" />
      <path
        d="M-60-98Q-26-122-10-158L4-166 12-156Q28-120 62-96 0-112-60-98z"
        fill="url(#halloween-roof)"
      />
      <path
        d="M-40-108Q0-120 42-106M-22-124Q2-130 26-122M-12-142Q2-146 16-140"
        fill="none"
        stroke="#7a59ad"
        strokeWidth="1.8"
        opacity="0.8"
      />
      <path d="M2-162V-180M2-180 18-175 2-169" stroke="#ff9a3d" strokeWidth="2.6" fill="#ff9a3d" />
      <path
        d={`${pane(-32, -62, 24, 32)}${pane(10, -62, 24, 32)}${pane(-80, -30, 26, 28)}${pane(58, -26, 26, 26)}`}
        fill="url(#halloween-lit)"
        stroke="#2f1d4c"
        strokeWidth="3"
      />
      <path
        d="M-20-62V-93M-32-74H-8M22-62V-93M10-74H34M-67-30V-57M71-26V-51"
        stroke="#2f1d4c"
        strokeWidth="2.2"
      />
      <path d="M-24 0V-24Q-24-46 1-46T26-24V0z" fill="#2f1d4c" />
      <path d="M-19 0V-23Q-19-41 1-41T21-23V0z" fill="#ff8f3a" />
      <path
        d="M-19-28-14-20-8-31-2-21 4-31 10-21 16-29 21-22V-24Q21-41 1-41T-19-24z"
        fill="#fff6d8"
      />
      <path d="M-10 0V-16Q-10-24 1-24T12-16V0z" fill="#ffe08a" />
      <path d="M-30 6H32L26-1H-24z" fill="#837b9f" />
    </>
  );
}

const MANSION_BOX: Box = [-116, -184, 232, 194];

/** Nhà ma có ma con thò ra ở cửa sổ bên và ánh đèn chập chờn. */
export function PlacedMansion(props: ActorProps) {
  const box = MANSION_BOX;
  return (
    <Place {...props} box={box} className={props.className}>
      <Piece box={box} pivot={[0, -60]} className="halloween-flicker">
        <circle cy="-56" r="120" fill="url(#halloween-halo)" opacity="0.55" />
      </Piece>
      <Piece box={box}>
        <MansionBody />
        <Pumpkin face="happy" x={-46} y={6} s={0.42} />
        <Pumpkin face="oh" x={50} y={6} s={0.36} />
      </Piece>
    </Place>
  );
}

/** Quầy kẹo mái sọc, biển "Kẹo hay ghẹo". */
export function CandyStall(place: ArtProps) {
  const stripes = ['#ff8f3a', '#fff1d6', '#7d4bcc', '#fff1d6', '#ff8f3a', '#fff1d6', '#7d4bcc'];
  return (
    <g transform={at(place)}>
      <path d="M-58 0V-96M58 0V-96" stroke="url(#halloween-trunk)" strokeWidth="6" />
      <path d="M-56-90H56V-38H-56z" fill="#35204f" />
      <g>
        <Candy x={-38} y={-52} s={0.7} turn={-20} color="pink" />
        <Candy x={-14} y={-54} s={0.7} turn={14} color="green" />
        <Candy x={12} y={-51} s={0.7} turn={-10} />
        <Candy x={38} y={-54} s={0.7} turn={24} color="purple" />
      </g>
      {[-42, -21, 0, 21, 42].map((x, i) => (
        <g key={x} transform={`translate(${x} -72)`}>
          <path d="M0 6V14" stroke="#fff1d6" strokeWidth="2" />
          <circle r="7" fill={i % 2 ? '#7fcf4a' : '#ff7fb0'} />
          <path d="M0 0q3-3 0-4-6 0-5 5 2 6 8 3" fill="none" stroke="#fff" strokeWidth="1.8" />
        </g>
      ))}
      <path d="M-66-40H66V-30H-66z" fill="url(#halloween-wood)" />
      <path d="M-60-30H60L56 2H-56z" fill="url(#halloween-purple)" />
      <path d="M-46-25H46V-7H-46z" fill="#ffe9b8" stroke="#7a4b26" strokeWidth="2" />
      <text
        y="-11.6"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="800"
        fill="#5b2a8c"
        fontFamily="Be Vietnam Pro, sans-serif"
      >
        Kẹo hay ghẹo?
      </text>
      {stripes.map((fill, i) => {
        const x = -70 + i * 20;
        const top = -49 + i * 14;
        return (
          <path
            key={x}
            d={`M${top}-122H${top + 14}L${x + 20}-94Q${x + 20}-83 ${x + 10}-83T${x}-94z`}
            fill={fill}
          />
        );
      })}
      <path d="M-52-124H52V-117H-52z" fill="#5b2a8c" />
      <Pumpkin face="wink" x={0} y={-120} s={0.5} />
    </g>
  );
}

const TREE_BOX: Box = [-120, -190, 240, 196];

/** Cây cổ thụ có mặt: mắt sáng chớp chớp, miệng cười, cành khẳng khiu. */
export function PlacedSpookyTree({ children, ...props }: ActorProps & { children?: ReactNode }) {
  const box = TREE_BOX;
  return (
    <Place {...props} box={box} className={props.className}>
      <Piece box={box} pivot={[0, -96]} className="theme-rock halloween-bough">
        <path
          d="M-22-84Q-34-116-62-120-88-120-104-104-96-128-74-134-86-146-104-148-80-158-60-138-48-132-36-120-38-150-54-168-34-164-24-142-18-124-8-110-8-140 2-168 6-184 18-188 12-162 14-136 28-154 48-160 68-162 80-178 80-156 64-148 40-138 32-118 52-130 78-124 98-118 112-128 106-106 86-106 54-108 24-82z"
          fill="url(#halloween-bark)"
        />
        <g fill="#ff9a3d">
          <path d="M-100-104q-9 5-7 15 9-3 9-14zM-54-168q-10-2-15 6 8 5 16-5zM80-178q8-7 17-3-5 9-17 4zM110-128q10 1 12 11-10 0-13-10z" />
          <path d="M-104-148q-10 2-12 11 10 0 13-10z" fill="#e8562c" />
          <path d="M18-188q4-8 13-6-2 9-13 7z" fill="#e8562c" />
        </g>
      </Piece>
      <Piece box={box}>
        <path
          d="M-34 4Q-60 4-70 12-54-6-38-12-24-40-28-92L30-94Q26-40 40-14 56-6 72 10 58 2 36 4 16-4 0 6-14-4-34 4z"
          fill="url(#halloween-bark)"
        />
        <path
          d="M-22-22Q-16-10-24 0M24-24Q20-12 28-2M-22-86Q-18-78-20-72M20-88Q16-80 20-74"
          fill="none"
          stroke="#38234c"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M-21-63Q-13-74-5-61-10-49-16-51-22-53-21-63zM21-63Q13-74 5-61 10-49 16-51 22-53 21-63z"
          fill="#2b1838"
        />
        <path d="M-20-36Q0-28 20-36 18-14 0-14T-20-36z" fill="#2b1838" />
        <path
          d="M-14-33.5 -10-25-6-31.600M4-31.5 9-25 13-33.500M-6-14.5 -2-21 3-14"
          fill="#ffd77a"
        />
        <path d="M-4-50Q0-40 5-48 2-42-4-50z" fill="#5a3f70" />
      </Piece>
      <Piece box={box} pivot={[0, -60]} className="halloween-blink">
        <circle cx="-13" cy="-60" r="5" fill="#ffe66b" />
        <circle cx="13" cy="-60" r="5" fill="#ffe66b" />
        <circle cx="-12" cy="-59" r="2.2" fill="#2b1838" />
        <circle cx="14" cy="-59" r="2.2" fill="#2b1838" />
      </Piece>
      {children}
    </Place>
  );
}

const SPIDER_BOX: Box = [-24, -2, 48, 110];

/** Nhện béo đeo nơ, thả mình lên xuống trên sợi tơ. Gốc là chỗ buộc tơ. */
export function PlacedSpider(props: ActorProps) {
  const box = SPIDER_BOX;
  return (
    <Place {...props} box={box} className={`theme-rock halloween-dangle ${props.className ?? ''}`}>
      <Piece box={box} pivot={[0, 0]} className="halloween-yoyo">
        <path d="M0-60V72" stroke="#f1e8ff" strokeWidth="1.3" opacity="0.8" />
        <path
          d="M-10 82-22 74-26 82M-11 86-24 86-27 94M-9 90-20 97-21 104M10 82 22 74 26 82M11 86 24 86 27 94M9 90 20 97 21 104"
          fill="none"
          stroke="#2c1d42"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cy="85" r="14" fill="url(#halloween-black)" />
        <circle cx="-5" cy="83" r="4.6" fill="#fff" />
        <circle cx="5" cy="83" r="4.6" fill="#fff" />
        <circle cx="-4" cy="84" r="2.3" fill="#2b1838" />
        <circle cx="4" cy="84" r="2.3" fill="#2b1838" />
        <path
          d="M-4 91q4 4 8 0"
          fill="none"
          stroke="#ff9a3d"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path d="M0 71-9 66V76zM0 71 9 66V76z" fill="#ff7fb0" />
      </Piece>
    </Place>
  );
}

const WING = 'M4-4Q14-22 34-20 44-18 45-6 40-10 35-5 33 0 34 6 28 0 22 3 18 7 17 12 12 4 4 7z';

/** Dơi con mắt to, vỗ cánh. */
export function Bat({ tone = 'black' }: { tone?: 'black' | 'purple' }) {
  const box = BAT_BOX;
  const fill = `url(#halloween-${tone})`;
  return (
    <>
      <Piece box={box} pivot={[4, 0]} className="theme-beat halloween-flap">
        <path d={WING} fill={fill} />
      </Piece>
      <Piece box={box} pivot={[-4, 0]} className="theme-beat halloween-flap-left">
        <path d={WING} fill={fill} transform="scale(-1 1)" />
      </Piece>
      <Piece box={box}>
        <path d="M-9-7-11-20-2-13zM9-7 11-20 2-13z" fill={fill} />
        <path d="M-7.5-10-9-16-4.5-12.500zM7.5-10 9-16 4.5-12.500z" fill="#ff9fc0" />
        <ellipse cy="0" rx="11.5" ry="13" fill={fill} />
        <circle cx="-4.4" cy="-3.5" r="3.6" fill="#fff" />
        <circle cx="4.4" cy="-3.5" r="3.6" fill="#fff" />
        <circle cx="-3.7" cy="-3" r="1.9" fill="#2b1838" />
        <circle cx="5.1" cy="-3" r="1.9" fill="#2b1838" />
        <path d="M-4 3.500Q0 6.5 4 3.5 3.5 7.5 0 7.500T-4 3.500z" fill="#ff8fa8" />
        <path d="M-3 4.400l1.2 2.8 1.2-2.100zM3 4.400l-1.2 2.8-1.2-2.100z" fill="#fff" />
      </Piece>
    </>
  );
}

/** Gói kẹo mọc cánh dơi, bay chập chờn xuống đất. */
export function WingedCandy() {
  const box: Box = [-46, -30, 92, 66];
  return (
    <>
      <Piece box={box} pivot={[8, 0]} className="theme-beat halloween-flap">
        <path d={WING} fill="url(#halloween-purple)" transform="translate(4 0)" />
      </Piece>
      <Piece box={box} pivot={[-8, 0]} className="theme-beat halloween-flap-left">
        <path d={WING} fill="url(#halloween-purple)" transform="translate(-4 0) scale(-1 1)" />
      </Piece>
      <PieceGroup box={box}>
        <Piece box={box}>
          <path d="M-16-6H16L19 26Q0 33-19 26z" fill="url(#halloween-orange)" />
          <path d="M-16-6-19-14-10-10-5-17 0-10 5-17 10-10 19-14 16-6z" fill="#ffd08a" />
          <path d="M-17-7Q0-2 17-7V-2Q0 3-17-2z" fill="#7d4bcc" />
          <g transform="translate(0 28) scale(0.68)" fill="#4a1c2e">
            <path d={PUMPKIN_FACES.happy} />
          </g>
        </Piece>
      </PieceGroup>
    </>
  );
}

/** Nấm độc mũ chấm bi, phát sáng nhẹ. */
export function Toadstool({ color = '#c13fae', ...place }: ArtProps & { color?: string }) {
  return (
    <g transform={at(place)}>
      <path d="M-6 0Q-3-10-5-20H5Q3-10 6 0z" fill="#fff1dc" />
      <path d="M-18-18Q-17-38 0-38T18-18Q0-12-18-18z" fill={color} />
      <circle cx="-7" cy="-26" r="3.2" fill="#ffe9fb" />
      <circle cx="4" cy="-31" r="2.6" fill="#ffe9fb" />
      <circle cx="10" cy="-22" r="2.6" fill="#ffe9fb" />
    </g>
  );
}

const CLOUD = blobs([
  [-52, 6, 13],
  [-30, -4, 19],
  [-4, -10, 23],
  [24, -2, 19],
  [48, 7, 12],
]);

/** Mây đêm. */
export function Cloud({ fill }: { fill: string }) {
  return (
    <svg viewBox="-68 -36 132 58" className="w-full overflow-visible">
      <path d={`${CLOUD}M-52 0V19H48V0z`} fill={fill} />
    </svg>
  );
}
