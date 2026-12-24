import { type CSSProperties, useId } from 'react';
import { type Box, Piece, PieceGroup, Place } from './rig';

/** Lân và rồng của theme Tết; màu chuyển lấy từ `ArtDefs` của tet-art.tsx. */

const LION_BOX: Box = [-104, -124, 208, 128];

/** Chân người múa mặc quần lông, treo ở hông (x, -40). */
function LionLeg({ x, far = false, back = false }: { x: number; far?: boolean; back?: boolean }) {
  return (
    <Piece
      box={LION_BOX}
      pivot={[x, -40]}
      className={`theme-beat tet-step ${back ? 'tet-step-back' : ''}`}
    >
      <g transform={`translate(${x} -40)`}>
        <path
          d="M-13-8H13Q15 10 9 30H-8Q-15 10-13-8z"
          fill={far ? '#96182a' : 'url(#tet-red-side)'}
        />
        <path
          d="M-13 6q3 9 6 3 2 9 7 3 4 8 7 2 4 6 6-3l1-8H-14zM-11 19q3 9 6 3 2 9 6 3 4 7 6 1 3 5 4-3l1-7H-12z"
          fill={far ? '#c98a1c' : 'url(#tet-gold)'}
        />
        <path d="M-8 29H9v3q10 0 11 5 0 3-3 3H-7q-3 0-3-3z" fill={far ? '#1f1623' : '#2f2233'} />
        <path
          d="M-9 39.500h28"
          stroke={far ? '#cdbfc4' : '#fff'}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path d="M-10 26q3 9 6 4 2 8 6 3 4 6 7 1l2-8z" fill={far ? '#d6c1b2' : 'url(#tet-fur)'} />
      </g>
    </Piece>
  );
}

type Point = readonly [x: number, y: number];

const at = ([x, y]: Point) => `${x.toFixed(1)} ${y.toFixed(1)}`;

const LION_CLOTH =
  'M44-94Q22-102 0-92-20-82-40-87-66-95-80-78-93-60-86-32-70-26-54-31-34-38-14-35 10-31 44-34z';
/** Vảy xếp lớp: hàng dưới bị hàng trên đè lên, so le nửa vảy. */
const LION_SCALES = Array.from({ length: 6 }, (_, i) => 5 - i).map((r) => ({
  y: -96 + r * 10,
  d: Array.from(
    { length: 11 },
    (_, i) => `M${-98 + i * 14 + (r % 2) * 7} ${-96 + r * 10}h14q0 9-7 14-7-5-7-14z`,
  ).join(''),
  fill: r % 2 ? '#e8323b' : '#f4503f',
}));

/** Con lân múa: đầu nhìn thẳng, mình vải phủ hai người, đầu gật, miệng đớp, tai vẫy, mắt chớp. */
export function Lion() {
  const box = LION_BOX;
  // Tên khuôn cắt phải riêng từng con: trùng tên với bản trong phần tử đang ẩn thì khuôn mất tác dụng.
  const cloth = useId();
  return (
    <>
      <Piece box={box}>
        <ellipse cx="-14" cy="1" rx="80" ry="5" fill="#2a0610" opacity="0.28" />
      </Piece>
      <LionLeg x={-54} far back />
      <LionLeg x={20} far />
      <LionLeg x={-68} />
      <LionLeg x={8} back />
      <PieceGroup box={box} pivot={[-10, 0]} className="theme-beat tet-lion-body">
        <Piece box={box} pivot={[-80, -66]} className="theme-rock tet-tail">
          <path
            d="M-74-54Q-98-54-103-74-106-92-94-108-95-98-88-96-86-108-74-114-78-104-72-100-68-92-76-86-82-80-78-74-74-70-68-72z"
            fill="url(#tet-orange)"
          />
          <path
            d="M-78-60Q-95-62-97-77-98-88-92-95-90-87-85-88-82-96-77-99-79-92-81-88-88-80-84-72-80-66-74-67z"
            fill="url(#tet-fur)"
          />
        </Piece>
        <Piece box={box}>
          <path
            d="M42-90Q46-106 28-111 32-104 24-103 18-113 4-109 11-104 5-100-4-108-17-101-9-98-14-93-24-101-36-95-28-93-32-88-44-99-57-96-50-92-54-88-67-94-77-85-70-83-72-76z"
            fill="url(#tet-gold)"
          />
          <clipPath id={cloth}>
            <path d={LION_CLOTH} />
          </clipPath>
          <g clipPath={`url(#${cloth})`}>
            <path d={LION_CLOTH} fill="#c81f30" />
            {LION_SCALES.map(({ y, d, fill }) => (
              <path key={y} d={d} fill={fill} stroke="#ffce4a" strokeWidth="1.3" />
            ))}
          </g>
          <circle cx="-34" cy="-62" r="14.5" fill="url(#tet-gold)" stroke="#c97c0c" />
          <circle cx="-34" cy="-62" r="11" fill="#c81f30" />
          <use href="#tet-mai" transform="translate(-34 -62) scale(0.95)" />
          <path
            d="M-90-36Q-86-20-79-15-79-22-74-25-70-16-62-13-63-21-57-26-51-18-43-17-45-25-39-30-32-22-24-22-27-29-21-32-14-23-5-23-8-30-2-31 6-21 15-22 11-29 18-31 26-22 36-24L46-37Q12-34-14-38-36-41-55-34-72-29-90-36z"
            fill="url(#tet-fur)"
          />
          <path
            d="M-87-35Q-71-29-55-34-35-41-14-38 12-34 44-37"
            fill="none"
            stroke="url(#tet-green)"
            strokeWidth="6"
          />
          <path
            d="M-88-38.500Q-72-32-56-37-35-44-14-41 12-37 44-40"
            fill="none"
            stroke="#ffd45c"
            strokeWidth="2"
          />
        </Piece>
        <PieceGroup box={box} pivot={[24, -58]} className="tet-lion-look">
          <PieceGroup box={box} pivot={[24, -58]} className="theme-beat tet-nod">
            <LionHead />
          </PieceGroup>
        </PieceGroup>
      </PieceGroup>
    </>
  );
}

/** Bờm quanh đầu: các chỏm lông nhọn xuôi từ đỉnh đầu xuống cằm, tính từ tâm mặt. */
function mane(count: number, rx: number, ry: number, depth: number) {
  const point = (turn: number, out: number): Point => {
    const a = (turn / count) * Math.PI * 2 - Math.PI / 2;
    return [(rx + out) * Math.cos(a), 2 + (ry + out) * Math.sin(a)];
  };
  return `M${at(point(0, 0))}${Array.from({ length: count }, (_, i) => {
    const right = i < count / 2;
    const tip = point(i + (right ? 1.15 : -0.15), depth);
    const [first, second] = right ? [0.35, 0.95] : [0.05, 0.65];
    return `Q${at(point(i + first, depth * (right ? 0.8 : 0.25)))} ${at(tip)}Q${at(point(i + second, depth * (right ? 0.25 : 0.8)))} ${at(point(i + 1, 0))}`;
  }).join('')}z`;
}
const MANE_OUTER = mane(18, 40, 37, 15);
const MANE_INNER = mane(16, 34, 31, 13);
const LION_EYES = [
  [-15, 1],
  [18, 0.94],
] as const;

/** Đầu lân nhìn thẳng, hơi lệch về hướng đi. Mọi mảnh vẽ quanh tâm mặt. */
function LionHead() {
  const box = LION_BOX;
  const face = 'translate(50 -72)';
  return (
    <>
      <Piece box={box}>
        <g transform={face}>
          <path d={MANE_OUTER} fill="url(#tet-orange)" />
          <path d={MANE_INNER} fill="url(#tet-fur)" />
        </g>
      </Piece>
      <Piece box={box} pivot={[50, -92]} className="theme-beat tet-ear">
        <g transform={face}>
          {[-1, 1].map((side) => (
            <g key={side} transform={`translate(${side * 32} -26) rotate(${side * 52})`}>
              <path d="M-8 4Q-11-14 0-23 11-14 8 4z" fill="url(#tet-gold)" />
              <path d="M-5 3Q-7-11 0-17 7-11 5 3z" fill="url(#tet-green)" />
              <circle cx="-4" cy="3" r="4.5" fill="#fff" />
              <circle cx="4" cy="3" r="4.5" fill="#fff" />
            </g>
          ))}
        </g>
      </Piece>
      <Piece box={box} pivot={[50, -66]} className="theme-beat tet-jaw">
        <g transform={face}>
          <path
            d="M-30 14Q-33 32-24 42-22 38-19 37-17 47-9 52-8 46-5 44 0 54 7 56 7 49 9 45 16 50 21 48 20 42 22 38 28 41 32 34 35 26 32 14z"
            fill="url(#tet-fur)"
          />
          <path d="M-28 8Q-28 35 2 36T32 8z" fill="url(#tet-red)" />
          <path d="M-28 12Q-26 35 2 36T32 12" fill="none" stroke="#ffd45c" strokeWidth="2.6" />
          <path d="M-23 8Q-22 29 2 30T27 8z" fill="#5c0a1b" />
          <path d="M-11 25Q-9 15 2 17 14 15 15 25 9 30 2 30T-11 25z" fill="#ff8a94" />
          <path d="M-19 23l4-6 4 9zM23 23l-4-6-4 9z" fill="#fff" />
        </g>
      </Piece>
      <Piece box={box}>
        <g transform={face}>
          <path
            d="M-34 6Q-41-20-25-33-13-42 1-42 16-42 28-33 43-20 37 6 34 14 24 13H-22Q-32 14-34 6z"
            fill="url(#tet-red)"
          />
          <path d="M-18 13h7l-3.5 6zM-8 13h8l-4 5zM4 13h8l-4 5zM15 13h7l-3.5 6z" fill="#fff" />
          <path
            d="M1-42Q13-34 10-23 6-16 1-14-4-16-8-23-11-34 1-42z"
            fill="url(#tet-gold)"
            stroke="#c97c0c"
          />
          <circle
            cx="1"
            cy="-26"
            r="5.6"
            fill="url(#tet-pearl)"
            stroke="#d2253a"
            strokeWidth="1.6"
          />
          <path
            d="M-31 1q-3 8 4 8t5-6-5-2M34 1q3 8-4 8t-5-6 5-2"
            fill="none"
            stroke="#ffd45c"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M-4-15Q-8-29-21-31-15-27-17-25-28-28-36-20-29-21-28-18-34-15-35-9-20-20-4-15zM6-15Q10-29 23-31 17-27 19-25 30-28 38-20 31-21 30-18 36-15 37-9 22-20 6-15z"
            fill="url(#tet-green)"
            stroke="#ffe27a"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {LION_EYES.map(([x, s]) => (
            <g key={x} transform={`translate(${x} -7) scale(${s})`}>
              <circle r="12.4" fill="url(#tet-gold)" />
              <circle r="10" fill="#fff" />
              <circle cx="2" cy="0.5" r="6.6" fill="#241320" />
              <circle cx="0" cy="-2.2" r="2.5" fill="#fff" />
              <circle cx="4.5" cy="3" r="1.1" fill="#fff" />
            </g>
          ))}
          <path
            d="M2 8Q-9 3-18 9-30 15-38 5-40 17-29 19-13 21 2 13 16 21 31 19 43 17 41 5 33 15 22 9 12 3 2 8z"
            fill="url(#tet-fur)"
          />
          <g fill="url(#tet-gold)" stroke="#c97c0c" strokeWidth="1">
            <circle cx="-6" cy="6" r="4.6" />
            <circle cx="9.5" cy="6" r="4.6" />
            <ellipse cx="1.8" cy="3.5" rx="6.8" ry="6.2" />
          </g>
          <ellipse cx="0" cy="0.8" rx="2.4" ry="1.6" fill="#fff" opacity="0.8" />
        </g>
      </Piece>
      <Piece box={box} className="tet-lids">
        <g transform={face}>
          {LION_EYES.map(([x, s]) => (
            <g key={x} transform={`translate(${x} -7) scale(${s})`}>
              <circle r="10.4" fill="#d2253a" />
              <path d="M-9 3Q0 10 9 3" fill="none" stroke="#ffe27a" strokeWidth="2.2" />
            </g>
          ))}
        </g>
      </Piece>
      <Piece box={box} pivot={[50, -112]} className="theme-beat tet-pom">
        <g transform={face}>
          {(
            [
              [-14, -38, -21, -53, '#ffd23d'],
              [16, -38, 24, -53, '#58c283'],
            ] as const
          ).map(([x, y, px, py, fill]) => (
            <g key={x}>
              <path d={`M${x} ${y}L${px} ${py}`} stroke="#ffd45c" strokeWidth="1.8" />
              <circle cx={px} cy={py} r="5" fill={fill} />
              <circle cx={px - 1.5} cy={py - 2} r="1.6" fill="#fff" opacity="0.7" />
            </g>
          ))}
          <path d="M-7-39Q-8-52 2-60 9-52 9-39 1-35-7-39z" fill="url(#tet-gold)" stroke="#c97c0c" />
          <path
            d="M-6.5-45q7 3 15 0M-4-51.500q5 2 11 0"
            stroke="#d2253a"
            strokeWidth="2"
            fill="none"
          />
        </g>
      </Piece>
    </>
  );
}

const DRAGON_BOX: Box = [0, -74, 372, 148];
const DRAGON_HEAD_BOX: Box = [-46, -58, 118, 104];

/** Thân rồng vẽ thẳng trên trục y = 0, thon về đuôi; phần uốn sóng do WavyDragon lo. */
function dragonBody({ from, to, thick }: { from: number; to: number; thick: number }) {
  const length = to - from;
  /** `t` từ đuôi (0) tới cổ (1); `side` từ lưng (-1) qua giữa thân (0) tới bụng (1). */
  const q = (t: number, side: number) =>
    at([
      from + t * length,
      (thick * 0.18 + thick * 0.82 * Math.min(1, Math.max(0, t) * 1.5) ** 0.8) * side,
    ]);
  const band = (top: number, bottom: number) => {
    const edge = (side: number) => Array.from({ length: 31 }, (_, i) => q(i / 30, side));
    return `M${edge(top).join('L')}L${edge(bottom).reverse().join('L')}z`;
  };
  /** Lặp một nét vẽ dọc thân; `step` tính theo nửa bề dày để hình to nhỏ đều cân đối. */
  const along = (start: number, step: number, draw: (t: number, step: number) => string) => {
    const size = (step * thick) / length;
    const count = Math.floor((1 - start) / size);
    return Array.from({ length: count }, (_, i) => draw(start + i * size, size)).join('');
  };
  const leg = 'q-7 5-2 10l-4 5m4-5 5 5m-5-5-8 1';
  return {
    skin: band(-1, 1),
    belly: band(0.4, 1),
    fins: along(
      0.04,
      1.08,
      (t, d) =>
        `M${q(t, -0.6)}Q${q(t, -1.7)} ${q(t - d * 0.4, -2.1)}Q${q(t + d * 0.7, -1.9)} ${q(t + d * 1.1, -0.6)}z`,
    ),
    scales: along(
      0.17,
      1.09,
      (t, d) => `M${q(t, -0.55)}Q${q(t + d * 0.42, 0.35)} ${q(t + d * 0.84, -0.55)}`,
    ),
    plates: along(0.12, 0.8, (t) => `M${q(t, 0.45)}L${q(t, 0.92)}`),
    legs: [0.36, 0.78].map((t) => `M${q(t, 0.7)}${leg}`).join(''),
    tail: `translate(${q(0, 0)}) scale(${(thick * 0.086).toFixed(2)}) translate(-22 0)`,
  };
}

function DragonBody({ shape }: { shape: ReturnType<typeof dragonBody> }) {
  return (
    <>
      <path
        d="M26-6Q14-8 8-22 6-12 9-6 0-10-8-6 0-2 2 3-4 4-7 11 6 11 13 5 20 4 26 4z"
        transform={shape.tail}
        fill="url(#tet-red)"
      />
      <path d={shape.fins} fill="#f0403c" />
      <path d={shape.skin} fill="url(#tet-hide)" />
      <path d={shape.belly} fill="#fff0bd" />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={shape.plates} stroke="#e8b659" strokeWidth="1.2" />
        <path d={shape.scales} stroke="#d98412" strokeWidth="1.9" />
        <path d={shape.legs} stroke="#c9720c" strokeWidth="5.5" />
        <path d={shape.legs} stroke="#fdc42f" strokeWidth="3.2" />
      </g>
    </>
  );
}

function DragonHead() {
  const box = DRAGON_HEAD_BOX;
  return (
    <>
      <Piece box={box} pivot={[0, -4]} className="theme-rock tet-mane">
        <path
          d="M12-26Q-8-40-28-34-18-30-16-24-32-26-42-14-28-16-22-10-36-6-40 8-28 0-20 4-28 12-24 24-14 12-2 16L16 4z"
          fill="url(#tet-red)"
        />
        <path
          d="M10-20Q-4-30-18-27-10-22-9-17-22-18-29-9-18-10-13-5-22 0-22 8-12 2-4 8z"
          fill="#ff9a3c"
        />
      </Piece>
      <Piece box={box}>
        <path
          d="M8-22Q2-38-14-46M-1-36Q-3-44 3-50M16-24Q16-40 6-54"
          fill="none"
          stroke="#a8641c"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M8-22Q2-38-14-46M-1-36Q-3-44 3-50M16-24Q16-40 6-54"
          fill="none"
          stroke="#f6d592"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
      </Piece>
      <Piece box={box} pivot={[14, 8]} className="theme-beat tet-jaw">
        <path d="M6 6Q12 24 32 21 46 19 45 9z" fill="url(#tet-orange)" />
        <path d="M14 8Q20 17 32 15 40 14 41 8z" fill="#8f1226" />
        <path d="M20 10q14-3 24 2-10 6-24-2z" fill="#ff7f86" />
        <path d="M14 20q-2 12-12 16 4-8 0-14zM24 22q2 10-5 18 0-10-3-16z" fill="url(#tet-red)" />
      </Piece>
      <Piece box={box}>
        <path
          d="M-8 10Q-14-20 10-28 28-30 34-16 46-20 54-10 58 2 48 6 36 3 26 9 18 6 12 14 2 20-8 10z"
          fill="url(#tet-scale)"
        />
        <path d="M30 6l2 5 3-6zM40 4l2 5 3-5z" fill="#fff" />
        <path
          d="M26 8Q36 2 48 5"
          fill="none"
          stroke="#c9660c"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="50" cy="-10" r="4.6" fill="#ffd45c" stroke="#d8790f" strokeWidth="1" />
        <circle cx="52" cy="-9" r="1.5" fill="#8a3b10" />
        <ellipse cx="22" cy="-13" rx="7.5" ry="7.8" fill="#fff" stroke="#d8790f" strokeWidth="1" />
        <circle cx="24.5" cy="-12.5" r="4.2" fill="#241320" />
        <circle cx="23" cy="-14.5" r="1.5" fill="#fff" />
        <path d="M10-20q8-10 20-3 5-5 9-2-5 2-7 7-10-6-22-2z" fill="url(#tet-red)" />
        <circle cx="10" cy="0" r="5" fill="#ff8a5c" opacity="0.6" />
      </Piece>
      <Piece box={box} pivot={[48, -3]} className="theme-rock tet-whisker">
        <path
          d="M48-3Q64-2 60 12T68 30M46-2Q54 8 46 18T48 36"
          fill="none"
          stroke="#ff5a3c"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </Piece>
    </>
  );
}

/*
 * Sóng chạy dọc thân từ đầu về đuôi. Hình thân thẳng được cắt thành các lát dọc; mỗi lát chỉ nhấc lên hạ
 * xuống và xô nghiêng (skewY) nên hai lát cạnh nhau luôn khớp mép và cả thân vẫn là một dải liền. Muốn
 * khớp thì mỗi lát phải lệch đúng một bước của tet-wave: STEPS, biên độ và độ nghiêng ở đây phải bằng
 * trong tet.css.
 */
const STEPS = 12;
const SLICE = 16;
/** Mỗi lát rộng thêm chừng này ở hai bên, đè lên lát cạnh để không lộ khe. */
const OVERLAP = 1.6;
const WAVE_BOX_HEIGHT = 148;
const WAVE_SECONDS = 2.4;
const WAVE_RISE = 9.8;
const WAVE_SLOPE = 0.485;

/** Kiểu của mảnh nằm cách chóp đuôi `steps` lát; tư thế đứng yên cũng là hình sóng. */
const waveStyle = (steps: number, tilt: (degrees: string) => string): CSSProperties => {
  const angle = (steps / STEPS) * Math.PI * 2;
  const degrees = (Math.atan(WAVE_SLOPE * Math.cos(angle)) * 180) / Math.PI;
  return {
    animationDelay: `${((-steps / STEPS) * WAVE_SECONDS).toFixed(2)}s`,
    transform: `translateY(${(Math.sin(angle) * WAVE_RISE).toFixed(2)}%) ${tilt(`${degrees.toFixed(1)}deg`)}`,
  };
};

interface WavyDragonProps {
  id: string;
  scene: Box;
  shape: ReturnType<typeof dragonBody>;
  /** Trục thân. */
  y: number;
  /** Bề ngang của cổ, chỗ gắn đầu. */
  neck: number;
  /** Cỡ của sóng và của đầu so với rồng lớn. */
  size: number;
  head: number;
}

function WavyDragon({ id, scene, shape, y, neck, size, head }: WavyDragonProps) {
  const [sx, sy, sw, sh] = scene;
  const slice = SLICE * size;
  const height = WAVE_BOX_HEIGHT * size;
  const wide = slice + OVERLAP * 2;
  const top = `${((y - height / 2 - sy) / sh) * 100}%`;
  const tall = `${(height / sh) * 100}%`;
  return (
    <>
      <svg className="absolute size-0">
        <defs>
          <g id={id}>
            <DragonBody shape={shape} />
          </g>
        </defs>
      </svg>
      {Array.from({ length: Math.ceil(neck / slice) + 1 }, (_, i) => (
        <svg
          key={i}
          viewBox={`${(i * slice - OVERLAP).toFixed(2)} ${-height / 2} ${wide.toFixed(2)} ${height}`}
          preserveAspectRatio="none"
          className="tet-wave absolute overflow-hidden"
          style={{
            left: `${((i * slice - OVERLAP - sx) / sw) * 100}%`,
            top,
            width: `${(wide / sw) * 100}%`,
            height: tall,
            ...waveStyle(i + 0.5, (degrees) => `skewY(${degrees})`),
          }}
        >
          <use href={`#${id}`} />
        </svg>
      ))}
      <div
        className="tet-wave-head absolute inset-x-0"
        style={{
          top,
          height: tall,
          transformOrigin: `${((neck - sx) / sw) * 100}% 50%`,
          ...waveStyle(neck / slice, (degrees) => `rotate(calc(${degrees} * 0.5))`),
        }}
      >
        <Place
          scene={[sx, y - height / 2, sw, height]}
          box={DRAGON_HEAD_BOX}
          x={neck}
          y={y}
          s={head}
        >
          <DragonHead />
        </Place>
      </div>
    </>
  );
}

const DRAGON_SHAPE = dragonBody({ from: 40, to: 290, thick: 16 });

/** Rồng vàng uốn lượn đuổi theo viên ngọc, quay mặt sang phải. */
export function Dragon() {
  const scene = DRAGON_BOX;
  return (
    <>
      <WavyDragon
        id="tet-dragon-body"
        scene={scene}
        shape={DRAGON_SHAPE}
        y={0}
        neck={288}
        size={1}
        head={1}
      />
      <Piece box={scene} className="theme-rock tet-chase">
        <circle cx="366" cy="-6" r="20" fill="url(#tet-halo)" />
        <path
          d="M355-2Q344-16 358-26 356-18 361-16 360-26 369-31 367-22 372-19 376-22 375-27 384-16 377-2z"
          fill="url(#tet-flame)"
        />
        <circle cx="366" cy="-6" r="9" fill="url(#tet-pearl)" />
      </Piece>
    </>
  );
}

const MINI_BOX: Box = [0, 0, 232, 64];
const MINI_SHAPE = dragonBody({ from: 22, to: 166, thick: 11 });

/** Rồng nhỏ bay trên header: thân ngắn, đầu to, vì rồng lớn thu nhỏ lại sẽ rối và mảnh. */
export function MiniDragon() {
  return (
    <>
      <WavyDragon
        id="tet-dragon-mini"
        scene={MINI_BOX}
        shape={MINI_SHAPE}
        y={35}
        neck={164}
        size={0.7}
        head={0.66}
      />
      <Piece box={MINI_BOX}>
        <circle cx="219" cy="30" r="13" fill="url(#tet-halo)" />
        <circle cx="219" cy="30" r="6.5" fill="url(#tet-pearl)" />
      </Piece>
    </>
  );
}
