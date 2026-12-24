import type { ReactNode } from 'react';
import { type ActorProps, type Box, Piece, PieceGroup, Place } from './rig';
import { BanyanCrown, Lantern, type LanternKind } from './trungthu-art';
import { type Blob, blobs, CUOI_BOX, HANG_BOX, KID_BOX, star } from './trungthu-shapes';

/** Người và con vật của theme Trung thu, đứng trên gốc (0, 0); màu chuyển lấy từ `ArtDefs`. */

const SKIN = 'url(#trungthu-skin)';
const INK = '#2b1a2e';
const HAIR = '#38243a';

/** `cap`: mũ ca lô gắn sao; `bunny`: bờm tai thỏ; `buns`: búi tóc; `tiger`: mặt nạ hổ đội lệch; `tuft`: tóc chỏm. */
export type KidLook = 'cap' | 'bunny' | 'buns' | 'tiger' | 'tuft';

const CLOTHES: Record<KidLook, { top: string; sleeve: string; bottom: string; skirt: boolean }> = {
  cap: { top: 'red', sleeve: '#ea4a48', bottom: '#3459c4', skirt: false },
  bunny: { top: 'pink', sleeve: '#f07ab2', bottom: '#d9468f', skirt: true },
  buns: { top: 'yellow', sleeve: '#f8c04c', bottom: '#dc3b46', skirt: true },
  tiger: { top: 'teal', sleeve: '#36b09a', bottom: '#7d4b30', skirt: false },
  tuft: { top: 'blue', sleeve: '#4f80e4', bottom: '#e8912c', skirt: false },
};

/** Phần nằm sau mặt: tóc sau gáy, búi tóc, tai thỏ. */
function BackHair({ look }: { look: KidLook }) {
  if (look === 'tuft') return null;
  return (
    <>
      {look === 'buns' && (
        <>
          <circle cx="-16" cy="-86" r="8.5" fill={HAIR} />
          <circle cx="16" cy="-86" r="8.5" fill={HAIR} />
          <path
            d="M-21-80-31-85-28-77-32-71-21-74zM21-80 31-85 28-77 32-71 21-74z"
            fill="#f4473f"
          />
        </>
      )}
      {look === 'bunny' && (
        <path d="M-21-68Q-23-90 0-90T21-68Q23-54 19-47-19-47-19-47-23-54-21-68z" fill={HAIR} />
      )}
      {look !== 'bunny' && <circle cy="-69.5" r="20.5" fill={HAIR} />}
    </>
  );
}

function Fringe({ look }: { look: KidLook }) {
  switch (look) {
    case 'cap':
      return (
        <>
          <path d="M-18-66Q-20-82-10-84H10Q20-82 18-66 15-71 13-77H-13Q-15-71-18-66z" fill={HAIR} />
          <path d="M-21-79Q0-90 21-79L16-99Q0-90-17-101z" fill="url(#trungthu-yellow)" />
          <path d="M-21-79Q0-90 21-79L20.5-84Q0-95-20.5-84z" fill="#f4473f" />
          <path d={star(5.6, 2.3, 0, -93)} fill="#f4473f" />
        </>
      );
    case 'bunny':
      return (
        <>
          <path
            d="M-18.5-62Q-21-84 0-85T18.5-62Q16-68 15-73-15-73-15-73-16-68-18.5-62z"
            fill={HAIR}
          />
          <path
            d="M-12-86Q-26-104-20-116-9-116-5-88zM12-86Q26-104 20-116 9-116 5-88z"
            fill="url(#trungthu-white)"
          />
          <path
            d="M-11-90Q-20-104-17-111-11-109-8-91zM11-90Q20-104 17-111 11-109 8-91z"
            fill="#ff9ccb"
          />
          <path
            d="M-20-76Q-16-88 0-88T20-76"
            fill="none"
            stroke="#ff7fb8"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </>
      );
    case 'buns':
      return (
        <path
          d="M-18.5-63Q-20-85 0-85T18.5-63Q16.5-71 14-75 6-71 0-78-6-71-14-75-16.5-71-18.5-63z"
          fill={HAIR}
        />
      );
    case 'tiger':
      return (
        <>
          <path
            d="M-18.5-64Q-20-84 0-85T18.5-64Q15-71 14-75 4-72-14-76-16-70-18.5-64z"
            fill={HAIR}
          />
          <g transform="translate(2 -90) rotate(10)">
            <circle cx="-13" cy="-9" r="5.4" fill="#ff9a3d" />
            <circle cx="13" cy="-9" r="5.4" fill="#ff9a3d" />
            <circle cx="-13" cy="-9" r="2.5" fill="#ffe0c0" />
            <circle cx="13" cy="-9" r="2.5" fill="#ffe0c0" />
            <path d="M-17 2Q-19-15 0-15T17 2Q16 12 0 12T-17 2z" fill="url(#trungthu-carp)" />
            <path
              d="M0-15v5.5M-5-14.5l1 4.5M5-14.5l-1 4.5M-17-1l5 .8M17-1l-5 .8M-16 4l4.6-.4M16 4l-4.6-.4"
              stroke="#6b2a1c"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path d="M-10 5Q-9-1 0-1T10 5Q8 11 0 11T-10 5z" fill="#fff6dc" />
            <circle cx="-7" cy="-4.5" r="3" fill="#fff" />
            <circle cx="7" cy="-4.5" r="3" fill="#fff" />
            <circle cx="-6.5" cy="-4.3" r="1.7" fill={INK} />
            <circle cx="7.5" cy="-4.3" r="1.7" fill={INK} />
            <path d="M-2.6 1h5.2L0 4z" fill="#d9304a" />
            <path
              d="M0 4q-1 3-4 2.6M0 4q1 3 4 2.6"
              fill="none"
              stroke="#6b2a1c"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </g>
        </>
      );
    case 'tuft':
      return (
        <>
          <path d="M-12-81Q-14-95 0-92 14-95 12-81 8-86 5-80 0-85-5-80-8-86-12-81z" fill={HAIR} />
          <path d="M-18-72q-3-7 2-10 2 5 1 9zM18-72q3-7-2-10-2 5-1 9z" fill={HAIR} />
        </>
      );
  }
}

const SMILE = 'M-5.5-58.5Q0-56.5 5.5-58.5 5-50.5 0-50.5T-5.5-58.5z';

function Face() {
  return (
    <>
      <circle cx="-18" cy="-64" r="4" fill={SKIN} />
      <circle cx="18" cy="-64" r="4" fill={SKIN} />
      <path d="M-18-68Q-18-84 0-84T18-68Q18-47 0-47T-18-68z" fill={SKIN} />
      <circle cx="-11.5" cy="-58.5" r="3.8" fill="#ff8f86" opacity="0.6" />
      <circle cx="11.5" cy="-58.5" r="3.8" fill="#ff8f86" opacity="0.6" />
      <path d={SMILE} fill="#a8243a" />
      <path d="M-4.6-58.2Q0-56.5 4.6-58.2L4-56.3Q0-55-4-56.3z" fill="#fff" />
      <path
        d="M-10.5-73q3-2 5.6-.6M10.5-73q-3-2-5.6-.6"
        fill="none"
        stroke={HAIR}
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </>
  );
}

function Eyes() {
  return (
    <>
      <ellipse cx="-7.5" cy="-65.5" rx="3.1" ry="4" fill={INK} />
      <ellipse cx="7.5" cy="-65.5" rx="3.1" ry="4" fill={INK} />
      <circle cx="-8.5" cy="-67.2" r="1.3" fill="#fff" />
      <circle cx="6.5" cy="-67.2" r="1.3" fill="#fff" />
    </>
  );
}

function KidHead({ look, box }: { look: KidLook; box: Box }) {
  return (
    <PieceGroup box={box} pivot={[0, -48]} className="theme-rock trungthu-head">
      <Piece box={box}>
        <BackHair look={look} />
        <Face />
      </Piece>
      <Piece box={box} pivot={[0, -65.5]} className="trungthu-blink">
        <Eyes />
      </Piece>
      <Piece box={box}>
        <Fringe look={look} />
      </Piece>
    </PieceGroup>
  );
}

function Leg({ x, bottom, skirt }: { x: number; bottom: string; skirt: boolean }) {
  return (
    <>
      <path d={`M${x - 3.6}-20h7.2V-4h-7.2z`} fill="#f9c8a4" />
      {!skirt && <path d={`M${x - 5.5}-26h11V-11h-11z`} fill={bottom} />}
      <path d={`M${x - 5}-5h9q4 1 4 5h-13z`} fill={skirt ? '#c9243a' : '#5a3a4a'} />
    </>
  );
}

function Torso({ look }: { look: KidLook }) {
  const { top, bottom, skirt } = CLOTHES[look];
  return (
    <>
      {skirt ? (
        <path d="M-11-30H11L17-12Q0-6-17-12z" fill={bottom} />
      ) : (
        <path d="M-12-28H12V-19H-12z" fill={bottom} />
      )}
      <path
        d="M-11-49Q0-53 11-49 14-38 13.5-24 0-20-13.5-24-14-38-11-49z"
        fill={`url(#trungthu-${top})`}
      />
      <path d="M-6-51Q0-43 6-51L4-52H-4z" fill={SKIN} />
      <path
        d="M-6.5-50.5Q0-42 6.5-50.5"
        fill="none"
        stroke="#fff6dc"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path d="M0-45V-24" stroke="#fff6dc" strokeWidth="1.3" opacity="0.7" />
      <path d="M-2.5-39h5M-2.5-32h5" stroke="#ffe07a" strokeWidth="2.4" strokeLinecap="round" />
    </>
  );
}

type Point = readonly [number, number];

/** Tay từ vai tới bàn tay: tay áo ngắn, bàn tay tròn. */
function Arm({ look, from: [x, y], to: [tx, ty] }: { look: KidLook; from: Point; to: Point }) {
  const mid = `${(x + (tx - x) * 0.45).toFixed(1)} ${(y + (ty - y) * 0.45).toFixed(1)}`;
  return (
    <>
      <path d={`M${x} ${y}L${tx} ${ty}`} stroke="#fbc9a5" strokeWidth="6.4" strokeLinecap="round" />
      <path
        d={`M${x} ${y}L${mid}`}
        stroke={CLOTHES[look].sleeve}
        strokeWidth="9"
        strokeLinecap="round"
      />
      <circle cx={tx} cy={ty} r="4.5" fill={SKIN} />
    </>
  );
}

const STICK_TIP: Point = [57, -98];

/** Que tre cầm nghiêng, lồng đèn đung đưa ở đầu que. */
function HeldLantern({ kind, color }: { kind: LanternKind; color?: string }) {
  const [x, y] = STICK_TIP;
  return (
    <>
      <Piece box={KID_BOX}>
        <path
          d="M19-34Q34-72 57-98"
          fill="none"
          stroke="#c98a4a"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </Piece>
      <Piece box={KID_BOX} pivot={STICK_TIP} className="theme-rock trungthu-lantern">
        <Lantern kind={kind} color={color} x={x} y={y} s={0.96} />
      </Piece>
    </>
  );
}

/** Trống ếch đeo trước bụng, hai dùi gõ thay phiên. */
function HandDrum({ box }: { box: Box }) {
  return (
    <>
      <Piece box={box}>
        <path
          d="M-10-47Q-16-36-15-24M10-47Q16-36 17-24"
          fill="none"
          stroke="#ffd45c"
          strokeWidth="3"
        />
        <path d="M-17-29H19L15-11Q1-6-13-11z" fill="url(#trungthu-red)" />
        <path
          d="M-16-24-9-10-2-24 5-9 11-24 16-13"
          fill="none"
          stroke="#ffd45c"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <ellipse cx="1" cy="-29" rx="18" ry="5" fill="#fff6dc" stroke="#e59d22" strokeWidth="2" />
      </Piece>
      {([-1, 1] as const).map((side) => (
        <Piece
          key={side}
          box={box}
          pivot={[side * 12, -46]}
          className={`theme-beat ${side < 0 ? 'trungthu-stick' : 'trungthu-stick-right'}`}
        >
          <path
            d={`M${side * 21}-36L${side * 5 + 1}-31`}
            stroke="#c98a4a"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <Arm look="cap" from={[side * 12, -45]} to={[side * 22, -35]} />
        </Piece>
      ))}
    </>
  );
}

interface KidProps {
  look: KidLook;
  /** Đèn cầm tay; `drum`: đánh trống ếch. */
  holds: LanternKind | 'drum';
  color?: string;
  walking?: boolean;
}

/** Một bé rước đèn; `walking` thì hai chân bước. */
export function Kid({ look, holds, color, walking = false }: KidProps) {
  const box = KID_BOX;
  const { bottom, skirt } = CLOTHES[look];
  const drum = holds === 'drum';
  return (
    <>
      {walking ? (
        [-6, 6].map((x) => (
          <Piece
            key={x}
            box={box}
            pivot={[x, -24]}
            className={`theme-beat ${x < 0 ? 'trungthu-step' : 'trungthu-step-back'}`}
          >
            <Leg x={x} bottom={bottom} skirt={skirt} />
          </Piece>
        ))
      ) : (
        <Piece box={box}>
          <ellipse rx="19" ry="3.6" fill="#10204f" opacity="0.28" />
          <Leg x={-6} bottom={bottom} skirt={skirt} />
          <Leg x={6} bottom={bottom} skirt={skirt} />
        </Piece>
      )}
      <Piece box={box}>
        <Torso look={look} />
        {!drum && <Arm look={look} from={[11, -45]} to={[20, -36]} />}
      </Piece>
      {!drum && (
        <Piece box={box} pivot={[-11, -45]} className="theme-rock trungthu-wave">
          <Arm look={look} from={[-11, -45]} to={walking ? [-22, -33] : [-27, -58]} />
        </Piece>
      )}
      <KidHead look={look} box={box} />
      {drum ? <HandDrum box={box} /> : <HeldLantern kind={holds} color={color} />}
    </>
  );
}

export function PlacedKid({ look, holds, color, ...props }: ActorProps & KidProps) {
  return (
    <Place {...props} box={KID_BOX} className={`theme-rock trungthu-body ${props.className ?? ''}`}>
      <Kid look={look} holds={holds} color={color} />
    </Place>
  );
}

/** Gốc (0, 0) là chỗ buộc dây trên cành, tấm ván ở y = 102. */
const SWING_BOX: Box = [-34, -2, 68, 128];
const SEAT = 122;

/** Bé ngồi xích đu treo dưới cành đa, chân đung đưa. */
export function PlacedSwing(props: ActorProps) {
  const box = SWING_BOX;
  return (
    <Place {...props} box={box} className={`theme-rock trungthu-swing ${props.className ?? ''}`}>
      <Piece box={box}>
        <path d="M-17 0V102M17 0V102" stroke="#e8c98a" strokeWidth="2.6" />
        <path d="M-21 100H21V105H-21z" fill="url(#trungthu-wood)" />
        <g transform={`translate(0 ${SEAT})`}>
          <Torso look="buns" />
        </g>
      </Piece>
      <Piece box={box} pivot={[0, 102]} className="theme-rock trungthu-kick">
        <g transform="translate(0 102)">
          <path d="M-10 4h7v9h-7zM3 4h7v9H3z" fill="#f9c8a4" />
          <path d="M-11 12h9q2 5 0 6h-9zM2 12h9q2 5 0 6H2z" fill="#c9243a" />
          <path d="M-13-6H13L14 5H-14z" fill="#dc3b46" />
        </g>
      </Piece>
      <Piece box={box}>
        <Arm look="buns" from={[-11, 77]} to={[-17, 61]} />
        <Arm look="buns" from={[11, 77]} to={[17, 61]} />
      </Piece>
      <div
        className="absolute inset-0"
        style={{ transform: `translateY(${(SEAT / box[3]) * 100}%)` }}
      >
        <KidHead look="buns" box={box} />
      </div>
    </Place>
  );
}

const RABBIT_BOX: Box = [-46, -138, 136, 144];

function RabbitFace({ children }: { children?: ReactNode }) {
  return (
    <>
      <path d="M-24-72Q-25-95 0-95T24-72Q23-50 0-50T-24-72z" fill="url(#trungthu-rabbit)" />
      <circle cx="-14.5" cy="-62.5" r="5" fill="#ffa9c4" opacity="0.75" />
      <circle cx="14.5" cy="-62.5" r="5" fill="#ffa9c4" opacity="0.75" />
      <path d="M-3.2-67h6.4L0-63z" fill="#f0568f" />
      <path d="M-5-60.5Q0-58.5 5-60.5 4-54 0-54T-5-60.5z" fill="#a8243a" />
      <path
        d="M0-63v2.5M0-60.5q-2 1.5-5 0M0-60.5q2 1.5 5 0"
        fill="none"
        stroke="#7d5a78"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {children}
    </>
  );
}

/** Thỏ ngọc đeo yếm đỏ giã bánh: vồ nện xuống cối, bột nảy lên. */
export function PlacedMoonRabbit(props: ActorProps) {
  const box = RABBIT_BOX;
  return (
    <Place {...props} box={box} className={props.className}>
      <Piece box={box}>
        <ellipse cx="18" rx="58" ry="4.6" fill="#10204f" opacity="0.26" />
        <circle cx="-23" cy="-14" r="8.5" fill="url(#trungthu-rabbit)" />
        <path d="M-22-14Q-24-52 0-54T22-14Q21 0 0 0T-22-14z" fill="url(#trungthu-rabbit)" />
        <path
          d="M-22 1Q-26-9-13-9-3-9-3 1zM22 1Q26-9 13-9 3-9 3 1z"
          fill="#fff"
          stroke="#c3cdec"
          strokeWidth="1.2"
        />
        <path d="M-14-50Q0-42 14-50L17-24 0-9-17-24z" fill="url(#trungthu-red)" />
        <path d="M-11-48Q0-41 11-48" fill="none" stroke="#ffd45c" strokeWidth="2.6" />
        <path d={star(6.4, 2.7, 0, -29)} fill="#ffd45c" />
      </Piece>
      <PieceGroup box={box} pivot={[0, -52]} className="trungthu-nod">
        <Piece box={box} pivot={[-8, -92]} className="theme-rock trungthu-ear">
          <path d="M-14-86Q-27-116-17-133-5-132-3-90z" fill="url(#trungthu-rabbit)" />
          <path d="M-12-92Q-20-114-15-125-8-122-7-94z" fill="#ff9ccb" />
        </Piece>
        <Piece box={box} pivot={[8, -92]} className="theme-rock trungthu-ear-right">
          <path d="M14-86Q27-116 17-133 5-132 3-90z" fill="url(#trungthu-rabbit)" />
          <path d="M12-92Q20-114 15-125 8-122 7-94z" fill="#ff9ccb" />
        </Piece>
        <Piece box={box}>
          <RabbitFace />
        </Piece>
        <Piece box={box} pivot={[0, -74]} className="trungthu-blink">
          <ellipse cx="-9.5" cy="-74" rx="3.9" ry="5.2" fill={INK} />
          <ellipse cx="9.5" cy="-74" rx="3.9" ry="5.2" fill={INK} />
          <circle cx="-10.8" cy="-76" r="1.7" fill="#fff" />
          <circle cx="8.2" cy="-76" r="1.7" fill="#fff" />
        </Piece>
      </PieceGroup>
      <Piece box={box}>
        <path d="M40-27H78Q80-10 70-6L73 2H45L48-6Q38-10 40-27z" fill="url(#trungthu-wood)" />
        <path d="M43-14Q59-9 75-14" fill="none" stroke="#5f3420" strokeWidth="2" opacity="0.6" />
        <ellipse cx="59" cy="-27" rx="20.5" ry="5.6" fill="#8a5230" />
        <ellipse cx="59" cy="-26.5" rx="17" ry="4" fill="#5f3420" />
      </Piece>
      <Piece box={box} pivot={[59, -25]} className="trungthu-dough">
        <path d="M44-26Q46-37 59-38T74-26Q66-22 59-22T44-26z" fill="url(#trungthu-cream)" />
      </Piece>
      <Piece box={box} pivot={[4, -44]} className="trungthu-pound">
        <path d="M10-46 60-46" stroke="#c98a4a" strokeWidth="5" strokeLinecap="round" />
        <path d="M51-58H69V-33Q60-29 51-33z" fill="url(#trungthu-wood)" />
        <path d="M51-53H69M51-38H69" stroke="#ffd45c" strokeWidth="2.4" />
        <path
          d="M-13-43Q6-32 18-43M13-43Q20-37 31-43"
          fill="none"
          stroke="#eef1fc"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <circle cx="20" cy="-45" r="5.4" fill="#fff" stroke="#c3cdec" strokeWidth="1" />
        <circle cx="34" cy="-45" r="5.4" fill="#fff" stroke="#c3cdec" strokeWidth="1" />
      </Piece>
    </Place>
  );
}

const DOG_BOX: Box = [-50, -80, 100, 86];

const ring = (n: number, rx: number, ry: number, cx: number, cy: number, r: number): Blob[] =>
  Array.from({ length: n }, (_, i) => {
    const a = (i * 2 * Math.PI) / n;
    return [Math.round(cx + rx * Math.cos(a)), Math.round(cy + ry * Math.sin(a)), r] as const;
  });

const DOG_BODY: readonly Blob[] = [...ring(9, 17, 13, 0, -18, 8), [0, -18, 15]];
const DOG_HEAD: readonly Blob[] = [...ring(11, 18, 16, 0, -48, 7.5), [0, -48, 18]];

/** Chó bông làm bằng múi bưởi, tai lá bưởi, mắt hạt đen, đuôi ngoáy. */
export function PlacedPomeloDog(props: ActorProps) {
  const box = DOG_BOX;
  return (
    <Place {...props} box={box} className={props.className}>
      <Piece box={box} pivot={[19, -24]} className="theme-beat trungthu-tail">
        <path
          d={blobs([
            [27, -29, 6.5],
            [33, -35, 6.5],
            [35, -43, 6],
          ])}
          fill="url(#trungthu-pomelo)"
        />
      </Piece>
      <Piece box={box}>
        <ellipse rx="30" ry="4" fill="#10204f" opacity="0.26" />
        <path d={blobs(DOG_BODY)} fill="url(#trungthu-pomelo)" />
        <path
          d={blobs([
            [-13, -4, 7],
            [13, -4, 7],
          ])}
          fill="#fff8d6"
        />
        <path
          d="M-14-24q3 6 1 11M-4-18q2 5 0 10M7-22q2 6-1 11M15-25q1 5-2 9"
          fill="none"
          stroke="#dcb450"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </Piece>
      <PieceGroup box={box} pivot={[0, -34]} className="theme-rock trungthu-tilt">
        <Piece box={box} pivot={[-16, -62]} className="theme-rock trungthu-ear">
          <path d="M-13-62Q-28-78-40-68-46-54-36-42-22-46-15-56z" fill="url(#trungthu-leaf)" />
          <path d="M-16-59Q-28-66-36-48" fill="none" stroke="#2b7d48" strokeWidth="1.8" />
        </Piece>
        <Piece box={box} pivot={[16, -62]} className="theme-rock trungthu-ear-right">
          <path d="M13-62Q28-78 40-68 46-54 36-42 22-46 15-56z" fill="url(#trungthu-leaf)" />
          <path d="M16-59Q28-66 36-48" fill="none" stroke="#2b7d48" strokeWidth="1.8" />
        </Piece>
        <Piece box={box}>
          <path d={blobs(DOG_HEAD)} fill="url(#trungthu-pomelo)" />
          <path
            d="M-14-62q4 2 5 6M-3-67q3 3 2 7M9-65q0 4-4 6M-22-50q4 1 6 4M22-50q-4 1-6 4"
            fill="none"
            stroke="#dcb450"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <ellipse cy="-40" rx="11.5" ry="8.5" fill="#fffdf0" />
          <ellipse cy="-44.5" rx="4.6" ry="3.3" fill={INK} />
          <path d="M-4-37.5Q0-35.5 4-37.5 4.5-28 0-28T-4-37.5z" fill="#ff5a6e" />
          <path
            d="M0-41v2.5M0-38.5q-3 3-7 0M0-38.5q3 3 7 0"
            fill="none"
            stroke={INK}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="-15" cy="-41" r="3.8" fill="#ff9d8a" opacity="0.6" />
          <circle cx="15" cy="-41" r="3.8" fill="#ff9d8a" opacity="0.6" />
        </Piece>
        <Piece box={box} pivot={[0, -51]} className="trungthu-blink">
          <ellipse cx="-9" cy="-51" rx="3.7" ry="4.5" fill={INK} />
          <ellipse cx="9" cy="-51" rx="3.7" ry="4.5" fill={INK} />
          <circle cx="-10.2" cy="-52.9" r="1.5" fill="#fff" />
          <circle cx="7.8" cy="-52.9" r="1.5" fill="#fff" />
        </Piece>
      </PieceGroup>
      <Piece box={box}>
        <path d="M-17-29Q0-19 17-29L16-24Q0-14-16-24z" fill="#f4473f" />
        <circle cy="-18.5" r="4.6" fill="url(#trungthu-gold)" />
        <path d="M-2.5-18.5h5M0-18v3" stroke="#8a4f12" strokeWidth="1.4" strokeLinecap="round" />
      </Piece>
    </Place>
  );
}

const CLOUD_BACK: readonly Blob[] = [
  [-86, 32, 17],
  [-56, 22, 22],
  [-20, 20, 24],
  [20, 18, 25],
  [58, 24, 22],
  [90, 34, 16],
];
const CLOUD_FRONT: readonly Blob[] = [
  [-98, 46, 12],
  [-70, 42, 17],
  [-36, 40, 21],
  [4, 40, 22],
  [44, 42, 20],
  [76, 46, 15],
  [100, 50, 10],
];

/** Chị Hằng cưỡi mây, bế thỏ con, dải lụa bay; đầu mây hướng sang phải. */
export function MoonLady() {
  const box = HANG_BOX;
  return (
    <>
      <Piece box={box} pivot={[-10, -50]} className="theme-rock trungthu-silk">
        <path
          d="M-24-34Q-78-46-74-88-66-124-14-128 40-130 62-98 78-68 46-34L30-38Q62-68 48-92 30-116-12-114-54-112-60-84-62-58-22-46z"
          fill="#7fe3e8"
          opacity="0.85"
        />
        <path d="M-24-36Q-72-46-108-30-124-22-120-6-108-20-88-22-52-26-24-24z" fill="#ffd45c" />
        <path d="M-24-30Q-70-32-98-10-108 0-104 12-92-6-70-12-46-16-22-18z" fill="#7fe3e8" />
      </Piece>
      <Piece box={box}>
        <path d={blobs(CLOUD_BACK)} fill="#c3d2fb" />
        <path
          d="M-14-34Q-30-14-62-6-94 2-104 24-70 36-30 32H42Q58 20 44 0 34-22 16-34z"
          fill="url(#trungthu-pink)"
        />
        <path
          d="M-8-32Q-16-6-52 8-78 18-92 26-58 34-24 30-2 6 2-32z"
          fill="#ffd3e6"
          opacity="0.8"
        />
        <path
          d="M-103 24Q-68 36-30 32H42Q48 28 49 20 20 28-28 25-72 28-101 18z"
          fill="url(#trungthu-gold)"
        />
        <path d={star(5, 2.2, 24, 8)} fill="#ffe9a0" />
        <path d={star(4, 1.8, -34, 16)} fill="#fff" opacity="0.8" />
      </Piece>
      <Piece box={box} pivot={[0, -70]} className="theme-rock trungthu-hair">
        <path d="M-16-88Q-34-66-34-40-40-20-56-8-36-6-24-20-12-36 6-40L20-80z" fill={HAIR} />
      </Piece>
      <Piece box={box}>
        <path d="M-15-53Q0-58 15-53 19-42 16-28H-16Q-19-42-15-53z" fill="url(#trungthu-white)" />
        <path
          d="M-15-53-2-30H-16Q-19-42-15-53zM15-53 2-30H16Q19-42 15-53z"
          fill="url(#trungthu-pink)"
        />
        <path d="M-17-35Q0-30 17-35V-26Q0-21-17-26z" fill="url(#trungthu-gold)" />
        <path d="M-5-29Q-8-10-3 4H3Q8-10 5-29z" fill="url(#trungthu-gold)" />
        <path d="M-5-57h10v6q-5 4-10 0z" fill="#f9c09a" />
      </Piece>
      <Piece box={box}>
        <path
          d="M12-51Q38-46 50-22L38-6Q24-14 8-34z"
          fill="url(#trungthu-pink)"
          stroke="#c23a80"
          strokeWidth="1"
        />
        <path d="M36-6 50-22 55-18 41-1z" fill="url(#trungthu-gold)" />
        <g transform="translate(74 24) scale(0.46)">
          <path d="M-24 0Q-27-52 0-54T24 0Q12 6 0 6T-24 0z" fill="url(#trungthu-rabbit)" />
          <path
            d="M-14-86Q-27-116-17-133-5-132-3-90zM14-86Q27-116 17-133 5-132 3-90z"
            fill="url(#trungthu-rabbit)"
          />
          <path
            d="M-12-92Q-20-114-15-125-8-122-7-94zM12-92Q20-114 15-125 8-122 7-94z"
            fill="#ff9ccb"
          />
          <RabbitFace>
            <circle cx="-9.5" cy="-74" r="5" fill={INK} />
            <circle cx="9.5" cy="-74" r="5" fill={INK} />
            <circle cx="-11" cy="-76" r="2" fill="#fff" />
            <circle cx="8" cy="-76" r="2" fill="#fff" />
          </RabbitFace>
        </g>
        <circle cx="50" cy="-9" r="5" fill={SKIN} />
      </Piece>
      <Piece box={box} pivot={[-12, -48]} className="theme-rock trungthu-greet">
        <path
          d="M-12-51Q-34-58-46-80L-62-70Q-52-40-10-34z"
          fill="url(#trungthu-pink)"
          stroke="#c23a80"
          strokeWidth="1"
        />
        <path d="M-44-82-64-69-66-75-47-87z" fill="url(#trungthu-gold)" />
        <circle cx="-59" cy="-84" r="5.4" fill={SKIN} />
        <path
          d="M-60-87-64-95M-57-88-57-97M-54-86-50-94"
          stroke="#fbc9a5"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </Piece>
      <PieceGroup box={box} pivot={[0, -56]} className="theme-rock trungthu-head">
        <Piece box={box}>
          <path
            d="M-10-100Q-30-104-26-118-14-130-4-106zM10-100Q30-104 26-118 14-130 4-106z"
            fill={HAIR}
          />
          <path
            d="M-10-104Q-22-106-20-115-13-121-8-107zM10-104Q22-106 20-115 13-121 8-107z"
            fill="#5b3a58"
          />
          <circle cy="-79" r="26" fill={HAIR} />
          <path d="M-22-78Q-22-97 0-97T22-78Q21-54 0-53T-22-78z" fill={SKIN} />
          <path
            d="M-23-68Q-28-98 0-103 28-98 23-68 21-84 10-91 4-94 0-94T-10-91Q-21-84-23-68z"
            fill={HAIR}
          />
          <circle cx="-14" cy="-66.5" r="4.6" fill="#ff8f86" opacity="0.6" />
          <circle cx="14" cy="-66.5" r="4.6" fill="#ff8f86" opacity="0.6" />
          <path d="M-5.5-65Q0-62.5 5.5-65 4.5-57.5 0-57.5T-5.5-65z" fill="#d1284a" />
          <path d="M-4.4-64.6Q0-62.7 4.4-64.6L3.8-62.8Q0-61.5-3.8-62.8z" fill="#fff" />
          <path
            d="M-14-83q4-3 7.5-1M14-83q-4-3-7.5-1"
            fill="none"
            stroke={HAIR}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path d="M0-89.5q2.6 3 0 6-2.6-3 0-6z" fill="#f4473f" />
        </Piece>
        <Piece box={box} pivot={[0, -74]} className="trungthu-blink">
          <ellipse cx="-9" cy="-74" rx="3.7" ry="4.7" fill={INK} />
          <ellipse cx="9" cy="-74" rx="3.7" ry="4.7" fill={INK} />
          <path
            d="M-12-77.5-15-79.5M12-77.5 15-79.5"
            stroke={INK}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="-10.2" cy="-76" r="1.6" fill="#fff" />
          <circle cx="7.8" cy="-76" r="1.6" fill="#fff" />
        </Piece>
        <Piece box={box}>
          <path
            d="M-15-101-19-109-8-106-6-117 0-108 6-117 8-106 19-109 15-101Q0-108-15-101z"
            fill="url(#trungthu-gold)"
            stroke="#d98a1c"
            strokeWidth="0.8"
            strokeLinejoin="round"
          />
          <circle cy="-106" r="3" fill="#f4473f" />
          <path d="M-23-76v7M23-76v7" stroke="#ffd45c" strokeWidth="1.6" />
          <circle cx="-23" cy="-67" r="2.6" fill="#ffd45c" />
          <circle cx="23" cy="-67" r="2.6" fill="#ffd45c" />
        </Piece>
      </PieceGroup>
      <Piece box={box}>
        <path d={blobs(CLOUD_FRONT)} fill="url(#trungthu-cloud)" />
        <path
          d="M-46 40a10 10 0 1 1 10 10M-39 41a4 4 0 1 1 4 4M30 42a10 10 0 1 1 10 10M37 43a4 4 0 1 1 4 4M-78 46a7 7 0 1 1 7 7"
          fill="none"
          stroke="#9db4ee"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </Piece>
    </>
  );
}

/** Chú Cuội bám rễ cây đa bay lên trời. */
export function FlyingBanyan() {
  const box = CUOI_BOX;
  return (
    <>
      <Piece box={box} pivot={[0, 30]} className="theme-rock trungthu-dangle">
        <g transform="translate(6 102) scale(1.04)">
          <path d="M-9-26H9L8-10H-8z" fill="#5a3a4a" />
        </g>
        <path
          d="M-2 74-12 96M10 74 22 92"
          stroke="#5a3a4a"
          strokeWidth="9.5"
          strokeLinecap="round"
        />
        <path
          d="M-13 94-17 101M23 91 30 97"
          stroke="#f9c8a4"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <path d="M-24 101q4-6 11-2v6h-11zM29 101q0-7 8-8l3 6-9 6z" fill="#7d4b30" />
        <path d="M-7 47Q4 43 15 47 19 60 17 77H-9Q-11 60-7 47z" fill="url(#trungthu-brown)" />
        <path d="M-10 66Q4 71 18 66V72Q4 77-10 72z" fill="#f4473f" />
        <path d="M-1 46 4 56 9 46z" fill={SKIN} />
        <path d="M-6 50-15 20M14 50 22 18" stroke="#a9724a" strokeWidth="9" strokeLinecap="round" />
        <path
          d="M-14 26-17 14M21 24 24 12"
          stroke="#fbc9a5"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
      </Piece>
      <Piece box={box}>
        <path
          d="M-20-60Q-18-30-26-8-34 8-52 14-38 20-26 12-30 26-24 36-14 30-14 16-8 30 2 38 8 26 8 14 18 24 26 34 34 24 28 10 42 20 54 12 36 6 28-10 18-30 22-60z"
          fill="url(#trungthu-trunk)"
        />
        <path
          d="M-10-52Q-8-26-14 2M6-52Q4-20 8 4"
          fill="none"
          stroke="#53301f"
          strokeWidth="2.8"
          strokeLinecap="round"
          opacity="0.55"
        />
        <path
          d="M-46 13Q-50 24-44 34M46 13Q52 26 46 38M-2 34Q-6 44-1 52"
          fill="none"
          stroke="#8a5a3c"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </Piece>
      <Piece box={box} pivot={[0, -60]} className="theme-rock trungthu-crown">
        <g transform="translate(0 28)">
          <BanyanCrown />
        </g>
      </Piece>
      <Piece box={box} pivot={[0, 30]} className="theme-rock trungthu-dangle">
        <circle cx="-17" cy="13" r="5.4" fill={SKIN} />
        <circle cx="24" cy="11" r="5.4" fill={SKIN} />
        <g transform="translate(4 98)">
          <circle cy="-69.5" r="20.5" fill={HAIR} />
          <Face />
          <Eyes />
          <path
            d="M-18.5-64Q-20-84 0-85T18.5-64Q15-71 13-76 0-70-13-76-16-70-18.5-64z"
            fill={HAIR}
          />
          <path d="M-20-77Q0-88 20-77L19.5-83Q0-94-19.5-83z" fill="#f4473f" />
          <path d="M17-82 30-90Q28-83 26-81 33-79 34-72 24-73 17-78z" fill="#c9243a" />
        </g>
      </Piece>
    </>
  );
}
