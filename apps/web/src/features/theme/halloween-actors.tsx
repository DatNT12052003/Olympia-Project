import type { ReactNode } from 'react';
import { Bat, Bucket, Candy, Grave, Pumpkin, WitchHat } from './halloween-art';
import {
  BAT_BOX,
  BROOM_BOX,
  COACH_BOX,
  GHOST_BOX,
  KID_BOX,
  PUMPKIN_FACES,
} from './halloween-shapes';
import { type ActorProps, type Box, Piece, PieceGroup, Place } from './rig';

/** Nhân vật của theme Halloween, đứng trên gốc (0, 0); màu chuyển lấy từ `ArtDefs`. */

const SKIN = 'url(#halloween-skin)';
const INK = '#2b1838';
const SHADOW = '#1a0d28';

/** Đồ hóa trang: phù thủy, ma cà rồng, xác ướp, bộ xương, bí ngô. */
export type KidLook = 'witch' | 'vampire' | 'mummy' | 'skeleton' | 'pumpkin';

const LIMBS: Record<KidLook, { leg: string; shoe: string; sleeve: string; hand: string }> = {
  witch: { leg: '#7fcf4a', shoe: '#38215f', sleeve: '#8a55d8', hand: '#fbc9a5' },
  vampire: { leg: '#3d2a55', shoe: '#1f1430', sleeve: '#fdf6ff', hand: '#eadcf8' },
  mummy: { leg: '#f3e9d6', shoe: '#e2d5bd', sleeve: '#f3e9d6', hand: '#fff7e8' },
  skeleton: { leg: '#35264c', shoe: '#22172f', sleeve: '#35264c', hand: '#fffdf2' },
  pumpkin: { leg: '#5fae45', shoe: '#7a4426', sleeve: '#5fae45', hand: '#fbc9a5' },
};

function Leg({ x, look }: { x: number; look: KidLook }) {
  const { leg, shoe } = LIMBS[look];
  return (
    <>
      <path d={`M${x - 4.5}-26h9V-4h-9z`} fill={leg} />
      {look === 'witch' && (
        <path d={`M${x - 4.5}-19h9M${x - 4.5}-12h9`} stroke="#6536b4" strokeWidth="3.4" />
      )}
      {look === 'mummy' && (
        <path
          d={`M${x - 4.5}-20l9 3M${x - 4.5}-13l9 3M${x - 4.5}-6l9 2`}
          stroke="#c7b697"
          strokeWidth="1.5"
        />
      )}
      {look === 'skeleton' && (
        <path d={`M${x}-20V-8`} stroke="#fffdf2" strokeWidth="3.6" strokeLinecap="round" />
      )}
      <path d={`M${x - 5.5}-6h9.500q5 1 5 6h-14.500z`} fill={shoe} />
      {look === 'witch' && <path d={`M${x + 6}-3q5 0 4-6-5 0-6 3z`} fill={shoe} />}
    </>
  );
}

type Point = readonly [number, number];

function Arm({ look, from: [x, y], to: [tx, ty] }: { look: KidLook; from: Point; to: Point }) {
  const { sleeve, hand } = LIMBS[look];
  const bone = look === 'skeleton';
  return (
    <>
      <path
        d={`M${x} ${y}L${tx} ${ty}`}
        stroke={sleeve}
        strokeWidth={look === 'witch' ? 9.5 : 8.5}
        strokeLinecap="round"
      />
      {bone && (
        <path
          d={`M${x + (tx - x) * 0.2} ${y + (ty - y) * 0.2}L${x + (tx - x) * 0.7} ${y + (ty - y) * 0.7}`}
          stroke="#fffdf2"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
      )}
      {look === 'mummy' && (
        <path
          d={`M${x + (tx - x) * 0.3 - 3} ${y + (ty - y) * 0.3 - 3}l6 6M${x + (tx - x) * 0.6 - 3} ${y + (ty - y) * 0.6 - 3}l6 6`}
          stroke="#c7b697"
          strokeWidth="1.4"
        />
      )}
      <circle cx={tx} cy={ty} r="5" fill={hand} />
    </>
  );
}

function Torso({ look }: { look: KidLook }) {
  switch (look) {
    case 'witch':
      return (
        <>
          <path
            d="M-10-50Q0-53 10-50L20-14 13-18 8-12 2-17-4-12-9-18-20-14z"
            fill="url(#halloween-purple)"
          />
          <path d="M-13-36Q0-32 13-36L14.5-30Q0-26-14.5-30z" fill="#ff9a3d" />
          <path d="M-3.5-36h7v7.500h-7z" fill="none" stroke="#ffe07a" strokeWidth="2.2" />
          <path d="M-9-51-1-44-10-42zM9-51 1-44 10-42z" fill="#ff9a3d" />
        </>
      );
    case 'vampire':
      return (
        <>
          <path d="M-11-50Q0-53 11-50L13-22H-13z" fill="url(#halloween-pale)" />
          <path d="M-11-50-13-22H-1L-3-46zM11-50 13-22H1L3-46z" fill="url(#halloween-red)" />
          <path d="M0-46-9-51V-41zM0-46 9-51V-41z" fill="#3d2a55" />
          <circle cx="-4" cy="-34" r="1.5" fill="#ffe07a" />
          <circle cx="-4" cy="-28" r="1.5" fill="#ffe07a" />
        </>
      );
    case 'mummy':
      return (
        <>
          <path d="M-11-50Q0-53 11-50 14-38 13-22H-13Q-14-38-11-50z" fill="url(#halloween-wrap)" />
          <path
            d="M-12-44Q2-38 12.5-46M-13-36Q0-32 13-39M-13.5-29Q2-24 13.5-32"
            fill="none"
            stroke="#c7b697"
            strokeWidth="1.7"
          />
        </>
      );
    case 'skeleton':
      return (
        <>
          <path d="M-11-50Q0-53 11-50 14-38 12-22H-12Q-14-38-11-50z" fill="url(#halloween-black)" />
          <path
            d="M0-48V-28M-8-45Q0-42 8-45M-8.5-39Q0-36 8.5-39M-7-33Q0-30 7-33"
            fill="none"
            stroke="#fffdf2"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path d="M-8-27Q0-29 8-27 6-21 0-22-6-21-8-27z" fill="#fffdf2" />
        </>
      );
    case 'pumpkin':
      return (
        <>
          <Pumpkin y={-14} s={0.78} face="grin" />
          <path d="M-15-47-8-44-5-39 0-44 5-39 8-44 15-47 8-53H-8z" fill="url(#halloween-green)" />
        </>
      );
  }
}

/** Phần sau lưng: áo choàng ma cà rồng, đuôi băng xác ướp. */
function Behind({ look }: { look: KidLook }) {
  const box = KID_BOX;
  if (look === 'vampire') {
    return (
      <Piece box={box} pivot={[0, -48]} className="theme-rock halloween-cape">
        <path
          d="M-11-50H11L24-12 16-16 10-9 3-15-4-9-10-15-17-9-25-13z"
          fill="url(#halloween-black)"
        />
        <path d="M-9-48H9L19-16 10-12 3-17-4-12-10-17-19-14z" fill="#c4223c" />
      </Piece>
    );
  }
  if (look === 'mummy') {
    return (
      <Piece box={box} pivot={[-10, -34]} className="theme-rock halloween-cape">
        <path
          d="M-8-36Q-22-30-26-38-32-44-40-36-34-30-28-30-20-22-8-29z"
          fill="#efe3cb"
          stroke="#c7b697"
          strokeWidth="1.2"
        />
      </Piece>
    );
  }
  return null;
}

const SMILE = 'M-6.5-57.500Q0-55 6.5-57.5 6-48.5 0-48.500T-6.5-57.500z';

function KidEyes({ look }: { look: KidLook }) {
  return (
    <>
      <ellipse cx="-8" cy="-65.5" rx="3.5" ry="4.5" fill={INK} />
      <ellipse cx="8" cy="-65.5" rx="3.5" ry="4.5" fill={INK} />
      <circle cx="-9.2" cy="-67.4" r="1.5" fill="#fff" />
      <circle cx="6.8" cy="-67.4" r="1.5" fill="#fff" />
      {look === 'witch' && (
        <path
          d="M-11.5-68.5-14-71M11.5-68.5 14-71"
          stroke={INK}
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      )}
    </>
  );
}

/** Mặt trần, dùng chung cho các bé không đeo mặt nạ. */
function BareFace({ skin = SKIN, brow }: { skin?: string; brow: string }) {
  return (
    <>
      <circle cx="-19" cy="-64" r="4.2" fill={skin} />
      <circle cx="19" cy="-64" r="4.2" fill={skin} />
      <path d="M-19-68Q-19-86 0-86T19-68Q19-46 0-46T-19-68z" fill={skin} />
      <circle cx="-12.5" cy="-57.5" r="4" fill="#ff8f86" opacity="0.55" />
      <circle cx="12.5" cy="-57.5" r="4" fill="#ff8f86" opacity="0.55" />
      <path d={SMILE} fill="#a8243a" />
      <path d="M-5.4-57.200Q0-55 5.4-57.200L4.7-55Q0-53.5-4.7-55z" fill="#fff" />
      <path
        d="M-11.5-74q3.5-2.4 6.5-.6M11.5-74q-3.5-2.4-6.5-.6"
        fill="none"
        stroke={brow}
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </>
  );
}

function KidFace({ look }: { look: KidLook }) {
  switch (look) {
    case 'witch':
      return (
        <>
          <path
            d="M-20-72Q-30-60-27-42-34-38-32-30-22-28-20-38-16-50-16-70zM20-72Q30-60 27-42 34-38 32-30 22-28 20-38 16-50 16-70z"
            fill="#f0812c"
          />
          <path d="M-28-45-19-43-20-38-29-40zM28-45 19-43 20-38 29-40z" fill="#7fcf4a" />
          <circle cy="-70" r="21.5" fill="#f0812c" />
          <BareFace brow="#b3520f" />
        </>
      );
    case 'vampire':
      return (
        <>
          <path d="M-21-66-31-76-19-58zM21-66 31-76 19-58z" fill="#eadcf8" />
          <circle cy="-70" r="21.5" fill="#2c1d42" />
          <BareFace skin="url(#halloween-pale)" brow={INK} />
          <path d="M-4.5-56.2 -3-51.5-1.3-55.300zM4.5-56.2 3-51.5 1.3-55.300z" fill="#fff" />
        </>
      );
    case 'mummy':
      return (
        <>
          <path
            d="M-20.5-67Q-21-88 0-88T20.5-67Q20.5-45 0-45T-20.5-67z"
            fill="url(#halloween-wrap)"
          />
          <path d="M-18-72Q0-77 18-72L18.5-59Q0-56-18.5-59z" fill="#5a4775" />
          <path d="M-16.5-71Q0-75.5 16.5-71L17-60.500Q0-57.5-17-60.500z" fill={SKIN} />
          <path
            d="M-15-82Q2-75 17-81M-8-87Q8-79 19-76M-20-55Q-4-49 17-56M-15-49Q2-46 14-51"
            fill="none"
            stroke="#c7b697"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M-6-53.500q6 4.5 12-.5"
            fill="none"
            stroke="#8a3a4a"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </>
      );
    case 'skeleton':
      return (
        <>
          <path d="M-22-66Q-23-91 0-91T22-66Q21-44 0-44T-22-66z" fill="url(#halloween-black)" />
          <path
            d="M-18.5-67Q-19-85 0-85T18.5-67Q18.5-57 12-55 13-47 0-47T-12-55Q-18.5-57-18.5-67z"
            fill="url(#halloween-bone)"
          />
          <path
            d="M-15-65.500a7 8 0 1 0 14 0a7 8 0 1 0-14 0zM1-65.500a7 8 0 1 0 14 0a7 8 0 1 0-14 0z"
            fill="#cfc4de"
          />
          <path d="M-2.2-57 0-60.5 2.2-57z" fill="#5a4775" />
          <path
            d="M-8-54Q0-50.5 8-54M-4.5-54.800v4M0-54.200v4.200M4.5-54.800v4"
            fill="none"
            stroke="#5a4775"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </>
      );
    case 'pumpkin':
      return (
        <>
          <circle cy="-70" r="21" fill="#5b3420" />
          <BareFace brow="#5b3420" />
        </>
      );
  }
}

/** Phần trước mặt: tóc mái, mũ. */
function KidHat({ look }: { look: KidLook }) {
  switch (look) {
    case 'witch':
      return (
        <>
          <path d="M-19-66Q-21-86 0-87T19-66Q17-73 13-78 4-72-13-78-17-73-19-66z" fill="#f0812c" />
          <WitchHat y={-82} s={0.78} />
        </>
      );
    case 'vampire':
      return (
        <path
          d="M-20-64Q-23-90 0-91T20-64Q19-72 16-77 9-79 0-70-9-79-16-77-19-72-20-64z"
          fill="#2c1d42"
        />
      );
    case 'pumpkin':
      return (
        <>
          <path
            d="M-19-65Q-21-84 0-86T19-65Q17-72 14-76 5-71 1-77-6-71-14-76-17-72-19-65z"
            fill="#5b3420"
          />
          <path
            d="M-22-78Q-22-97 0-97T22-78Q17-83 12-79 6-84 0-79-6-84-12-79-17-83-22-78z"
            fill="url(#halloween-pumpkin)"
          />
          <path
            d="M-9-95Q-13-88-12-82M9-95Q13-88 12-82M0-96V-82"
            fill="none"
            stroke="#c04a12"
            strokeWidth="1.5"
            opacity="0.6"
          />
          <path d="M-5-95Q-3-104-9-109L-2-113Q6-105 5-95z" fill="url(#halloween-green)" />
          <path d="M4-99Q14-110 22-101 14-92 4-99z" fill="#6fbf46" />
        </>
      );
    default:
      return null;
  }
}

function KidHead({ look }: { look: KidLook }) {
  const box = KID_BOX;
  return (
    <PieceGroup box={box} pivot={[0, -48]} className="theme-rock halloween-head">
      <Piece box={box}>
        <KidFace look={look} />
      </Piece>
      <Piece box={box} pivot={[0, -65.5]} className="halloween-blink">
        <KidEyes look={look} />
      </Piece>
      <Piece box={box}>
        <KidHat look={look} />
      </Piece>
    </PieceGroup>
  );
}

interface KidProps {
  look: KidLook;
  /** Hai chân guồng, tay vung. */
  running?: boolean;
}

/** Một bé hóa trang xách xô kẹo. */
export function Kid({ look, running = false }: KidProps) {
  const box = KID_BOX;
  return (
    <>
      <Behind look={look} />
      {running ? (
        [-6, 6].map((x) => (
          <Piece
            key={x}
            box={box}
            pivot={[x, -25]}
            className={`theme-beat ${x < 0 ? 'halloween-step' : 'halloween-step-back'}`}
          >
            <Leg x={x} look={look} />
          </Piece>
        ))
      ) : (
        <Piece box={box}>
          <ellipse rx="20" ry="3.8" fill={SHADOW} opacity="0.3" />
          <Leg x={-6.5} look={look} />
          <Leg x={6.5} look={look} />
        </Piece>
      )}
      <Piece box={box} pivot={[22, -36]} className="theme-rock halloween-bucket">
        <Bucket x={24} y={-37} s={0.72} />
      </Piece>
      <Piece box={box}>
        <Torso look={look} />
        <Arm look={look} from={[11, -45]} to={[24, -36]} />
      </Piece>
      <Piece box={box} pivot={[-11, -45]} className="theme-rock halloween-wave">
        <Arm look={look} from={[-11, -45]} to={running ? [-27, -50] : [-33, -61]} />
      </Piece>
      <KidHead look={look} />
    </>
  );
}

export function PlacedKid({ look, ...props }: ActorProps & KidProps) {
  return (
    <Place
      {...props}
      box={KID_BOX}
      className={`theme-rock halloween-body ${props.className ?? ''}`}
    >
      <Kid look={look} />
    </Place>
  );
}

const GHOST_BODY =
  'M-31-46Q-33-98 0-98T31-46Q32-24 36-6 30 2 23-5 16-12 10-3 3 5-4-3-11-11-17-3-25 4-36-4-31-24-31-46z';

function GhostShape({ children }: { children?: ReactNode }) {
  return (
    <>
      <path d={GHOST_BODY} fill="url(#halloween-ghost)" />
      <path
        d="M-24-50Q-26-84-6-91"
        fill="none"
        stroke="#fff"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.9"
      />
      <circle cx="-18" cy="-55" r="5" fill="#ff9fc8" opacity="0.7" />
      <circle cx="18" cy="-55" r="5" fill="#ff9fc8" opacity="0.7" />
      {children}
    </>
  );
}

/** Mặt nhe lưỡi trêu người khác. */
function CheekyFace() {
  return (
    <>
      <ellipse cx="-10" cy="-67" rx="5" ry="7" fill={INK} />
      <ellipse cx="10" cy="-67" rx="5" ry="7" fill={INK} />
      <circle cx="-11.5" cy="-70" r="2.2" fill="#fff" />
      <circle cx="8.5" cy="-70" r="2.2" fill="#fff" />
      <path d="M-11-54Q0-50 11-54 11-38 0-38T-11-54z" fill="#6b2a5a" />
      <path d="M-5-44Q0-49 6-44 7-31 1-31T-5-44z" fill="#ff7f9f" />
    </>
  );
}

/** Mặt hoảng hồn. */
function ScaredFace() {
  return (
    <>
      <circle cx="-11" cy="-68" r="8.5" fill="#fff" stroke={INK} strokeWidth="2" />
      <circle cx="11" cy="-68" r="8.5" fill="#fff" stroke={INK} strokeWidth="2" />
      <circle cx="-9" cy="-67" r="3" fill={INK} />
      <circle cx="13" cy="-67" r="3" fill={INK} />
      <path
        d="M-10-49Q-7-54-3.5-49T3-49 10-49Q8-37 0-37T-10-49z"
        fill="#6b2a5a"
        strokeLinejoin="round"
      />
      <path d="M-24-84q-8 8 0 12 7-4 0-12zM27-80q-6 7 0 10 6-3 0-10z" fill="#7fd3ff" />
    </>
  );
}

/** Con ma đuổi các bé, tới lượt về thì bị đuổi ngược lại: hai mặt đổi nhau theo chiều chạy. */
export function ChaseGhost() {
  const box = GHOST_BOX;
  return (
    <>
      <Piece box={box} pivot={[-26, -50]} className="theme-beat halloween-boo">
        <path d="M-26-56Q-44-64-43-78-32-80-22-62z" fill="#dfe1ff" />
      </Piece>
      <Piece box={box} pivot={[26, -50]} className="theme-beat halloween-boo-right">
        <path d="M26-56Q44-64 43-78 32-80 22-62z" fill="#dfe1ff" />
      </Piece>
      <Piece box={box}>
        <GhostShape />
      </Piece>
      <Piece box={box} className="halloween-cheeky">
        <CheekyFace />
      </Piece>
      <Piece box={box} className="halloween-scared">
        <ScaredFace />
      </Piece>
    </>
  );
}

const HAUNT_BOX: Box = [-36, -112, 72, 118];

/** Ma con nấp sau bia mộ, chốc chốc thò lên hù. */
export function PlacedHaunt({ cross = false, ...props }: ActorProps & { cross?: boolean }) {
  const box = HAUNT_BOX;
  return (
    <Place {...props} box={box} className={props.className}>
      <Piece box={box} className="halloween-peek" delay={props.delay}>
        <g transform="translate(0 -24) scale(0.62)">
          <path
            d="M-26-48Q-44-58-40-72-29-72-21-56zM26-48Q44-58 40-72 29-72 21-56z"
            fill="#dfe1ff"
          />
          <GhostShape>
            <ellipse cx="-10" cy="-68" rx="4.6" ry="6.4" fill={INK} />
            <ellipse cx="10" cy="-68" rx="4.6" ry="6.4" fill={INK} />
            <circle cx="-11.3" cy="-70.5" r="2" fill="#fff" />
            <circle cx="8.7" cy="-70.5" r="2" fill="#fff" />
            <ellipse cy="-52" rx="5.5" ry="6.5" fill="#6b2a5a" />
          </GhostShape>
        </g>
      </Piece>
      <Piece box={box}>
        <Grave cross={cross} />
      </Piece>
    </Place>
  );
}

const CAT_BOX: Box = [-44, -80, 88, 86];

/** Mèo đen đeo nơ cam, mắt sáng, đuôi ve vẩy. */
export function PlacedCat(props: ActorProps) {
  return (
    <Place {...props} box={CAT_BOX} className={props.className}>
      <Cat />
    </Place>
  );
}

function Cat() {
  const box = CAT_BOX;
  const fur = 'url(#halloween-black)';
  return (
    <>
      <Piece box={box} pivot={[12, -5]} className="theme-rock halloween-tail">
        <path
          d="M8-6Q28 0 31-15 33-28 24-34 20-37 19-32"
          fill="none"
          stroke="#3f2d58"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </Piece>
      <Piece box={box}>
        <path d="M-16 0Q-20-31 0-35 20-31 16 0z" fill={fur} />
        <path d="M-13-1a6 4.5 0 0 1 12 0V1.500h-12zM1-1a6 4.5 0 0 1 12 0V1.500H1z" fill="#6d5890" />
      </Piece>
      <PieceGroup box={box} pivot={[0, -29]} className="theme-rock halloween-head">
        <Piece box={box}>
          <path d="M-22-48-21-73-4-62zM22-48 21-73 4-62z" fill={fur} />
          <path d="M-18-56-17.5-66-9.5-60zM18-56 17.5-66 9.5-60z" fill="#ff9fc0" />
          <path d="M-24-44Q-24-66 0-66T24-44Q23-26 0-26T-24-44z" fill={fur} />
          <path d="M-9-36Q-7-41 0-41T9-36Q6-29 0-29T-9-36z" fill="#6d5890" />
          <path d="M-3-40.500h6L0-37z" fill="#ff8fa8" />
          <path
            d="M0-37q-1 4-5 3.500M0-37q1 4 5 3.5"
            fill="none"
            stroke="#f1e8ff"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M-20-39-31-41M-20-36-30-33M20-39 31-41M20-36 30-33"
            stroke="#b9a6d6"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </Piece>
        <Piece box={box} pivot={[0, -48]} className="halloween-blink">
          <ellipse cx="-10.5" cy="-48" rx="6" ry="6.6" fill="#d8f25c" />
          <ellipse cx="10.5" cy="-48" rx="6" ry="6.6" fill="#d8f25c" />
          <ellipse cx="-10" cy="-48" rx="2.7" ry="5.2" fill={INK} />
          <ellipse cx="11" cy="-48" rx="2.7" ry="5.2" fill={INK} />
          <circle cx="-12" cy="-50.5" r="1.7" fill="#fff" />
          <circle cx="9" cy="-50.5" r="1.7" fill="#fff" />
        </Piece>
      </PieceGroup>
      <Piece box={box}>
        <path d="M0-24-13-31V-17zM0-24 13-31V-17z" fill="#ff8f3a" />
        <circle cy="-24" r="4" fill="url(#halloween-gold)" />
      </Piece>
    </>
  );
}

const BREW_BOX: Box = [-62, -156, 162, 164];

const BUBBLES = [
  [30, -52, 6, 0],
  [48, -54, 8, -1.3],
  [62, -52, 5, -2.5],
  [40, -56, 4, -3.4],
] as const;

/** Phù thủy già vui tính khuấy vạc thuốc xanh sủi bọt. */
export function PlacedBrewWitch(props: ActorProps) {
  const box = BREW_BOX;
  return (
    <Place {...props} box={box} className={props.className}>
      <Piece box={box} pivot={[48, -44]} className="halloween-flicker">
        <circle cx="48" cy="-50" r="60" fill="url(#halloween-brew)" />
      </Piece>
      <Piece box={box}>
        <ellipse cx="20" rx="72" ry="5" fill={SHADOW} opacity="0.32" />
        <path d="M-15-4h11q4 0 4 5h-17zM4-4h11q4 0 4 5H2z" fill="#22172f" />
        <path
          d="M-14-74Q0-79 14-74L27-6 18-10 11-3 2-9-7-3-15-10-27-4z"
          fill="url(#halloween-purple)"
        />
        <path d="M-17-44Q0-38 17-44L18.5-36Q0-30-18.5-36z" fill="#38215f" />
        <path d="M-4.5-43.500h9v9.500h-9z" fill="none" stroke="#ffe07a" strokeWidth="2.6" />
        <path d="M14-70-2-61-14-72-6-78H8z" fill="#ff9a3d" />
        <path
          d="M-12-70Q-28-58-22-40"
          fill="none"
          stroke="#8a55d8"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <circle cx="-20" cy="-37" r="6.5" fill="url(#halloween-monster)" />
      </Piece>
      <PieceGroup box={box} pivot={[0, -74]} className="theme-rock halloween-head">
        <Piece box={box}>
          <path
            d="M-22-102Q-38-86-32-60-22-62-18-72L-14-98zM22-102Q38-86 32-60 22-62 18-72L14-98z"
            fill="#c9c3dd"
          />
          <circle cx="-23" cy="-92" r="5" fill="url(#halloween-monster)" />
          <circle cx="23" cy="-92" r="5" fill="url(#halloween-monster)" />
          <path
            d="M-23-97Q-23-119 0-119T23-97Q23-80 9-73 0-67-9-73-23-80-23-97z"
            fill="url(#halloween-monster)"
          />
          <circle cx="-14" cy="-84" r="4.6" fill="#ff8f86" opacity="0.55" />
          <circle cx="15" cy="-84" r="4.6" fill="#ff8f86" opacity="0.55" />
          <path d="M-9-81Q2-77 12-82 9-72 2-72T-9-81z" fill="#7a1c3a" />
          <path d="M-3-79.300h5v3.600h-5z" fill="#fff" />
          <path d="M-3-97Q8-94 14-86 7-83-1-86-5-89-3-97z" fill="#9ed064" />
          <circle cx="9" cy="-89.5" r="1.8" fill="#5f8f38" />
          <path
            d="M-16-104q5-4 9-1M16-104q-5-4-9-1"
            fill="none"
            stroke="#8f86ad"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </Piece>
        <Piece box={box} pivot={[0, -96]} className="halloween-blink">
          <ellipse cx="-10" cy="-96" rx="3.9" ry="5" fill={INK} />
          <ellipse cx="11" cy="-96" rx="3.9" ry="5" fill={INK} />
          <circle cx="-11.4" cy="-98" r="1.7" fill="#fff" />
          <circle cx="9.6" cy="-98" r="1.7" fill="#fff" />
        </Piece>
        <Piece box={box}>
          <path d="M-22-100Q-18-116 0-118T22-100Q12-108 0-108T-22-100z" fill="#c9c3dd" />
          <WitchHat y={-109} s={0.92} />
        </Piece>
      </PieceGroup>
      <Piece box={box} pivot={[48, -48]} className="theme-rock halloween-stir">
        <path
          d="M40-104 52-46"
          stroke="url(#halloween-wood)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M12-68Q26-62 42-88"
          fill="none"
          stroke="#a978ee"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <circle cx="43" cy="-90" r="6.5" fill="url(#halloween-monster)" />
      </Piece>
      <Piece box={box} pivot={[48, 2]} className="halloween-fire">
        <path
          d="M12 3Q2-12 15-28 16-17 23-18 24-10 34-8 40-14 48-8 56-14 62-8 72-10 74-19 81-17 82-28 95-12 84 3z"
          fill="url(#halloween-flame)"
        />
      </Piece>
      <Piece box={box}>
        <path d="M22 4 74-2M24-2 72 5" stroke="#74412a" strokeWidth="6" strokeLinecap="round" />
        <path d="M22-10 16 3M74-10 80 3" stroke="#2b2340" strokeWidth="6" strokeLinecap="round" />
        <path d="M14-42Q6-10 36-7H60Q90-10 82-42z" fill="url(#halloween-cauldron)" />
        <path
          d="M22-34Q18-18 32-13"
          fill="none"
          stroke="#a79cc4"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.7"
        />
        <ellipse cx="48" cy="-44" rx="38" ry="9" fill="#4a405f" />
        <ellipse cx="48" cy="-44.5" rx="32" ry="6.4" fill="url(#halloween-slime)" />
        <path d="M20-43q3 13 7 13t5-10zM58-39q2 9 6 9t5-10z" fill="#8bdc4a" />
        <circle cx="37" cy="-46" r="3" fill="#e6ff9c" />
        <circle cx="62" cy="-44" r="2.4" fill="#e6ff9c" />
      </Piece>
      {BUBBLES.map(([x, y, r, delay]) => (
        <Piece key={x} box={box} pivot={[x, y]} className="halloween-bubble" delay={delay}>
          <circle cx={x} cy={y} r={r} fill="#a5ea56" />
          <circle cx={x - r * 0.3} cy={y - r * 0.35} r={r * 0.3} fill="#f3ffd0" />
        </Piece>
      ))}
    </Place>
  );
}

const MONSTER_BOX: Box = [-58, -146, 116, 152];

/** Quái vật khâu vá đầu vuông, to xác nhưng hiền, nhún nhảy theo nhạc. */
export function PlacedMonster(props: ActorProps) {
  const box = MONSTER_BOX;
  const hand = 'url(#halloween-monster)';
  return (
    <Place {...props} box={box} className={props.className}>
      <Piece box={box}>
        <ellipse rx="34" ry="4.8" fill={SHADOW} opacity="0.32" />
        <path d="M-21-34H-3V-6H-21zM3-34H21V-6H3z" fill="#4a3f8a" />
        <path
          d="M-27-10H-3q2 0 2 3V1H-29V-6q0-4 2-4zM3-10H27q4 0 4 4V1H1V-7q0-3 2-3z"
          fill="#2c1d42"
        />
      </Piece>
      <PieceGroup box={box} pivot={[0, -24]} className="theme-rock halloween-groove">
        <Piece box={box} pivot={[-24, -72]} className="theme-rock halloween-arm">
          <path d="M-24-72-38-46" stroke="#3f8f8a" strokeWidth="15" strokeLinecap="round" />
          <path d="M-36-48-41-38" stroke="#a6d873" strokeWidth="11" strokeLinecap="round" />
          <circle cx="-42" cy="-35" r="8" fill={hand} />
        </Piece>
        <Piece box={box} pivot={[24, -72]} className="theme-rock halloween-arm-right">
          <path d="M24-72 38-94" stroke="#3f8f8a" strokeWidth="15" strokeLinecap="round" />
          <path d="M37-92 43-103" stroke="#a6d873" strokeWidth="11" strokeLinecap="round" />
          <circle cx="44" cy="-107" r="8" fill={hand} />
          <path
            d="M40-112 37-119M45-114V-122M50-111 55-117"
            stroke="#b4df80"
            strokeWidth="4.6"
            strokeLinecap="round"
          />
        </Piece>
        <Piece box={box}>
          <path d="M-26-78Q0-86 26-78 31-54 25-27H-25Q-31-54-26-78z" fill="url(#halloween-teal)" />
          <path d="M-15-80 0-60 15-80 0-83z" fill="#ffd77a" />
          <path d="M-7-82H7L0-66z" fill={hand} />
          <path d="M-25-36H25V-27H-25z" fill="#2c1d42" />
          <path d="M-6-37.500H6V-25.500H-6z" fill="none" stroke="#ffd45c" strokeWidth="3" />
          <path d="M9-56H22V-43H9z" fill="#ff9a3d" />
          <path
            d="M7-53h4M7-46h4M20-53h4M20-46h4M13-58v4M13-45v4M19-58v4M19-45v4"
            stroke="#fff1d6"
            strokeWidth="1.5"
          />
        </Piece>
        <PieceGroup box={box} pivot={[0, -80]} className="theme-rock halloween-bop">
          <Piece box={box}>
            <path d="M-34-101H34V-93H-34z" fill="#9a92b4" />
            <path d="M-38-104H-32V-90H-38zM32-104H38V-90H32z" fill="#cdc6e0" />
            <path d="M-27-128Q0-134 27-128L28-88Q24-76 0-76T-28-88z" fill={hand} />
            <circle cx="-17" cy="-91" r="5" fill="#ff8f86" opacity="0.6" />
            <circle cx="17" cy="-91" r="5" fill="#ff8f86" opacity="0.6" />
            <path d="M-14-92Q0-86 14-92 12-79 0-79T-14-92z" fill="#7a1c3a" />
            <path d="M-8-89.800h6v4.400h-6zM3-89.500h6v3.700H3z" fill="#fff" />
            <path
              d="M-29-116Q-31-142 0-142T29-116L22-123 17-115 11-123 5-115-1-123-7-115-13-123-19-115-23-123z"
              fill="#35264c"
            />
            <path
              d="M14-113 25-107M15-107l4-5M19-105l4-5"
              stroke="#5f8f38"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M-19-110q5-4 10-1M5-111q5-3 9 1"
              fill="none"
              stroke="#35264c"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </Piece>
          <Piece box={box} pivot={[0, -101]} className="halloween-blink">
            <circle cx="-12" cy="-101" r="6.6" fill="#fff" />
            <circle cx="12" cy="-101" r="6.6" fill="#fff" />
            <circle cx="-11" cy="-100" r="3.5" fill={INK} />
            <circle cx="13" cy="-100" r="3.5" fill={INK} />
            <circle cx="-12.4" cy="-102" r="1.3" fill="#fff" />
            <circle cx="11.6" cy="-102" r="1.3" fill="#fff" />
          </Piece>
        </PieceGroup>
      </PieceGroup>
    </Place>
  );
}

const BONES_BOX: Box = [-50, -142, 100, 148];
const BONE = 'url(#halloween-bone)';

/** Bộ xương đội mũ chóp nhảy múa, tay cầm gậy. */
export function PlacedBones(props: ActorProps) {
  const box = BONES_BOX;
  const limb = { stroke: '#f5efdf', strokeWidth: 6.4, strokeLinecap: 'round' } as const;
  return (
    <Place {...props} box={box} className={props.className}>
      <Piece box={box}>
        <ellipse rx="26" ry="4.2" fill={SHADOW} opacity="0.32" />
      </Piece>
      <Piece box={box} pivot={[-7, -40]} className="theme-rock halloween-kick">
        <path d="M-7-40-11-20-9-4" fill="none" {...limb} strokeLinejoin="round" />
        <path d="M-15-7H-5q4 0 4 7h-17q0-6 3-7z" fill="#c4223c" />
      </Piece>
      <Piece box={box} pivot={[7, -40]} className="theme-rock halloween-kick-right">
        <path d="M7-40 12-21 9-4" fill="none" {...limb} strokeLinejoin="round" />
        <path d="M4-7H14q4 0 4 7H1q0-6 3-7z" fill="#c4223c" />
      </Piece>
      <PieceGroup box={box} pivot={[0, -38]} className="theme-rock halloween-groove">
        <Piece box={box} pivot={[-14, -74]} className="theme-rock halloween-arm">
          <path d="M-14-74-30-64-36-46" fill="none" {...limb} strokeLinejoin="round" />
          <circle cx="-37" cy="-43" r="5.4" fill={BONE} />
          <path d="M-37-92V-10" stroke="#7d4bcc" strokeWidth="4" strokeLinecap="round" />
          <circle cx="-37" cy="-93" r="6" fill="url(#halloween-gold)" />
          <path d="M-42-45h9M-42-41h9" stroke="#f5efdf" strokeWidth="3.4" strokeLinecap="round" />
        </Piece>
        <Piece box={box} pivot={[14, -74]} className="theme-rock halloween-arm-right">
          <path d="M14-74 30-82 38-98" fill="none" {...limb} strokeLinejoin="round" />
          <path
            d="M39-101 34-109M40-102V-112M42-101 47-109"
            stroke="#f5efdf"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <circle cx="39.5" cy="-100" r="5.4" fill={BONE} />
        </Piece>
        <Piece box={box}>
          <path d="M0-78V-42" stroke="#e2dac6" strokeWidth="6.5" strokeLinecap="round" />
          <path
            d="M-14-75Q0-81 14-75M-15-67Q0-60 15-67M-13.5-59Q0-52 13.5-59M-10-51.500Q0-46 10-51.5"
            fill="none"
            stroke="#fffdf2"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path d="M-13-44Q0-49 13-44 12-34 4-35 0-39-4-35-12-34-13-44z" fill={BONE} />
          <path d="M0-79-12-86V-73zM0-79 12-86V-73z" fill="#ff8f3a" />
          <circle cy="-79.5" r="3.6" fill="#c4501a" />
        </Piece>
        <PieceGroup box={box} pivot={[0, -82]} className="theme-rock halloween-bop">
          <Piece box={box}>
            <path
              d="M-23-104Q-23-124 0-124T23-104Q23-94 15-91 15-82 0-82T-15-91Q-23-94-23-104z"
              fill={BONE}
            />
            <ellipse cx="-9.5" cy="-102.5" rx="7" ry="7.8" fill="#3d2a55" />
            <ellipse cx="9.5" cy="-102.5" rx="7" ry="7.8" fill="#3d2a55" />
            <path d="M-2.6-94 0-98.5 2.6-94z" fill="#3d2a55" />
            <path
              d="M-11-90Q0-85.5 11-90M-6-89.600v4.600M0-88.600v5M6-89.600v4.6"
              fill="none"
              stroke="#3d2a55"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </Piece>
          <Piece box={box} pivot={[0, -102]} className="halloween-blink">
            <circle cx="-8.5" cy="-102" r="3" fill="#ffd45c" />
            <circle cx="10.5" cy="-102" r="3" fill="#ffd45c" />
          </Piece>
          <Piece box={box}>
            <path d="M-13-119-15-141Q0-146 15-141L13-119z" fill="url(#halloween-black)" />
            <path d="M-13.5-126Q0-122 13.5-126L13-119H-13z" fill="#7d4bcc" />
            <path d="M-25-118Q0-126 25-118 20-111 0-112T-25-118z" fill="#35264c" />
          </Piece>
        </PieceGroup>
      </PieceGroup>
    </Place>
  );
}

const HAND_BOX: Box = [-28, -66, 56, 72];

/** Bàn tay xác sống trồi lên khỏi đất vẫy vẫy, cầm kẹo mút. */
export function PlacedZombieHand(props: ActorProps) {
  const box = HAND_BOX;
  return (
    <Place {...props} box={box} className={props.className}>
      <Piece
        box={box}
        pivot={[0, 0]}
        className="theme-rock halloween-arm-right"
        delay={props.delay}
      >
        <path d="M6-34 14-58" stroke="#fff1dc" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="15" cy="-60" r="9" fill="#ff7fb0" />
        <path
          d="M15-60q3-3 0-4.5-6 0-5.5 5.5 2 6.5 9 3.5"
          fill="none"
          stroke="#fff"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path d="M-8 2-7-26H8L9 2z" fill={'url(#halloween-green)'} />
        <path d="M-9 2V-12L-4-9 0-14 5-9 10-13V2z" fill="#6d4aa6" />
        <path
          d="M-8-28Q-10-38 0-38T9-28Q8-22 0-22T-8-28zM-8-34-13-42M-3-37-4-47M4-37 6-45M9-30 14-34"
          fill="#a8e05e"
          stroke="#a8e05e"
          strokeWidth="5.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Piece>
      <Piece box={box}>
        <path d="M-26 4Q-24-6-13-5-6-11 2-6 12-10 16-4 25-4 26 4z" fill="#4a3258" />
        <path d="M-18 4q2-6 8-5M6 4q2-7 9-4" stroke="#6b4a7c" strokeWidth="2" fill="none" />
      </Piece>
    </Place>
  );
}

const SLIME_BOX: Box = [-46, -64, 92, 70];

/** Quái nhớt xanh một mắt nảy tưng tưng. */
export function PlacedSlime(props: ActorProps) {
  const box = SLIME_BOX;
  return (
    <Place {...props} box={box} className={props.className}>
      <Piece box={box}>
        <ellipse rx="38" ry="4.6" fill={SHADOW} opacity="0.3" />
      </Piece>
      <PieceGroup
        box={box}
        pivot={[0, 2]}
        className="theme-rock halloween-jelly"
        delay={props.delay}
      >
        <Piece box={box}>
          <path
            d="M-40 0Q-42-12-30-16-32-54 0-55T30-16Q42-12 40 0 32 5 24 1 14 6 4 1-8 6-16 1-28 6-40 0z"
            fill="url(#halloween-slime)"
          />
          <path
            d="M-22-30Q-21-46-7-49"
            fill="none"
            stroke="#efffb8"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="18" cy="-38" r="2.6" fill="#efffb8" />
          <path d="M-13-15Q0-10 13-15 11-4 0-4T-13-15z" fill="#235a2e" />
          <path d="M-7-13.2 -4-8-1-12.600zM3-12.7 6-8 9-13.700z" fill="#fff" />
          <path
            d="M-12-52-17-61M12-52 17-61"
            stroke="#54b83c"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="-17.5" cy="-62" r="3.4" fill="#c6f55f" />
          <circle cx="17.5" cy="-62" r="3.4" fill="#c6f55f" />
        </Piece>
        <Piece box={box} pivot={[0, -30]} className="halloween-blink">
          <circle cy="-30" r="12" fill="#fff" />
          <circle cx="1.5" cy="-29" r="6.4" fill="#7d4bcc" />
          <circle cx="1.5" cy="-29" r="3.3" fill={INK} />
          <circle cx="-1" cy="-31.5" r="2" fill="#fff" />
        </Piece>
      </PieceGroup>
    </Place>
  );
}

const SCARECROW_BOX: Box = [-66, -146, 132, 152];

/** Bù nhìn đầu bí ngô dang tay, quạ đậu trên vai. */
export function PlacedScarecrow(props: ActorProps) {
  const box = SCARECROW_BOX;
  return (
    <Place {...props} box={box} className={props.className}>
      <Piece box={box}>
        <path d="M0 2V-60" stroke="#74412a" strokeWidth="6" />
      </Piece>
      <PieceGroup box={box} pivot={[0, 0]} className="theme-rock halloween-bough">
        <Piece box={box}>
          <path d="M-58-72H58" stroke="#8a5230" strokeWidth="6" strokeLinecap="round" />
          <path
            d="M-46-80Q0-90 46-80L48-64 30-64 22-62 22-24 14-29 7-22 0-28-8-22-15-29-22-24V-62L-30-64-48-64z"
            fill="url(#halloween-red)"
          />
          <path
            d="M-22-54H22M-22-40H22M-10-84V-28M10-84V-28M-36-81V-64M36-81V-64"
            stroke="#8f1a30"
            strokeWidth="2.2"
            opacity="0.7"
          />
          <path
            d="M-47-80-60-84-55-76-63-72-55-69-60-62-47-64zM47-80 60-84 55-76 63-72 55-69 60-62 47-64z"
            fill="#ffd45c"
          />
          <path d="M-11-26-14-14-6-20-2-11 3-20 10-13 11-26z" fill="#ffd45c" />
          <path d="M8-54H20V-42H8z" fill="#7d4bcc" />
        </Piece>
        <PieceGroup box={box} pivot={[0, -84]} className="theme-rock halloween-bop">
          <Piece box={box}>
            <Pumpkin y={-78} s={0.84} face="happy" stem={false} />
            <path d="M-31-113Q0-124 31-113 25-106 0-107T-31-113z" fill="#a8693a" />
            <path d="M-17-113Q-16-139-3-141 14-139 17-113 0-108-17-113z" fill="#c98a4a" />
            <path d="M-17-117Q0-111 17-117V-112Q0-106-17-112z" fill="#7d4bcc" />
          </Piece>
        </PieceGroup>
        <Piece box={box} pivot={[44, -80]} className="theme-rock halloween-bop">
          <path d="M34-80Q28-98 42-104 54-106 57-95L66-91 57-88Q56-80 46-79z" fill="#3a2852" />
          <path d="M36-92 22-78 38-80z" fill="#2c1d42" />
          <path d="M56-96 67-91 56-88z" fill="#ff9a3d" />
          <circle cx="48" cy="-96" r="3.6" fill="#fff" />
          <circle cx="49" cy="-96" r="1.9" fill={INK} />
        </Piece>
      </PieceGroup>
    </Place>
  );
}

/** Bé phù thủy cưỡi chổi, mèo đen ngồi sau; đầu chổi hướng sang phải. */
export function BroomWitch() {
  const box = BROOM_BOX;
  return (
    <>
      <Piece box={box} pivot={[-4, -38]} className="theme-rock halloween-stream">
        <path
          d="M-4-46Q-34-58-60-44-78-36-94-46-86-26-66-26-42-22-24-10-6 0 4-20z"
          fill="url(#halloween-dusk)"
        />
        <path d="M-6-38Q-34-46-58-35-46-28-26-16-8-10 0-22z" fill="#ff9a3d" opacity="0.9" />
      </Piece>
      <Piece box={box}>
        <path d="M-66 14 108-2" stroke="#74412a" strokeWidth="7" strokeLinecap="round" />
        <path d="M-66 12.5 106-3" stroke="#c98a4a" strokeWidth="2.4" strokeLinecap="round" />
        <path
          d="M-60 5Q-84-8-116-4L-106 4-122 9-108 15-121 23-106 25-114 35Q-82 36-59 21z"
          fill="url(#halloween-gold)"
        />
        <path
          d="M-68 9-104 5M-68 14-106 17M-68 18-102 27"
          stroke="#c07a1c"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path d="M-66 3-56 2-54 22-64 24z" fill="#c4223c" />
      </Piece>
      <Place scene={box} box={CAT_BOX} x={-40} y={13} s={0.62}>
        <Cat />
      </Place>
      <Piece box={box} pivot={[14, 0]} className="theme-rock halloween-dangle">
        <path d="M10-2 24 20" stroke="#7fcf4a" strokeWidth="10" strokeLinecap="round" />
        <path d="M11 6 20 1M16 14 25 9" stroke="#6536b4" strokeWidth="4" />
        <path d="M17 19 28 14Q38 18 44 14 46 24 34 27L22 30z" fill="#38215f" />
      </Piece>
      <Piece box={box}>
        <path d="M-14-46Q0-52 13-46L28 0Q8 12-20 6z" fill="url(#halloween-purple)" />
        <path d="M-15-28Q2-20 18-28L20-20Q2-12-17-20z" fill="#ff9a3d" />
        <path d="M-3-27h9v9.500h-9z" fill="none" stroke="#ffe07a" strokeWidth="2.6" />
        <path d="M10-42 42-10" stroke="#8a55d8" strokeWidth="11" strokeLinecap="round" />
        <circle cx="45" cy="-5" r="6.2" fill={SKIN} />
      </Piece>
      <Piece box={box} pivot={[-10, -42]} className="theme-rock halloween-greet">
        <path d="M-10-42-36-66" stroke="#8a55d8" strokeWidth="11" strokeLinecap="round" />
        <circle cx="-40" cy="-70" r="6.2" fill={SKIN} />
        <path
          d="M-43-74-47-81M-39-76-40-84M-35-73-32-80"
          stroke="#fbc9a5"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
      </Piece>
      <PieceGroup box={box} pivot={[0, -46]} className="theme-rock halloween-head">
        <Piece box={box}>
          <g transform="translate(0 6) scale(1.16)">
            <KidFace look="witch" />
          </g>
        </Piece>
        <Piece box={box} pivot={[0, -70]} className="halloween-blink">
          <g transform="translate(0 6) scale(1.16)">
            <KidEyes look="witch" />
          </g>
        </Piece>
        <Piece box={box}>
          <g transform="translate(0 6) scale(1.16)">
            <KidHat look="witch" />
          </g>
        </Piece>
      </PieceGroup>
    </>
  );
}

/** Ba con dơi khiêng cỗ xe bí ngô, ma con ngồi trong vẫy tay. */
export function PumpkinCoach() {
  const box = COACH_BOX;
  const bat = (x: number, y: number, s: number, tone: 'black' | 'purple') => (
    <Place scene={box} box={BAT_BOX} x={x} y={y} s={s}>
      <Bat tone={tone} />
    </Place>
  );
  return (
    <>
      <Piece box={box}>
        <path
          d="M-62-50-26 26M0-76 0 20M62-50 26 26"
          stroke="#ffd45c"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </Piece>
      <Piece box={box} pivot={[0, 34]} className="theme-rock halloween-bop">
        <g transform="translate(0 46) scale(0.74)">
          <path d="M22-54Q42-62 46-78 34-82 24-64z" fill="#dfe1ff" />
          <GhostShape>
            <ellipse cx="-10" cy="-68" rx="4.8" ry="6.6" fill={INK} />
            <ellipse cx="10" cy="-68" rx="4.8" ry="6.6" fill={INK} />
            <circle cx="-11.5" cy="-70.5" r="2.1" fill="#fff" />
            <circle cx="8.5" cy="-70.5" r="2.1" fill="#fff" />
            <path d="M-8-55Q0-52 8-55 7-45 0-45T-8-55z" fill="#6b2a5a" />
          </GhostShape>
          <path
            d="M-13-95-10-112-3-102 0-116 4-102 12-112 13-95Q0-101-13-95z"
            fill="url(#halloween-gold)"
          />
        </g>
      </Piece>
      <Piece box={box}>
        <circle cy="50" r="58" fill="url(#halloween-halo)" opacity="0.55" />
        <g transform="translate(0 84) scale(1.24 1.18)">
          <ellipse cx="-20" cy="-21" rx="14" ry="18" fill="url(#halloween-pumpkin-side)" />
          <ellipse cx="20" cy="-21" rx="14" ry="18" fill="url(#halloween-pumpkin-side)" />
          <ellipse cx="-10.5" cy="-22" rx="15" ry="20" fill="url(#halloween-pumpkin)" />
          <ellipse cx="10.5" cy="-22" rx="15" ry="20" fill="url(#halloween-pumpkin)" />
          <ellipse cy="-22" rx="11.5" ry="21" fill="url(#halloween-pumpkin)" />
          <path
            d={PUMPKIN_FACES.happy}
            fill="url(#halloween-lit)"
            stroke="#8f330a"
            strokeWidth="1.8"
            transform="translate(0 1) scale(0.94 0.8)"
          />
        </g>
        <path
          d="M-36 40Q-30 32-24 38-18 31-11 37-5 30 1 36 8 30 14 37 20 31 26 38 32 33 36 41 20 48 0 48T-36 40z"
          fill="url(#halloween-green)"
        />
        <Candy x={-28} y={33} s={0.5} turn={-24} color="pink" />
        <Candy x={27} y={33} s={0.5} turn={30} color="purple" />
      </Piece>
      {bat(-64, -56, 0.78, 'purple')}
      {bat(0, -84, 0.92, 'black')}
      {bat(64, -56, 0.78, 'purple')}
    </>
  );
}
