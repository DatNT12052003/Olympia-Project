import { Shuriken } from './ninja-art';
import { KITE_BOX, RUNNER_BOX } from './ninja-shapes';
import { type ActorProps, type Box, Piece, PieceGroup, Place } from './rig';

/** Người và con vật của theme Ninja, đứng trên gốc (0, 0); màu chuyển lấy từ `ArtDefs`. */

type Look = 'blue' | 'pink' | 'green' | 'red';

const SUITS: Record<Look, { suit: string; dark: string; sash: string; knot: string }> = {
  blue: { suit: 'url(#ninja-blue)', dark: '#223a86', sash: '#ff5a4f', knot: '#cf2f3d' },
  pink: { suit: 'url(#ninja-pink)', dark: '#8f2468', sash: '#ffd45c', knot: '#e59d22' },
  green: { suit: 'url(#ninja-green)', dark: '#17603f', sash: '#ff9d3d', knot: '#d8691f' },
  red: { suit: 'url(#ninja-red)', dark: '#8c1a35', sash: '#ffd45c', knot: '#e59d22' },
};

const SKIN = 'url(#ninja-skin)';
const WRAP = '#fff4e2';
const WRAP_LINE = '#d8bfa6';
const INK = '#2a1a33';
const SHOE = '#3a2f52';

const EYES =
  'M-9.6-67.5a3.1 4 0 1 0 6.2 0 3.1 4 0 1 0-6.2 0zM3.4-67.5a3.1 4 0 1 0 6.2 0 3.1 4 0 1 0-6.2 0z';

/** Băng trán có huy hiệu phi tiêu vàng. */
function Headband({ look }: { look: Look }) {
  const { sash, knot } = SUITS[look];
  return (
    <>
      <path d="M15-79 28-86Q26-80 24-79 30-77 31-71 23-71 15-75z" fill={knot} />
      <path d="M-18.7-74.5Q0-83 18.7-74.5L18.4-81Q0-89-18.4-81z" fill={sash} />
      <circle cy="-81" r="5.4" fill="url(#ninja-gold)" stroke="#b8730f" strokeWidth="0.9" />
      <Shuriken y={-81} s={0.17} plain="#8a4f12" />
    </>
  );
}

/** Đầu có tâm (0, -67): bé trùm kín chỉ hở mắt, riêng bạn áo hồng búi tóc, thấy cả mặt. */
function Head({ look }: { look: Look }) {
  const { suit, dark } = SUITS[look];
  if (look === 'pink') {
    return (
      <>
        <circle cx="-15.5" cy="-85" r="8" fill="#5a2a63" />
        <circle cx="15.5" cy="-85" r="8" fill="#5a2a63" />
        <path
          d="M-21-81q6 3 11-2M21-81q-6 3-11-2"
          stroke="#ffd45c"
          strokeWidth="2.6"
          strokeLinecap="round"
          fill="none"
        />
        <circle cy="-69" r="19" fill="#5a2a63" />
        <circle cx="-17.5" cy="-64" r="3.6" fill={SKIN} />
        <circle cx="17.5" cy="-64" r="3.6" fill={SKIN} />
        <circle cy="-65.5" r="17" fill={SKIN} />
        <path d="M-18-65Q-18-82 0-83T18-65Q14-69 11-76 2-70-7-75-13-72-18-65z" fill="#5a2a63" />
        <circle cx="-11" cy="-59.5" r="3.4" fill="#ff8f86" opacity="0.6" />
        <circle cx="11" cy="-59.5" r="3.4" fill="#ff8f86" opacity="0.6" />
        <path d="M-5-59.5q5 8.5 10 0z" fill="#a8243a" />
        <path d="M-4.2-59.3H4.2L3-57.4H-3z" fill="#fff" />
      </>
    );
  }
  return (
    <>
      <path d="M-19.5-66Q-20-88 0-88T19.5-66Q20-48 0-47.5T-19.5-66z" fill={suit} />
      <path
        d="M-16.8-68Q-16-77.5 0-77.5T16.8-68Q17-59 9-58 0-56.5-9-58-17-59-16.8-68z"
        fill={SKIN}
      />
      <circle cx="-12" cy="-61" r="3" fill="#ff8f86" opacity="0.6" />
      <circle cx="12" cy="-61" r="3" fill="#ff8f86" opacity="0.6" />
      <path
        d="M-17.4-62Q-9-57.6 0-59 9-57.6 17.4-62 17-48.5 0-47.5T-17.4-62z"
        fill={dark}
        opacity="0.55"
      />
      <path
        d="M-11-74.2-4.4-72.4M11-74.2 4.4-72.4"
        stroke={INK}
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </>
  );
}

function Eyes() {
  return (
    <>
      <path d={EYES} fill={INK} />
      <circle cx="-7.6" cy="-69.2" r="1.3" fill="#fff" />
      <circle cx="5.4" cy="-69.2" r="1.3" fill="#fff" />
    </>
  );
}

function Torso({ look }: { look: Look }) {
  const { suit, dark, sash, knot } = SUITS[look];
  return (
    <>
      <path d="M-11-51Q0-55 11-51 14.5-39 14-26H-14Q-14.5-39-11-51z" fill={suit} />
      <path d="M-6.5-53 0-41 6.5-53z" fill={WRAP} />
      <path d="M-7-53 1.5-39.5M7-53-7-31" stroke={dark} strokeWidth="3" />
      <path d="M-14.4-32Q0-28 14.4-32V-25.5Q0-21.5-14.4-25.5z" fill={sash} />
      <path d="M5-27.5 13-15 8.4-14 3-24zM7-28.5 18-19.5 14.4-16.5 5-25z" fill={knot} />
      <path d="M3-31.6 9-31.2 8.6-24 3.4-24z" fill={knot} />
    </>
  );
}

const shin = (x: number, y: number) => (
  <>
    <path d={`M${x - 5} ${y - 13}h10v10h-10z`} fill={WRAP} />
    <path
      d={`M${x - 5} ${y - 9.5}l10-2.4M${x - 5} ${y - 5.6}l10-2.4`}
      stroke={WRAP_LINE}
      strokeWidth="1"
    />
    <path d={`M${x - 6} ${y - 5}h12v5h-12.5q-1-4 .5-5z`} fill={SHOE} />
  </>
);

function Legs({ look, crane }: { look: Look; crane: boolean }) {
  const { suit } = SUITS[look];
  if (crane) {
    return (
      <>
        <path d="M-6-28H12L20-26Q27-19 20-14L9-13 1-17-1-10H-10Q-12-20-6-28z" fill={suit} />
        {shin(-5.5, 0)}
        <g transform="translate(13 -4) rotate(52)">{shin(0, 0)}</g>
      </>
    );
  }
  return (
    <>
      <path d="M-13.5-29H13.5Q18-18 13.5-11H2L0-19-2-11H-13.5Q-18-18-13.5-29z" fill={suit} />
      {shin(-7.4, 0)}
      {shin(7.4, 0)}
    </>
  );
}

/** Tay từ vai (x, y) tới bàn tay (tx, ty): tay áo rộng, cổ tay quấn vải trắng. */
function Arm({
  look,
  from: [x, y],
  to: [tx, ty],
}: {
  look: Look;
  from: readonly [number, number];
  to: readonly [number, number];
}) {
  const at = (t: number) => `${(x + (tx - x) * t).toFixed(1)} ${(y + (ty - y) * t).toFixed(1)}`;
  return (
    <>
      <path d={`M${at(0.62)}L${at(0.92)}`} stroke={WRAP} strokeWidth="6.6" />
      <path d={`M${at(0.76)}L${at(0.8)}`} stroke={WRAP_LINE} strokeWidth="6.6" />
      <path
        d={`M${at(0)}L${at(0.55)}`}
        stroke={SLEEVE[look]}
        strokeWidth="9"
        strokeLinecap="round"
      />
      <circle cx={tx} cy={ty} r="4.6" fill={SKIN} />
    </>
  );
}

/** Màu tay áo; nét vẽ thẳng không dùng được màu chuyển vì khung của nó có bề dày bằng 0. */
const SLEEVE: Record<Look, string> = {
  blue: '#3f66cf',
  pink: '#d14a94',
  green: '#2f9a68',
  red: '#d53a4c',
};

/** Khăn quàng: vòng quanh cổ và hai đuôi khăn bay ra sau. */
function ScarfTails({ look }: { look: Look }) {
  const { sash, knot } = SUITS[look];
  return (
    <>
      <path d="M-6-49Q-20-52-27-44-34-37-42-41-38-32-29-34-19-37-7-43z" fill={knot} />
      <path d="M-6-50Q-20-58-30-52-37-48-45-54-43-44-33-43-20-42-7-44z" fill={sash} />
    </>
  );
}

function Scarf({ look }: { look: Look }) {
  const { sash, knot } = SUITS[look];
  return (
    <>
      <path d="M-13-53Q0-46 13-53 16-47 11-43.5 0-39-11-43.5-16-47-13-53z" fill={sash} />
      <path
        d="M-12-47Q0-41.5 12-47"
        fill="none"
        stroke={knot}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </>
  );
}

/** Kiếm gỗ đeo chéo sau lưng, chuôi nhô lên trên vai trái. */
function BackSword() {
  return (
    <g transform="translate(-14 -50) rotate(-38)">
      <path d="M-3-30H3V-9H-3z" fill="#8a4d28" />
      <path d="M-3-27l6 4M-3-21l6 4M-3-15l6 4" stroke="#ffd45c" strokeWidth="1.5" />
      <path d="M-6.5-10H6.5V-6.4H-6.5z" fill="url(#ninja-gold)" />
      <path d="M-3.4-6.4H3.4V30H-3.4z" fill={SHOE} />
    </g>
  );
}

const KID_BOX: Box = [-52, -116, 104, 120];

/** `throw`: ném phi tiêu; `wave`: vẫy tay; `crane`: đứng một chân, dang hai tay. */
type Pose = 'throw' | 'wave' | 'crane';

const HANDS: Record<Pose, { left: [number, number]; right: [number, number] }> = {
  throw: { left: [-22, -33], right: [34, -52] },
  wave: { left: [-21, -31], right: [29, -66] },
  crane: { left: [-37, -58], right: [37, -58] },
};

function Kid({ look, pose }: { look: Look; pose: Pose }) {
  const box = KID_BOX;
  const { left, right } = HANDS[pose];
  return (
    <>
      <Piece box={box} pivot={[-8, -47]} className="theme-rock ninja-scarf">
        <ScarfTails look={look} />
      </Piece>
      <Piece box={box}>
        {pose !== 'crane' && <ellipse rx="20" ry="3.6" fill="#1d1238" opacity="0.28" />}
        <BackSword />
        <Legs look={look} crane={pose === 'crane'} />
        <Torso look={look} />
        <Arm look={look} from={[-10, -46]} to={left} />
        {pose === 'crane' && <Arm look={look} from={[10, -46]} to={right} />}
      </Piece>
      {pose !== 'crane' && (
        <Piece
          box={box}
          pivot={[10, -46]}
          className={pose === 'throw' ? 'ninja-throw' : 'theme-rock ninja-wave'}
        >
          <Arm look={look} from={[10, -46]} to={right} />
        </Piece>
      )}
      <PieceGroup box={box} pivot={[0, -50]} className="theme-rock ninja-head">
        <Piece box={box}>
          <Head look={look} />
        </Piece>
        <Piece box={box} pivot={[0, -67]} className="ninja-blink">
          <Eyes />
        </Piece>
        <Piece box={box}>
          <Headband look={look} />
        </Piece>
      </PieceGroup>
      <Piece box={box}>
        <Scarf look={look} />
      </Piece>
    </>
  );
}

export function PlacedKid({ look, pose, ...props }: ActorProps & { look: Look; pose: Pose }) {
  return (
    <Place
      {...props}
      box={KID_BOX}
      className={`theme-rock ${pose === 'crane' ? 'ninja-balance' : 'ninja-body'} ${props.className ?? ''}`}
    >
      <Kid look={look} pose={pose} />
    </Place>
  );
}

/** Chân đang chạy, treo từ hông (-6, -28); hai chân đánh ngược nhau. */
function RunLeg({ look, back }: { look: Look; back: boolean }) {
  return (
    <Piece
      box={RUNNER_BOX}
      pivot={[-6, -29]}
      className={`theme-beat ${back ? 'ninja-leg-back' : 'ninja-leg'}`}
    >
      <path
        d="M-13-31Q-6-37 2-31 6-24 3-16L-9-14Q-15-22-13-31z"
        fill={back ? SUITS[look].dark : SUITS[look].suit}
      />
      <g transform="translate(-6 0) rotate(16)">{shin(0, 0)}</g>
    </Piece>
  );
}

/** Ninja chạy sang phải: người lao về trước, hai tay duỗi ra sau, khăn bay. */
export function Runner({ look }: { look: Look }) {
  const box = RUNNER_BOX;
  const { suit, dark, sash, knot } = SUITS[look];
  return (
    <div className="theme-beat ninja-bounce absolute inset-0">
      <Piece box={box} pivot={[8, -48]} className="theme-beat ninja-stream">
        <path d="M8-52Q-10-62-22-55-34-50-48-57-46-45-33-44-14-43 8-46z" fill={sash} />
        <path d="M8-49Q-10-52-20-45-31-39-42-43-39-33-28-35-12-37 6-43z" fill={knot} />
      </Piece>
      <RunLeg look={look} back />
      <Piece box={box}>
        <path d="M8-46-18-44" stroke={dark} strokeWidth="9" strokeLinecap="round" />
        <path d="M-16-44-27-43" stroke={WRAP_LINE} strokeWidth="6.6" />
        <circle cx="-30" cy="-43" r="4.6" fill={SKIN} />
      </Piece>
      <RunLeg look={look} back={false} />
      <Piece box={box}>
        <path d="M-15-34Q-10-50 8-55L22-46Q18-32 4-26-10-22-15-34z" fill={suit} />
        <path d="M-15.5-35-3-22.5 2.5-26.5-12-41z" fill={sash} />
        <g transform="translate(3 -44) rotate(-62)">
          <path d="M-2.6-6H2.6V-26H-2.6z" fill={SHOE} />
          <path d="M-5.6-6H5.6V-2.8H-5.6z" fill="url(#ninja-gold)" />
          <path d="M-2.6-2.8H2.6V13H-2.6z" fill="#8a4d28" />
        </g>
        <path d="M10-42-10-35" stroke={SLEEVE[look]} strokeWidth="9" strokeLinecap="round" />
        <path d="M-9-35.4-20-31.5" stroke={WRAP} strokeWidth="6.6" />
        <circle cx="-23" cy="-30.5" r="4.6" fill={SKIN} />
        <g transform="translate(22 4) rotate(7 0 -60)">
          <Head look={look} />
          <g transform="translate(4 0)">
            <Eyes />
          </g>
          <g transform="scale(-1 1)">
            <Headband look={look} />
          </g>
        </g>
        <path
          d="M5-52Q14-44 29-44 32-39 27-36 13-33 4-42z"
          fill={sash}
          stroke={knot}
          strokeWidth="0.8"
        />
      </Piece>
    </div>
  );
}

const SENSEI_BOX: Box = [-64, -132, 128, 150];

/** Sư phụ râu bạc ngồi thiền lơ lửng trên tảng đá. */
function Sensei() {
  const box = SENSEI_BOX;
  const mirror = (key: string, d: string, fill: string, stroke?: string) => (
    <g key={key} fill={fill} stroke={stroke} strokeWidth="1.2">
      <path d={d} />
      <path d={d} transform="scale(-1 1)" />
    </g>
  );
  return (
    <>
      <Piece box={box}>
        <path
          d="M-46-6Q-50-26-20-30H20Q50-26 46-6 38 4 14 0 0-3-14 0-38 4-46-6z"
          fill="url(#ninja-teal-dark)"
        />
        <path
          d="M-46-6Q-24-20 0-8 24-20 46-6 38 4 14 0 0-3-14 0-38 4-46-6z"
          fill="url(#ninja-teal)"
        />
        <path
          d="M-24-3q8-6 17 0 0 5-8 5.4-9 0-9-5.4zM24-3q-8-6-17 0 0 5 8 5.4 9 0 9-5.4z"
          fill={SKIN}
        />
        <path d="M-25-26Q-30-60-14-70H14Q30-60 25-26 0-18-25-26z" fill="url(#ninja-teal)" />
        <path d="M-10-70 0-46 10-70z" fill={WRAP} />
        <path
          d="M-11-70 2-42M11-70-6-34"
          stroke="url(#ninja-gold)"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        <path d="M-26-32Q0-24 26-32V-24Q0-16-26-24z" fill="#ff9d3d" />
        {mirror(
          'sleeve',
          'M-20-66Q-42-54-39-34-26-24-7-32L-6-42-19-46z',
          'url(#ninja-teal)',
          '#1d625f',
        )}
        <path d="M-7-42-6-31M7-42 6-31" stroke="url(#ninja-gold)" strokeWidth="3.4" />
        <path d="M-5.4-39Q0-43 5.4-39L5-30Q0-27-5-30z" fill={SKIN} stroke="#e09a72" />
        <path
          d="M-1.7-40V-50M1.7-40V-50"
          stroke="#f8bd94"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
      </Piece>
      <PieceGroup box={box} pivot={[0, -68]} className="theme-rock ninja-nod">
        <Piece box={box}>
          <circle cy="-119" r="8" fill="url(#ninja-white)" />
          <path d="M-6-112H6L8-106H-8z" fill="#ff5a4f" />
          <circle cx="-23.5" cy="-88" r="5.6" fill={SKIN} />
          <circle cx="23.5" cy="-88" r="5.6" fill={SKIN} />
          <circle cy="-89" r="24" fill={SKIN} />
          <path
            d="M-23-96Q-20-112 0-113T23-96Q14-104 6-109 0-111-6-109-14-104-23-96z"
            fill="#e9e4f2"
          />
          <path
            d="M-22-86Q-24-66-11-56-6-48 0-46 6-48 11-56 24-66 22-86 12-75 0-78-12-75-22-86z"
            fill="url(#ninja-white)"
          />
          <path
            d="M-9-66Q-7-56-2-51M9-66Q7-56 2-51"
            stroke="#c3bbd8"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
          />
          <path d="M-5-72q5 5.6 10 0z" fill="#a8243a" />
          <path
            d="M0-78Q-5-72-14-72-22-71-27-62-26-76-17-79-8-82 0-79 8-82 17-79 26-76 27-62 22-71 14-72 5-72 0-78z"
            fill="#fff"
            stroke="#c9c1dc"
            strokeWidth="0.9"
          />
          <ellipse cy="-82" rx="5" ry="4" fill="#f5a585" />
          <circle cx="-15" cy="-82" r="4" fill="#ff8f86" opacity="0.55" />
          <circle cx="15" cy="-82" r="4" fill="#ff8f86" opacity="0.55" />
          <path
            d="M-15-88q4.6-5.4 9.2 0M15-88q-4.6-5.4-9.2 0"
            stroke={INK}
            strokeWidth="2.3"
            strokeLinecap="round"
            fill="none"
          />
          {mirror(
            'brow',
            'M-4-94Q-10-102-19-99-29-95-31-78-25-85-21-91-13-96-4-94z',
            '#fff',
            '#c9c1dc',
          )}
        </Piece>
      </PieceGroup>
    </>
  );
}

export function PlacedSensei(props: ActorProps) {
  const box = SENSEI_BOX;
  return (
    <Place {...props} box={box} className={props.className}>
      <Piece box={box} pivot={[0, 12]} className="theme-rock ninja-aura">
        <ellipse cy="10" rx="50" ry="10" fill="url(#ninja-halo)" />
      </Piece>
      <div className="theme-rock ninja-levitate absolute inset-0">
        <Sensei />
      </div>
    </Place>
  );
}

const CAT_BOX: Box = [-40, -72, 80, 82];

/** Mèo mướp quàng khăn ninja ngồi vắt vẻo, đuôi ve vẩy. */
export function PlacedCat(props: ActorProps) {
  const box = CAT_BOX;
  return (
    <Place {...props} box={box} className={props.className}>
      <Piece box={box} pivot={[13, -5]} className="theme-rock ninja-tail">
        <path
          d="M10-6Q26 0 29-13 31-24 24-28"
          fill="none"
          stroke="#f39a45"
          strokeWidth="7.5"
          strokeLinecap="round"
        />
        <path d="M27.5-23.5Q26-27 24-28" stroke="#fff4e2" strokeWidth="7.5" strokeLinecap="round" />
      </Piece>
      <Piece box={box}>
        <path d="M-15 0Q-19-28 0-32 19-28 15 0z" fill="url(#ninja-cat)" />
        <path d="M-8 0Q-10-20 0-24 10-20 8 0z" fill="#fff4e2" />
        <path d="M-12-1.5a5.5 4 0 0 1 11 0V1h-11zM1-1.5a5.5 4 0 0 1 11 0V1H1z" fill="#fff4e2" />
      </Piece>
      <PieceGroup box={box} pivot={[0, -26]} className="theme-rock ninja-nod">
        <Piece box={box}>
          <path d="M-19-46-19-66-5-57zM19-46 19-66 5-57z" fill="url(#ninja-cat)" />
          <path d="M-16-52-16-60.5-9-56zM16-52 16-60.5 9-56z" fill="#ff9fb0" />
          <path d="M-22-41Q-22-60 0-60T22-41Q21-25 0-25T-22-41z" fill="url(#ninja-cat)" />
          <path
            d="M-3-60V-54M3-60V-54M-22-42l7 1.4M22-42l-7 1.4M-21-37l6 .4M21-37l-6 .4"
            stroke="#c9692a"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path d="M-12-32Q-10-39 0-39T12-32Q8-26 0-26T-12-32z" fill="#fff4e2" />
          <path d="M-2.6-37.6h5.2L0-34.8z" fill="#ff7f8e" />
          <path
            d="M0-35q-1 3.6-4.6 3M0-35q1 3.6 4.6 3"
            stroke={INK}
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
          />
        </Piece>
        <Piece box={box} pivot={[0, -43]} className="ninja-blink">
          <ellipse cx="-9" cy="-43" rx="3.4" ry="4.2" fill={INK} />
          <ellipse cx="9" cy="-43" rx="3.4" ry="4.2" fill={INK} />
          <circle cx="-10.2" cy="-44.8" r="1.4" fill="#fff" />
          <circle cx="7.8" cy="-44.8" r="1.4" fill="#fff" />
        </Piece>
      </PieceGroup>
      <Piece box={box}>
        <path d="M10-26 24-20 19-17 21-11 8-19z" fill="#4a2f8f" />
        <path d="M-15-29Q0-22 15-29 18-23 13-19 0-14-13-19-18-23-15-29z" fill="#7a52d6" />
      </Piece>
    </Place>
  );
}

const PANDA_BOX: Box = [-52, -104, 104, 108];

/** Gấu trúc đeo băng đỏ ngồi gặm trúc. */
export function PlacedPanda(props: ActorProps) {
  const box = PANDA_BOX;
  const fur = '#3b3247';
  return (
    <Place {...props} box={box} className={`theme-rock ninja-body ${props.className ?? ''}`}>
      <Piece box={box}>
        <ellipse rx="38" ry="5" fill="#1d1238" opacity="0.28" />
        <path d="M-31-22Q-34-56 0-58 34-56 31-22 28 0 0 0T-31-22z" fill="url(#ninja-white)" />
        <path d="M-27-46Q-14-60 0-60T27-46Q14-38 0-38T-27-46z" fill={fur} />
        <path d="M-26-46Q-40-34-30-20-24-14-14-20-8-26-16-34z" fill={fur} />
        <circle cx="-26" cy="-9" r="13" fill={fur} />
        <circle cx="26" cy="-9" r="13" fill={fur} />
        {[-26, 26].map((x) => (
          <g key={x} fill="#ffb3c0">
            <ellipse cx={x} cy="-6.5" rx="5.4" ry="4.4" />
            <circle cx={x - 6} cy="-13" r="2" />
            <circle cx={x} cy="-15.4" r="2" />
            <circle cx={x + 6} cy="-13" r="2" />
          </g>
        ))}
      </Piece>
      <PieceGroup box={box} pivot={[0, -50]} className="theme-rock ninja-nod">
        <Piece box={box}>
          <circle cx="-23" cy="-90" r="9.5" fill={fur} />
          <circle cx="23" cy="-90" r="9.5" fill={fur} />
          <circle cx="-22" cy="-88.5" r="4.6" fill="#6a5a78" />
          <circle cx="22" cy="-88.5" r="4.6" fill="#6a5a78" />
          <path d="M-31-68Q-31-95 0-95T31-68Q30-44 0-44T-31-68z" fill="url(#ninja-white)" />
          <ellipse cx="-13" cy="-68" rx="7.6" ry="9.4" transform="rotate(28 -13 -68)" fill={fur} />
          <ellipse cx="13" cy="-68" rx="7.6" ry="9.4" transform="rotate(-28 13 -68)" fill={fur} />
          <ellipse cy="-61" rx="4.6" ry="3.2" fill={fur} />
          <path d="M-6-56.5q6 7 12 0z" fill="#a8243a" />
          <circle cx="-21" cy="-57" r="4.4" fill="#ff9fb0" opacity="0.65" />
          <circle cx="21" cy="-57" r="4.4" fill="#ff9fb0" opacity="0.65" />
        </Piece>
        <Piece box={box} pivot={[0, -69]} className="ninja-blink">
          <circle cx="-11.6" cy="-69" r="4.4" fill="#fff" />
          <circle cx="11.6" cy="-69" r="4.4" fill="#fff" />
          <circle cx="-10.8" cy="-68.4" r="2.9" fill={INK} />
          <circle cx="12.2" cy="-68.4" r="2.9" fill={INK} />
          <circle cx="-11.8" cy="-69.8" r="1.1" fill="#fff" />
          <circle cx="11.2" cy="-69.8" r="1.1" fill="#fff" />
        </Piece>
        <Piece box={box}>
          <path d="M27-82 41-91Q40-84 37-82 44-80 45-72 35-73 27-77z" fill="#cf2f3d" />
          <path d="M-29.6-78Q0-91 29.6-78L27.6-85Q0-98-27.6-85z" fill="#ff5a4f" />
        </Piece>
      </PieceGroup>
      <Piece box={box} pivot={[24, -42]} className="theme-rock ninja-munch">
        <path d="M32-10 9-55" stroke="#5fae4a" strokeWidth="6.4" strokeLinecap="round" />
        <path d="M27.4-19 25-23.6M19-35.5 16.6-40" stroke="#2f7f3c" strokeWidth="7" />
        <path
          d="M31-14Q44-22 50-14 42-6 31-12zM29-20Q36-34 46-34 43-22 31-17z"
          fill="url(#ninja-bamboo-leaf)"
        />
        <path d="M24-46Q40-38 33-24 27-16 18-22 12-28 18-36z" fill={fur} />
      </Piece>
    </Place>
  );
}

const FROG_BOX: Box = [-42, -64, 84, 68];

/** Ếch đeo băng trán, phồng cổ rồi nhảy từ lá sen này sang lá sen kia (xem `ninja-hop`). */
export function PlacedFrog(props: ActorProps) {
  const box = FROG_BOX;
  return (
    <Place {...props} box={box} className={props.className}>
      <div className="ninja-hop absolute inset-0">
        <Piece box={box}>
          <path d="M-16-4Q-38 2-34-12-30-26-16-22zM16-4Q38 2 34-12 30-26 16-22z" fill="#2f8f4e" />
          <path d="M-36 0q0-4 8-4h12v4zM36 0q0-4-8-4H16v4z" fill="#7bd45e" />
          <path d="M-23-12Q-26-44 0-45 26-44 23-12 20 0 0 0T-23-12z" fill="url(#ninja-frog)" />
        </Piece>
        <Piece box={box} pivot={[0, -20]} className="theme-rock ninja-croak">
          <path d="M-15-16Q-15-28 0-28T15-16Q14-3 0-3T-15-16z" fill="#f4ffd0" />
        </Piece>
        <Piece box={box}>
          <path d="M-14-6V0h-9q0-4 4-5zM14-6V0h9q0-4-4-5z" fill="#7bd45e" />
          <circle cx="-14" cy="-46" r="10" fill="url(#ninja-frog)" />
          <circle cx="14" cy="-46" r="10" fill="url(#ninja-frog)" />
          <path
            d="M-14-29Q0-19 14-29"
            fill="none"
            stroke="#1c5c36"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="-18.5" cy="-29" r="3.4" fill="#ff9d8a" opacity="0.75" />
          <circle cx="18.5" cy="-29" r="3.4" fill="#ff9d8a" opacity="0.75" />
          <path d="M22-38 35-45 32-38 38-32 27-31 22-33z" fill="#4a2f8f" />
          <path d="M-24-33Q0-42 24-33L23.4-39.5Q0-48-23.4-39.5z" fill="#7a52d6" />
        </Piece>
        <Piece box={box} pivot={[0, -47]} className="ninja-blink">
          <circle cx="-14" cy="-47.5" r="7" fill="#fff" />
          <circle cx="14" cy="-47.5" r="7" fill="#fff" />
          <circle cx="-13" cy="-47" r="4.2" fill={INK} />
          <circle cx="15" cy="-47" r="4.2" fill={INK} />
          <circle cx="-14.6" cy="-49" r="1.5" fill="#fff" />
          <circle cx="13.4" cy="-49" r="1.5" fill="#fff" />
        </Piece>
      </div>
    </Place>
  );
}

const KITE_TAILS = [-52, 0, 52];

/** Ninja áo đỏ bám trên con diều lục giác lớn, ba dải đuôi bay phía dưới. */
export function KiteNinja() {
  const box = KITE_BOX;
  return (
    <>
      {KITE_TAILS.map((x, i) => (
        <Piece
          key={x}
          box={box}
          pivot={[x, 60]}
          className="theme-rock ninja-kite-tail"
          delay={i * -0.9}
        >
          <path
            d={`M${x - 6} 58Q${x - 18} 82 ${x - 4} 100T${x - 6} 144L${x + 4} 138 ${x + 10} 146Q${x + 24} 122 ${x + 10} 100T${x + 6} 58z`}
            fill={i === 1 ? '#ffd45c' : '#ff5a4f'}
          />
        </Piece>
      ))}
      <Piece box={box}>
        <path d="M0-90 88-46V44L0 86-88 44V-46z" fill="#fff8ea" stroke="#8a4d28" strokeWidth="4" />
        <path d="M0-86 84-44 0 0zM84 42 0 82V0zM-84 42V-44L0 0z" fill="url(#ninja-blue)" />
        <circle r="54" fill="#ffcf5e" />
        <circle r="54" fill="none" stroke="#fff8ea" strokeWidth="4" />
        <path
          d="M0-88V84M-86-45 86 43M86-45-86 43"
          stroke="#8a4d28"
          strokeWidth="2.6"
          opacity="0.55"
        />
      </Piece>
      <Piece box={box} pivot={[0, 30]} className="theme-rock ninja-cling">
        <g transform="translate(0 78) scale(1.42)">
          <path
            d="M-6-26-22-10M6-26 22-10"
            stroke={SLEEVE.red}
            strokeWidth="12"
            strokeLinecap="round"
          />
          <g transform="translate(-27 -2) rotate(38)">{shin(0, 0)}</g>
          <g transform="translate(27 -2) rotate(-38)">{shin(0, 0)}</g>
          <Torso look="red" />
          <Arm look="red" from={[-9, -46]} to={[-42, -72]} />
          <Arm look="red" from={[9, -46]} to={[42, -72]} />
          <Head look="red" />
          <Eyes />
          <Headband look="red" />
          <Scarf look="red" />
        </g>
      </Piece>
    </>
  );
}

const CRANE_BOX: Box = [-30, -26, 60, 46];

/** Hạc giấy bay, hai cánh vỗ. */
export function PaperCrane({ delay, color }: { delay: number; color: readonly [string, string] }) {
  const box = CRANE_BOX;
  const [light, dark] = color;
  return (
    <>
      <Piece box={box} pivot={[0, 2]} className="theme-beat ninja-flap" delay={delay}>
        <path d="M-6 2-14-24 10 0z" fill={dark} />
      </Piece>
      <Piece box={box}>
        <path d="M-6 4-28-6-10 12z" fill={dark} />
        <path d="M-10 4 10 1 4 14z" fill={light} />
        <path d="M4 6 18-12 22-11 29-7 21-7 8 12z" fill={dark} />
        <path d="M-10 4 4 14-6 12z" fill={dark} />
      </Piece>
      <Piece box={box} pivot={[0, 4]} className="theme-beat ninja-flap" delay={delay}>
        <path d="M-10 4-2-26 10 2z" fill={light} />
      </Piece>
    </>
  );
}
