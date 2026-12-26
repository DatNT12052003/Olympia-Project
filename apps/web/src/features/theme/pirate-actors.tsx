import { type ActorProps, type Box, Piece, PieceGroup, Place } from './rig';
import { Skull } from './pirate-art';

/** Người và con vật của theme Hải tặc, đứng trên gốc (0, 0); màu chuyển lấy từ `ArtDefs`. */

const KID_BOX: Box = [-44, -112, 88, 116];

type KidLook = 'girl' | 'boy' | 'sailor';

const HAIR: Record<KidLook, string> = { girl: '#7a3b1e', boy: '#33222a', sailor: '#c9792b' };
const SLEEVE: Record<KidLook, string> = { girl: '#3d5fa5', boy: '#fff6ea', sailor: '#fff6ea' };
const STRIPE: Record<KidLook, string> = { girl: '#ffd45c', boy: '#e23b41', sailor: '#2f7fc4' };

function KidBody({ look }: { look: KidLook }) {
  if (look === 'girl') {
    return (
      <>
        <path d="M-10-20h9.5l-.5 14h-8.5zM.5-20H10l-.5 14H1z" fill="#fff6ea" />
        <path d="M-11.5-10H-.5V-3h-11zM.5-10h11v7H.5z" fill="#7a4522" />
        <path d="M-12-4H-.5V0H-13q-1-3 1-4zM.5-4H12q2 1 1 4H.5z" fill="#54301a" />
        <path
          d="M-10-51Q0-55 10-51 13-34 17-15 9-10 0-10T-17-15Q-13-34-10-51z"
          fill="url(#pirate-navy)"
        />
        <path d="M-4-52H4L3-12H-3z" fill="#fff6ea" />
        <path d="M-10-51Q-5-40-4-12M10-51Q5-40 4-12" fill="none" stroke="#ffd45c" strokeWidth="2" />
        <path d="M-17-15Q-9-10 0-10T17-15" fill="none" stroke="#ffd45c" strokeWidth="2.2" />
        <path d="M-13.5-31.5Q0-27 13.5-31.5V-26.5Q0-22 -13.5-26.5z" fill="#7a4522" />
        <path d="M-3.5-31h7v6h-7z" fill="url(#pirate-gold)" stroke="#b8730f" strokeWidth="0.8" />
        <path
          d="M-5-52Q0-56 5-52L3-46 5-40 0-43-5-40-3-46z"
          fill="#fff"
          stroke="#e3cfb6"
          strokeWidth="0.7"
        />
      </>
    );
  }
  return (
    <>
      <path d="M-9-14h7v10h-7zM2-14h7v10H2z" fill="url(#pirate-skin)" />
      <path d="M-11-5H-1V0H-12q-1-4 1-5zM1-5H11q2 1 1 5H1z" fill="#54301a" />
      <path
        d="M-13-28H13L12.5-11H1.5L0-19-1.5-11H-12.5z"
        fill={look === 'boy' ? 'url(#pirate-navy)' : '#a8713f'}
      />
      <path d="M-10-51Q0-55 10-51 13-40 13.5-26H-13.5Q-13-40-10-51z" fill="#fff6ea" />
      <path
        d="M-11.2-46Q0-42.5 11.2-46M-12.4-39.5Q0-36 12.4-39.5M-13.2-33Q0-29.5 13.2-33"
        fill="none"
        stroke={STRIPE[look]}
        strokeWidth="3.2"
      />
      <path d="M-14-29Q0-25.5 14-29V-24.5Q0-21-14-24.5z" fill="#54301a" />
      <path d="M-3-29h6v5.5h-6z" fill="url(#pirate-gold)" />
      {look === 'boy' && (
        <path d="M-10-51Q0-46 10-51L13-28 7-30 5-48 0-46-5-48-7-30-13-28z" fill="#8a4d28" />
      )}
      {look === 'sailor' && <path d="M-8-53Q0-44 8-53L4-44H-4z" fill="#e23b41" />}
    </>
  );
}

function KidFace({ look }: { look: KidLook }) {
  return (
    <>
      {look === 'girl' && (
        <path d="M-17-70Q-23-52-18-46-10-46-10-54H10Q10-46 18-46 23-52 17-70z" fill={HAIR.girl} />
      )}
      <circle cy="-67" r="17" fill={HAIR[look]} />
      <circle cx="-15.5" cy="-63" r="3.5" fill="url(#pirate-skin)" />
      <circle cx="15.5" cy="-63" r="3.5" fill="url(#pirate-skin)" />
      <circle cy="-64" r="15.5" fill="url(#pirate-skin)" />
      <path d="M-16-66Q-15-80 0-80T16-66Q11-70 7-75-2-69-9-73-12-69-16-66z" fill={HAIR[look]} />
      <circle cx="-9.5" cy="-58.5" r="3" fill="#ff8f86" opacity="0.6" />
      <circle cx="9.5" cy="-58.5" r="3" fill="#ff8f86" opacity="0.6" />
      <path d="M-5-58.5q5 8 10 0z" fill="#a8243a" />
      <path d="M-4.2-58.3H4.2L3-56.5H-3z" fill="#fff" />
    </>
  );
}

function KidEyes({ look }: { look: KidLook }) {
  return (
    <>
      {look !== 'boy' && <ellipse cx="-6" cy="-64.5" rx="2.5" ry="2.9" fill="#2b1820" />}
      <ellipse cx="6" cy="-64.5" rx="2.5" ry="2.9" fill="#2b1820" />
      {look !== 'boy' && <circle cx="-6.9" cy="-65.7" r="1" fill="#fff" />}
      <circle cx="5.1" cy="-65.7" r="1" fill="#fff" />
    </>
  );
}

/** Mũ hai góc của thuyền trưởng, vành cong viền vàng, gắn vào đầu có tâm (0, -64) bán kính 16. */
export function CaptainHat({ fill, feather }: { fill: string; feather: string }) {
  return (
    <>
      <path
        d="M12-86Q22-108 38-104 34-100 37-97 31-96 32-92 25-92 24-87 18-86 14-82z"
        fill={feather}
      />
      <path d="M14-84Q24-98 35-102" fill="none" stroke="#fff" strokeWidth="1.2" opacity="0.7" />
      <path d="M-14-76Q-15-99 0-99T14-76z" fill={fill} />
      <path
        d="M-30-79Q-26-90-15-90-7-90 0-92 7-90 15-90 26-90 30-79 20-73 14-72 6-77 0-77T-14-72Q-20-73-30-79z"
        fill={fill}
      />
      <path
        d="M-30-79Q-26-90-15-90-7-90 0-92 7-90 15-90 26-90 30-79"
        fill="none"
        stroke="url(#pirate-gold)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <Skull ink="#fff8ea" paper="#2b2436" y={-83} s={0.46} />
    </>
  );
}

function KidHat({ look }: { look: KidLook }) {
  if (look === 'girl') return <CaptainHat fill="#33283f" feather="#ff6d59" />;
  const [fill, dark, dot] =
    look === 'boy' ? ['url(#pirate-red)', '#a81f30', '#fff'] : ['#35a56b', '#1f7a4b', '#ffe58a'];
  return (
    <>
      <path d="M14-76 27-82Q26-77 23-75 28-73 28-67 20-68 14-73z" fill={dark} />
      <path d="M-17.5-70Q-18-86 0-87T17.5-70Q9-77 0-77T-17.5-70z" fill={fill} />
      <path d="M-17.5-70Q-9-78 0-78T17.5-70" fill="none" stroke={dark} strokeWidth="2" />
      {[
        [-9, -79],
        [0, -82.5],
        [9, -79],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="1.5" fill={dot} />
      ))}
      {look === 'boy' && (
        <>
          <path d="M-15.5-70 14-73.5" stroke="#2b1820" strokeWidth="1.7" />
          <path d="M-11-69h9.5q.5 9-4.7 9T-11-69z" fill="#2b1820" />
        </>
      )}
    </>
  );
}

/** Tay phải của bé vươn lên từ vai: bạn gái vẫy, bạn trai giơ kiếm gỗ, thủy thủ cầm ống nhòm. */
function KidArm({ look }: { look: KidLook }) {
  return (
    <>
      {look === 'boy' && (
        <g transform="translate(26 -60) rotate(24)">
          <path d="M-3-6Q-5-26 1-46 8-28 4-6z" fill="#f2c98c" stroke="#a8713f" strokeWidth="1.3" />
          <path d="M-9-7H9" stroke="#8a4d28" strokeWidth="4" strokeLinecap="round" />
          <path d="M0-5V6" stroke="#54301a" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}
      {look === 'sailor' && (
        <g transform="translate(25 -59) rotate(-24)">
          <path d="M-6-4H8V4H-6z" fill="url(#pirate-gold)" />
          <path d="M8-5.5H22V5.5H8z" fill="#7a4522" />
          <path d="M22-6.5H27V6.5H22z" fill="url(#pirate-gold)" />
        </g>
      )}
      <path d="M9-46 22-56" stroke={SLEEVE[look]} strokeWidth="7.5" strokeLinecap="round" />
      {look !== 'girl' && (
        <path d="M13-54 18-48M19-58 23.5-52.5" stroke={STRIPE[look]} strokeWidth="2.6" />
      )}
      {look === 'girl' && <path d="M19-59.5 25-52" stroke="#ffd45c" strokeWidth="2.6" />}
      <circle cx="26" cy="-59.5" r="4.4" fill="url(#pirate-skin)" />
    </>
  );
}

function KidRest({ look }: { look: KidLook }) {
  return (
    <>
      <path d="M-9-46-19-35" stroke={SLEEVE[look]} strokeWidth="7.5" strokeLinecap="round" />
      {look === 'girl' ? (
        <g transform="translate(-21 -31) rotate(-24)">
          <path d="M-5-14H5V14H-5z" fill="#fbe7bd" stroke="#b98a4a" />
          <ellipse cy="-14" rx="5" ry="2.2" fill="#e9c888" stroke="#b98a4a" />
          <path d="M-5-2H5V2H-5z" fill="#e23b41" />
        </g>
      ) : (
        <path d="M-17-43-12-38" stroke={STRIPE[look]} strokeWidth="2.6" />
      )}
      <circle cx="-21" cy="-32" r="4.4" fill="url(#pirate-skin)" />
    </>
  );
}

/** Bé hải tặc đứng yên, gộp thành một hình: thủy thủ trên tàu. */
export function KidStill({ look, x, y, s }: { look: KidLook; x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <KidArm look={look} />
      <KidBody look={look} />
      <KidRest look={look} />
      <KidFace look={look} />
      <KidEyes look={look} />
      <KidHat look={look} />
    </g>
  );
}

function Kid({ look }: { look: KidLook }) {
  const box = KID_BOX;
  return (
    <>
      <Piece box={box} pivot={[9, -46]} className="theme-rock pirate-arm">
        <KidArm look={look} />
      </Piece>
      <Piece box={box}>
        <ellipse cy="0" rx="19" ry="3.5" fill="#5b3413" opacity="0.25" />
        <KidBody look={look} />
        <KidRest look={look} />
      </Piece>
      <PieceGroup box={box} pivot={[0, -52]} className="theme-rock pirate-head">
        <Piece box={box}>
          <KidFace look={look} />
        </Piece>
        <Piece box={box} pivot={[0, -64]} className="pirate-blink">
          <KidEyes look={look} />
        </Piece>
        <Piece box={box}>
          <KidHat look={look} />
        </Piece>
      </PieceGroup>
    </>
  );
}

export function PlacedKid({ look, ...props }: ActorProps & { look: KidLook }) {
  return (
    <Place {...props} box={KID_BOX} className={`theme-rock pirate-body ${props.className ?? ''}`}>
      <Kid look={look} />
    </Place>
  );
}

const CAPTAIN_BOX: Box = [-66, -150, 132, 154];

/** Thuyền trưởng râu cam: mũ lớn, tay móc sắt, chân gỗ, vẹt đậu trên vai. */
function Captain() {
  const box = CAPTAIN_BOX;
  return (
    <>
      <Piece box={box}>
        <ellipse cy="1" rx="32" ry="4.5" fill="#5b3413" opacity="0.25" />
        <path d="M-17-24H-3V-8H-16z" fill="#fff6ea" />
        <path d="M-19-14H-2V0H-24Q-26-6-18-7z" fill="#54301a" />
        <path d="M-20-15H-1V-10H-20z" fill="#7a4522" />
        <path d="M6-24H16L13-12H9z" fill="#fff6ea" />
        <path d="M8-14H14L12.5 0H9.5z" fill="url(#pirate-wood-light)" />
        <path d="M6-17H16V-13H6z" fill="#7a4522" />
      </Piece>
      <Piece box={box} pivot={[20, -62]} className="theme-rock pirate-hook">
        <path
          d="M20-63Q36-62 42-76"
          fill="none"
          stroke="#c92f3a"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path d="M35-74 48-80" stroke="url(#pirate-gold)" strokeWidth="5" strokeLinecap="round" />
        <path d="M39-81 46-84 49-79 42-76z" fill="#3b4458" />
        <path
          d="M44-83Q42-94 50-97 59-98 58-90 56-86 52-88"
          fill="none"
          stroke="#aebccd"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
      </Piece>
      <Piece box={box}>
        <path
          d="M-22-68Q-34-44-31-14-16-6 0-7T31-14Q34-44 22-68 0-76-22-68z"
          fill="url(#pirate-red)"
        />
        <path d="M-11-70Q-17-40-13-8 0-6 13-8 17-40 11-70z" fill="#fff6ea" />
        <path d="M-12-46H12M-14-38H14M-14.5-16H14.5" stroke="#2f7fc4" strokeWidth="3" />
        <path d="M-32-33Q0-22 32-33V-23Q0-12-32-23z" fill="#54301a" />
        <path d="M-7-30H7V-16H-7z" fill="url(#pirate-gold)" stroke="#a8670c" strokeWidth="1.2" />
        <path d="M-3.5-26.5H3.5V-19.5H-3.5z" fill="#54301a" />
        <path
          d="M-11-70Q-18-44-15-28M11-70Q18-44 15-28M-14-19-13-8M14-19 13-8M-31-14Q-22-9-13-8M31-14Q22-9 13-8"
          fill="none"
          stroke="url(#pirate-gold)"
          strokeWidth="2.6"
        />
        <path
          d="M-22-58Q-40-50-33-36"
          fill="none"
          stroke="#c92f3a"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path d="M-39-39-28-35" stroke="url(#pirate-gold)" strokeWidth="5" strokeLinecap="round" />
        <circle cx="-31" cy="-30" r="5.8" fill="url(#pirate-skin)" />
        <path d="M-34-71h16l3 7-22 1z" fill="url(#pirate-gold)" />
        <path d="M34-71H18l-3 7 22 1z" fill="url(#pirate-gold)" />
      </Piece>
      <PieceGroup box={box} pivot={[0, -70]} className="theme-rock pirate-head">
        <Piece box={box}>
          <circle cx="-25" cy="-92" r="5" fill="url(#pirate-skin)" />
          <circle cx="25" cy="-92" r="5" fill="url(#pirate-skin)" />
          <circle cx="-26" cy="-86" r="3" fill="none" stroke="#f3b22c" strokeWidth="1.8" />
          <circle cy="-95" r="25" fill="url(#pirate-skin)" />
          <path
            d="M-25-97Q-30-74-22-64-20-56-13-57-9-48 0-50 9-48 13-57 20-56 22-64 30-74 25-97 20-86 12-85 6-84 0-86-6-84-12-85-20-86-25-97z"
            fill="url(#pirate-beard)"
          />
          <path
            d="M-18-74Q-16-65-10-63M18-74Q16-65 10-63M-5-65Q-3-57 0-56M5-66Q4-59 1-56"
            fill="none"
            stroke="#a8431a"
            strokeWidth="1.7"
            strokeLinecap="round"
            opacity="0.7"
          />
          <path d="M-9-77Q0-64 9-77z" fill="#8f1f30" />
          <path d="M-7.5-76.7H7.5L6-73.7H-6z" fill="#fff" />
          <path
            d="M0-84Q-5-77-13-78-19-79-20-84-15-82-12-85-6-89 0-84 6-89 12-85 15-82 20-84 19-79 13-78 5-77 0-84z"
            fill="#f7a758"
            stroke="#c65a24"
            strokeWidth="0.9"
          />
          <circle cx="-15" cy="-89" r="4.2" fill="#ff8f86" opacity="0.55" />
          <circle cx="15" cy="-89" r="4.2" fill="#ff8f86" opacity="0.55" />
          <ellipse cy="-90" rx="5.5" ry="4.6" fill="#f39a78" />
        </Piece>
        <Piece box={box} pivot={[0, -97]} className="pirate-blink">
          <ellipse cx="9" cy="-97" rx="3.2" ry="3.9" fill="#2b1820" />
          <circle cx="7.9" cy="-98.5" r="1.3" fill="#fff" />
        </Piece>
        <Piece box={box}>
          <path d="M-26-104 20-109" stroke="#2b1820" strokeWidth="2" />
          <path d="M-16-105H-3Q-2-92-9.5-92T-16-105z" fill="#2b1820" />
          <path
            d="M5-104q4-3 8-1"
            stroke="#b85a26"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          <g transform="translate(0 7) scale(1.56)">
            <CaptainHat fill="#33283f" feather="#4fd0c0" />
          </g>
        </Piece>
      </PieceGroup>
    </>
  );
}

export function PlacedCaptain(props: ActorProps) {
  return (
    <Place
      {...props}
      box={CAPTAIN_BOX}
      className={`theme-rock pirate-body ${props.className ?? ''}`}
    >
      <Captain />
    </Place>
  );
}

const PARROT_BOX: Box = [-30, -56, 60, 80];

/** Con vẹt quay mặt sang phải, chân bám ở gốc; đầu gật gù, cánh vỗ. */
export function PlacedParrot(props: ActorProps) {
  const box = PARROT_BOX;
  return (
    <Place {...props} box={box} className={props.className}>
      <Piece box={box}>
        <path d="M-7-10Q-16 6-15 22L-9 17-7 23Q-2 8 2-6z" fill="#2f7fc4" />
        <path d="M-5-8Q-11 6-9 18L-4 12Q0 2 2-6z" fill="#ffd23a" />
        <path d="M-10-28Q-12-6 0-2 12-4 13-20 12-36 2-38-8-38-10-28z" fill="url(#pirate-parrot)" />
        <path d="M4-34Q14-22 8-6 0-6 0-18T4-34z" fill="#ffb14d" opacity="0.75" />
        <path
          d="M-1-3v5M4-3v5M-3 2h4M2 2h5"
          stroke="#5b4a52"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </Piece>
      <Piece box={box} pivot={[-2, -28]} className="pirate-wing">
        <path d="M0-30Q-12-28-14-12-13-4-9 0-8-4-6-5-5 0-2 0 6-12 0-30z" fill="#2f7fc4" />
        <path d="M0-30Q-12-28-13-16-4-14 3-19 3-25 0-30z" fill="#ffd23a" />
        <path d="M0-30Q-10-29-11-23-4-20 2-24z" fill="#e23b41" />
      </Piece>
      <Piece box={box} pivot={[2, -34]} className="theme-rock pirate-nod">
        <path d="M-2-51Q-10-55-13-51-8-50-6-46zM0-52Q-5-60-11-59-6-54-5-49z" fill="#ffd23a" />
        <circle cx="3" cy="-42" r="11" fill="url(#pirate-parrot)" />
        <path d="M4-50Q15-50 14-40 10-34 4-38z" fill="#fff6ea" />
        <path d="M12-46Q23-46 21-33 17-36 12-36z" fill="#3b3442" />
        <path d="M12-37 18-35.5Q16-32 11-34z" fill="#6b5f72" />
        <circle cx="8" cy="-43.5" r="2.4" fill="#2b1820" />
        <circle cx="7.3" cy="-44.3" r="0.9" fill="#fff" />
      </Piece>
    </Place>
  );
}

const CRAB_BOX: Box = [-34, -44, 68, 48];

/** Con cua bò ngang, hai càng kẹp kẹp. */
export function PlacedCrab(props: ActorProps) {
  const box = CRAB_BOX;
  const claw = (side: 1 | -1) => (
    <Piece
      box={box}
      pivot={[side * 15, -14]}
      className={`theme-rock ${side > 0 ? 'pirate-claw' : 'pirate-claw-left'}`}
    >
      <g transform={side < 0 ? 'scale(-1 1)' : undefined}>
        <path
          d="M14-13Q23-14 23-22"
          fill="none"
          stroke="#d93a35"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M22-20Q13-28 17-37 20-41 23-40 21-34 25-31 27-34 27-40 34-36 32-28 29-20 22-20z"
          fill="url(#pirate-crab)"
        />
      </g>
    </Piece>
  );
  return (
    <Place {...props} box={box} className={props.className}>
      <div className="pirate-crab absolute inset-0">
        <Piece box={box}>
          <ellipse cy="1" rx="22" ry="3" fill="#5b3413" opacity="0.25" />
          <path
            d="M-14-8-22-9-25 0M-12-5-18-4-19 1M14-8 22-9 25 0M12-5 18-4 19 1"
            fill="none"
            stroke="#c42f30"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M-6-20V-28M6-20V-28" stroke="#d93a35" strokeWidth="2.6" />
        </Piece>
        {claw(-1)}
        {claw(1)}
        <Piece box={box}>
          <path d="M-19-12Q-17-23 0-23T19-12Q15-2 0-2T-19-12z" fill="url(#pirate-crab)" />
          <circle cx="-6" cy="-29" r="4.2" fill="#fff" />
          <circle cx="6" cy="-29" r="4.2" fill="#fff" />
          <circle cx="-5" cy="-28.7" r="2.1" fill="#2b1820" />
          <circle cx="7" cy="-28.7" r="2.1" fill="#2b1820" />
          <path d="M-5-11q5 6 10 0z" fill="#8f1f30" />
          <circle cx="-11" cy="-11" r="2.4" fill="#ffc2a0" opacity="0.8" />
          <circle cx="11" cy="-11" r="2.4" fill="#ffc2a0" opacity="0.8" />
        </Piece>
      </div>
    </Place>
  );
}

const OCTOPUS_BOX: Box = [-100, -130, 200, 170];

/** Vòi bạch tuộc trồi lên từ (x, 20), ngọn cong ra ngoài. */
const TENTACLES = [
  { x: -66, s: 0.94, flip: true, back: true },
  { x: 66, s: 0.94, flip: false, back: true },
  { x: -40, s: 0.62, flip: true, back: false },
  { x: 40, s: 0.62, flip: false, back: false },
] as const;

function Tentacle({ x, s, flip, back }: (typeof TENTACLES)[number]) {
  return (
    <Piece
      box={OCTOPUS_BOX}
      pivot={[x, 26]}
      className={`theme-rock ${flip ? 'pirate-tentacle-left' : 'pirate-tentacle'}`}
      delay={back ? -1.3 : 0}
    >
      <g transform={`translate(${x} 30) scale(${flip ? -s : s} ${s})`}>
        <path
          d="M-13 6Q-16-34 0-62 8-78 2-92-3-102-12-98-19-93-13-87-9-84-8-89-19-84-21-95-20-108-7-109 12-108 17-88 20-72 14-54 6-30 13 6z"
          fill="url(#pirate-octopus)"
        />
        {[
          [-6, -8, 3.6],
          [-5.5, -22, 3.3],
          [-2.5, -36, 3],
          [2.5, -49, 2.7],
          [7, -62, 2.4],
          [8.5, -75, 2.1],
        ].map(([cx, cy, r]) => (
          <circle
            key={cy}
            cx={cx}
            cy={cy}
            r={r}
            fill="#ffd9f3"
            stroke="#a45fd8"
            strokeWidth="0.8"
          />
        ))}
      </g>
    </Piece>
  );
}

/** Bạch tuộc ngoi lên vẫy vòi; phần dưới y = 20 chìm trong sóng. */
export function PlacedOctopus(props: ActorProps) {
  const box = OCTOPUS_BOX;
  return (
    <Place {...props} box={box} className={props.className}>
      <div className="pirate-rise absolute inset-0">
        {TENTACLES.filter((t) => t.back).map((t) => (
          <Tentacle key={t.x} {...t} />
        ))}
        <PieceGroup box={box} pivot={[0, 20]} className="theme-rock pirate-bob">
          <Piece box={box}>
            <path
              d="M-38 34Q-30 6-34-8-50-28-46-58-40-96 0-96T46-58Q50-28 34-8 30 6 38 34z"
              fill="url(#pirate-octopus)"
            />
            <path d="M-30-72Q-24-86-10-89-16-80-22-66-28-62-30-72z" fill="#fff" opacity="0.45" />
            <circle cx="-28" cy="-28" r="6.5" fill="#ff8fc4" opacity="0.65" />
            <circle cx="28" cy="-28" r="6.5" fill="#ff8fc4" opacity="0.65" />
            <circle cx="-16" cy="-40" r="12.5" fill="#fff" />
            <circle cx="16" cy="-40" r="12.5" fill="#fff" />
            <path d="M-11-24Q0-8 11-24z" fill="#7a1f58" />
            <path d="M-6-18Q0-13 6-18 0-21-6-18z" fill="#ff8fa8" />
          </Piece>
          <Piece box={box} pivot={[0, -40]} className="pirate-blink">
            <circle cx="-13.5" cy="-39" r="7" fill="#2b1838" />
            <circle cx="18.5" cy="-39" r="7" fill="#2b1838" />
            <circle cx="-16" cy="-42" r="2.6" fill="#fff" />
            <circle cx="16" cy="-42" r="2.6" fill="#fff" />
          </Piece>
          <Piece box={box}>
            <g transform="translate(4 4) rotate(7) scale(1.15)">
              <CaptainHat fill="#33283f" feather="#ffd23a" />
            </g>
          </Piece>
        </PieceGroup>
        {TENTACLES.filter((t) => !t.back).map((t) => (
          <Tentacle key={t.x} {...t} />
        ))}
      </div>
    </Place>
  );
}

const DOLPHIN_BOX: Box = [-46, -30, 92, 60];

/** Cá heo quay mặt sang phải, thân cong; tâm ở gốc. */
function Dolphin() {
  const box = DOLPHIN_BOX;
  return (
    <Piece box={box}>
      <path d="M-4-19Q-2-32-14-34-12-26-20-17z" fill="#4f74b4" />
      <path d="M-34 6Q-46 0-52 6-46 9-44 13-48 20-44 25-36 20-31 11z" fill="#4f74b4" />
      <path
        d="M-38 10Q-28-14-4-19 18-22 30-8 34-7 44-3 47 0 43 2 34 4 28 5 10 4-6 1-24 0-34 14z"
        fill="url(#pirate-dolphin)"
      />
      <path d="M43 2Q34 4 28 5 10 4-6 1-16 0-24 5-8-8 14-3 28 1 43 2z" fill="url(#pirate-belly)" />
      <path d="M4 0Q2 12-8 15-8 8-6 0z" fill="#4f74b4" />
      <circle cx="24" cy="-7" r="2.3" fill="#1d2b45" />
      <circle cx="23.3" cy="-7.8" r="0.8" fill="#fff" />
      <path d="M30-1q5 0 8-1.5" stroke="#2b6b9c" strokeWidth="1.2" fill="none" />
    </Piece>
  );
}

const LEAP_BOX: Box = [-90, -90, 180, 180];

/** Cá heo nhảy vòng cung quanh gốc; nửa dưới của vòng chìm dưới sóng. */
export function PlacedDolphin(props: ActorProps) {
  const box = LEAP_BOX;
  return (
    <Place {...props} box={box} className={props.className}>
      <PieceGroup box={box} pivot={[0, 0]} className="pirate-leap" delay={props.delay}>
        <Place scene={box} box={DOLPHIN_BOX} x={0} y={-68} s={0.8}>
          <Dolphin />
        </Place>
      </PieceGroup>
    </Place>
  );
}

const WHALE_BOX: Box = [-90, -110, 180, 130];

/** Cá voi nổi trên mặt nước, phun nước theo nhịp; phần dưới y = 0 chìm. */
export function PlacedWhale(props: ActorProps) {
  const box = WHALE_BOX;
  return (
    <Place {...props} box={box} className={props.className}>
      <PieceGroup box={box} pivot={[0, 10]} className="theme-rock pirate-bob">
        <Piece box={box} pivot={[26, -44]} className="pirate-spout">
          <path
            d="M23-46Q24-70 12-78 0-80-3-68M29-46Q28-72 40-80 52-82 55-70M26-46V-82"
            fill="none"
            stroke="#d8f4ff"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <circle cx="-6" cy="-60" r="3" fill="#d8f4ff" />
          <circle cx="58" cy="-62" r="3" fill="#d8f4ff" />
        </Piece>
        <Piece box={box} pivot={[-54, 0]} className="theme-rock pirate-fluke">
          <path
            d="M-50 6Q-66-10-66-30-84-32-88-46-74-50-64-40-60-52-46-54-44-40-56-31-54-14-36-4z"
            fill="#3f6fc0"
          />
        </Piece>
        <Piece box={box}>
          <path
            d="M-56 18Q-50-14-20-34 10-52 44-42 78-30 80 0 80 12 74 18z"
            fill="url(#pirate-whale)"
          />
          <path d="M80 0Q80 12 74 18H4Q24 0 80 0z" fill="url(#pirate-belly)" />
          <path d="M24 10 28 18M38 6 42 18M54 4 57 18" stroke="#9cc3dd" strokeWidth="1.8" />
          <path
            d="M80-2Q60 0 50-8"
            stroke="#24478c"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
          <circle cx="50" cy="-17" r="4.2" fill="#16264a" />
          <circle cx="48.6" cy="-18.6" r="1.5" fill="#fff" />
          <circle cx="42" cy="-6" r="4" fill="#ff9fb8" opacity="0.6" />
          <path
            d="M-10-34Q8-44 30-42"
            stroke="#a9d0ff"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            opacity="0.7"
          />
        </Piece>
      </PieceGroup>
    </Place>
  );
}

const GULL_BOX: Box = [-24, -20, 48, 36];

/** Hải âu, hai cánh vỗ. */
export function Gull({ delay }: { delay: number }) {
  const box = GULL_BOX;
  return (
    <>
      <Piece box={box} pivot={[0, 0]} className="theme-beat pirate-flap" delay={delay}>
        <path d="M7 0Q5-11-5-15-14-18-22-14-13-9-8 1z" fill="#a9bccb" />
        <path d="M-22-14Q-14-18-8-16.2-11-13-13-8.8-17-12-22-14z" fill="#3b4a5e" />
      </Piece>
      <Piece box={box}>
        <path d="M-9 0-21 1-13 5Q4 9 15 1 11-5 5-4-3-4-9 0z" fill="#fff" />
        <path d="M-8 4Q4 8 14 2 6 4-8 4z" fill="#c9d8e2" />
        <path d="M14-3 22 0 14 2z" fill="#f5a623" />
        <circle cx="11" cy="-1.5" r="1.2" fill="#22303f" />
      </Piece>
      <Piece box={box} pivot={[1, 1]} className="theme-beat pirate-flap" delay={delay}>
        <path d="M10 1Q9-11-1-15.5-10-18.5-18-15-9-9-6 2z" fill="#e6eef4" />
        <path d="M-18-15Q-10-18.5-4-16.6-7-13-9-8.8-13-12.5-18-15z" fill="#3b4a5e" />
      </Piece>
    </>
  );
}
