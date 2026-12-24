import { type ActorProps, type Box, Piece, PieceGroup, Place } from './rig';
import { LiXi } from './tet-art';

/** Nhân vật của theme Tết, đứng trên gốc (0, 0); màu chuyển lấy từ `ArtDefs` của tet-art.tsx. */

const KID_BOX: Box = [-36, -98, 72, 102];

type KidLook = 'girl' | 'boy' | 'drummer';

const COATS: Record<KidLook, { coat: string; trim: string; arm: string }> = {
  girl: { coat: 'url(#tet-red)', trim: '#ffd45c', arm: '#de2f3a' },
  boy: { coat: 'url(#tet-blue)', trim: '#ffd45c', arm: '#3f8bd0' },
  drummer: { coat: 'url(#tet-gold)', trim: '#e02a35', arm: '#f3ae27' },
};

function KidBody({ look }: { look: KidLook }) {
  const { coat, trim } = COATS[look];
  return (
    <>
      <path d="M-10-18h9.5l-.5 15h-8zM.5-18H10l-1 15H1z" fill="#fff6ea" />
      <path d="M-11-3.5h10V0h-11q-1-3 1-3.5zM1-3.5h10q2 .5 1 3.5H1z" fill="#b51d2c" />
      <path
        d="M-10-51Q0-55 10-51 12-34 17-12 9-8 2-10L0-26-2-10Q-9-8-17-12-12-34-10-51z"
        fill={coat}
      />
      <path d="M0-26 2-10Q9-8 17-12L15.5-19Q8-15 1-17z" fill="#000" opacity="0.12" />
      <path
        d="M-17-12Q-9-8-2-10M17-12Q9-8 2-10"
        fill="none"
        stroke={trim}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path d="M1-51Q8-44 9-31" fill="none" stroke={trim} strokeWidth="1.3" />
      <path d="M-5.5-53.5h11v4.5h-11z" fill={trim} />
      <use href="#tet-mai" transform="translate(-5 -33) scale(0.42)" />
      <use href="#tet-mai" transform="translate(8 -20) scale(0.34)" />
    </>
  );
}

function KidHead({ look }: { look: KidLook }) {
  const box = KID_BOX;
  return (
    <>
      <Piece box={box}>
        {look === 'girl' && (
          <>
            <circle cx="-15" cy="-81" r="7" fill="#2f1c22" />
            <circle cx="15" cy="-81" r="7" fill="#2f1c22" />
            <path d="M-20-75q5 3 9-1M20-75q-5 3-9-1" stroke="#ff5a52" strokeWidth="3" fill="none" />
          </>
        )}
        <circle cy="-68" r="17.5" fill="#2f1c22" />
        <circle cx="-16" cy="-64" r="3.5" fill="url(#tet-skin)" />
        <circle cx="16" cy="-64" r="3.5" fill="url(#tet-skin)" />
        <circle cy="-65" r="15.5" fill="url(#tet-skin)" />
        <path
          d={
            look === 'girl'
              ? 'M-16-67Q-15-84 0-84T16-67Q11-70 8-75 0-69-8-75-11-70-16-67z'
              : 'M-16-67Q-15-83 0-83T16-67Q13-73 0-74-13-73-16-67z'
          }
          fill="#2f1c22"
        />
        {look === 'girl' && (
          <path
            d="M-16-73Q0-93 16-73"
            fill="none"
            stroke="url(#tet-gold)"
            strokeWidth="6"
            strokeLinecap="round"
          />
        )}
        {look === 'boy' && (
          <>
            <path d="M-17-72Q-18-88 0-89T17-72Q0-82-17-72z" fill="#2766ac" />
            <path
              d="M-16.5-74Q0-88 16.5-74M-15-79Q0-91 15-79"
              fill="none"
              stroke="#8ccbf5"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </>
        )}
        {look === 'drummer' && (
          <>
            <path d="M-16.5-73Q0-81 16.5-73" stroke="#e02a35" strokeWidth="5" fill="none" />
            <path d="M15-73l9-3-4 5 5 4-10-3z" fill="#e02a35" />
          </>
        )}
        <circle cx="-9" cy="-59.5" r="3" fill="#ff8f86" opacity="0.65" />
        <circle cx="9" cy="-59.5" r="3" fill="#ff8f86" opacity="0.65" />
        <path d="M-4.5-59q4.5 7.5 9 0z" fill="#a8243a" />
        <path d="M-2.5-56q2.5 1.8 5 0-2.5-2-5 0z" fill="#ff8a94" />
      </Piece>
      <Piece box={box} pivot={[0, -65]} className="tet-blink">
        <circle cx="-6" cy="-65" r="2.4" fill="#2b1820" />
        <circle cx="6" cy="-65" r="2.4" fill="#2b1820" />
        <circle cx="-6.8" cy="-66" r="0.9" fill="#fff" />
        <circle cx="5.2" cy="-66" r="0.9" fill="#fff" />
      </Piece>
    </>
  );
}

/** Bé mặc áo dài: một tay cầm lì xì, một tay vẫy. */
function Kid({ look }: { look: 'girl' | 'boy' }) {
  const box = KID_BOX;
  const sleeve = { stroke: COATS[look].arm, strokeWidth: 7.5, strokeLinecap: 'round' } as const;
  return (
    <>
      <Piece box={box} pivot={[9, -46]} className="theme-rock tet-wave">
        <path d="M9-46 22-58" {...sleeve} />
        <circle cx="25.5" cy="-61.5" r="4.3" fill="url(#tet-skin)" />
      </Piece>
      <Piece box={box}>
        <ellipse cy="0" rx="19" ry="3.5" fill="#2a0610" opacity="0.28" />
        <KidBody look={look} />
        <path d="M-9-46-18-35" {...sleeve} />
        <LiXi x={-22} y={-20} s={0.72} turn={-12} />
        <circle cx="-19" cy="-31" r="4.2" fill="url(#tet-skin)" />
      </Piece>
      <PieceGroup box={box} pivot={[0, -52]} className="theme-rock tet-head">
        <KidHead look={look} />
      </PieceGroup>
    </>
  );
}

const DRUM_BOX: Box = [-44, -116, 88, 120];

/** Bé đánh trống: hai dùi thay nhau nện xuống mặt trống. */
function Drummer() {
  const box = DRUM_BOX;
  const lift = 'translate(0 -16)';
  const stick = (side: 1 | -1) => (
    <Piece
      box={box}
      pivot={[side * 9, -62]}
      className={`theme-beat ${side > 0 ? 'tet-stick' : 'tet-stick tet-stick-left'}`}
    >
      <path
        d={`M${side * 25}-50 ${side * 8}-38`}
        stroke="#a5623a"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx={side * 7} cy="-37.5" r="3.2" fill="#ffe27a" />
      <path
        d={`M${side * 9}-62 ${side * 23}-52`}
        stroke={COATS.drummer.arm}
        strokeWidth="7.5"
        strokeLinecap="round"
      />
      <circle cx={side * 25.5} cy="-50" r="4.3" fill="url(#tet-skin)" />
    </Piece>
  );
  return (
    <>
      <Piece box={box}>
        <ellipse cy="1" rx="34" ry="4.5" fill="#2a0610" opacity="0.28" />
        <g transform={lift}>
          <KidBody look="drummer" />
        </g>
      </Piece>
      <PieceGroup box={box} pivot={[0, -68]} className="theme-rock tet-head">
        <Place scene={box} box={KID_BOX} x={0} y={-16}>
          <KidHead look="drummer" />
        </Place>
      </PieceGroup>
      <Piece box={box}>
        <path d="M-26 1l8-10h36l8 10h-9l-6-5h-22l-6 5z" fill="url(#tet-wood)" />
        <path d="M-27-34Q-34-18-25-5 0 3 25-5 34-18 27-34z" fill="url(#tet-red-side)" />
        <path
          d="M-28-28Q0-19 28-28M-26-7Q0 1 26-7"
          fill="none"
          stroke="url(#tet-gold)"
          strokeWidth="3"
        />
        <ellipse cy="-34" rx="27.5" ry="8" fill="url(#tet-gold)" />
        <ellipse cy="-34.5" rx="24" ry="6" fill="url(#tet-cream)" />
        <use href="#tet-mai" transform="translate(0 -13) scale(0.9)" />
      </Piece>
      {stick(-1)}
      {stick(1)}
    </>
  );
}

const DIA_BOX: Box = [-52, -122, 104, 126];

/** Ông Địa bụng phệ, mặt cười, tay phe phẩy quạt. */
function EarthGod() {
  const box = DIA_BOX;
  return (
    <>
      <Piece box={box}>
        <ellipse cy="1" rx="30" ry="4.5" fill="#2a0610" opacity="0.28" />
        <path d="M-17-18h14l-1 14h-12zM3-18h14l-1 14H4z" fill="#33304a" />
        <path d="M-20-4H-2V0h-20q-1-3 2-4zM2-4h18q3 1 2 4H2z" fill="#1f1826" />
      </Piece>
      <Piece box={box} pivot={[24, -52]} className="theme-rock tet-fan">
        <path d="M22-54 36-46" stroke="#f3a01f" strokeWidth="11" strokeLinecap="round" />
        <path d="M37-48 40-62" stroke="#8a5a34" strokeWidth="3.5" strokeLinecap="round" />
        <path
          d="M40-60Q24-68 26-84 30-98 42-98T57-83Q56-67 40-60z"
          fill="url(#tet-cream)"
          stroke="#c8872f"
          strokeWidth="2"
        />
        <path d="M40-61 32-90M40-61 42-95M40-61 51-88" stroke="#c8872f" strokeWidth="1.3" />
        <circle cx="38.5" cy="-46" r="5.5" fill="url(#tet-skin)" />
      </Piece>
      <Piece box={box}>
        <path d="M-22-62Q-36-40-30-14 0-4 30-14 36-40 22-62 0-70-22-62z" fill="url(#tet-orange)" />
        <path d="M-9-64Q-20-40-14-16 0-10 14-16 20-40 9-64z" fill="url(#tet-skin)" />
        <circle cy="-34" r="16.5" fill="url(#tet-skin)" />
        <circle cx="0" cy="-29" r="1.6" fill="#c9785c" />
        <path d="M-31-22Q0-8 31-22l-1 8Q0-1-30-14z" fill="url(#tet-red-side)" />
        <path d="M8-14l3 13 6-2-3-13z" fill="#ff5a52" />
        <path
          d="M-10-63Q-22-40-16-18M10-63Q22-40 16-18"
          stroke="#ffe27a"
          strokeWidth="2.2"
          fill="none"
        />
        <path
          d="M-23-54Q-38-46-27-34"
          fill="none"
          stroke="#f3a01f"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <circle cx="-22" cy="-33" r="5.5" fill="url(#tet-skin)" />
      </Piece>
      <PieceGroup box={box} pivot={[0, -62]} className="theme-rock tet-head">
        <Piece box={box}>
          <circle cy="-115" r="5.5" fill="#33232c" />
          <path d="M-4-110h8v4h-8z" fill="#ff5a52" />
          <circle cx="-27" cy="-84" r="6.5" fill="url(#tet-mask)" />
          <circle cx="27" cy="-84" r="6.5" fill="url(#tet-mask)" />
          <ellipse cy="-86" rx="27" ry="24" fill="url(#tet-mask)" />
          <path d="M-26-92Q-24-108 0-110T26-92Q18-101 0-102T-26-92z" fill="#33232c" />
          <circle cx="-16" cy="-80" r="6.5" fill="#f4545c" opacity="0.6" />
          <circle cx="16" cy="-80" r="6.5" fill="#f4545c" opacity="0.6" />
          <path
            d="M-15-90q5-6 10 0M5-90q5-6 10 0"
            fill="none"
            stroke="#33232c"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M-16-97q5-4 10-1M6-98q5-3 10 1"
            fill="none"
            stroke="#33232c"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <ellipse cy="-84" rx="4.5" ry="3.6" fill="#ee7a6c" />
          <path d="M-15-78Q0-60 15-78 0-73-15-78z" fill="#8f1226" />
          <path d="M-12-76.5Q0-72.5 12-76.5 10-73 0-71.5-10-73-12-76.5z" fill="#fff" />
          <circle cy="-97" r="2" fill="#e02a35" />
        </Piece>
      </PieceGroup>
    </>
  );
}

export function PlacedGirl(props: ActorProps) {
  return (
    <Place {...props} box={KID_BOX} className={`theme-rock tet-body ${props.className ?? ''}`}>
      <Kid look="girl" />
    </Place>
  );
}

export function PlacedBoy(props: ActorProps) {
  return (
    <Place {...props} box={KID_BOX} className={`theme-rock tet-body ${props.className ?? ''}`}>
      <Kid look="boy" />
    </Place>
  );
}

export function PlacedDrummer(props: ActorProps) {
  return (
    <Place {...props} box={DRUM_BOX} className={props.className}>
      <Drummer />
    </Place>
  );
}

export function PlacedEarthGod(props: ActorProps) {
  return (
    <Place {...props} box={DIA_BOX} className={`theme-rock tet-body ${props.className ?? ''}`}>
      <EarthGod />
    </Place>
  );
}

const SWALLOW_BOX: Box = [-20, -16, 40, 30];

/** Chim én, hai cánh vỗ. */
export function Swallow({ delay }: { delay: number }) {
  const box = SWALLOW_BOX;
  return (
    <>
      <Piece box={box} pivot={[0, 0]} className="theme-beat tet-flap" delay={delay}>
        <path d="M4 0Q2-12-12-15-6-6-6 1z" fill="#33415f" />
      </Piece>
      <Piece box={box}>
        <path d="M-6 0-19-5-12 1-20 6-5 4Q8 7 15 0q3 0 5-1-3-1-5-3-9-5-21 4z" fill="#2b3754" />
        <path d="M-4 3Q8 5 14 0 10 5 4 5z" fill="#fff" />
        <circle cx="13" cy="-1" r="2.2" fill="#d8453a" />
        <circle cx="12.5" cy="-2.5" r="0.9" fill="#fff" />
      </Piece>
      <Piece box={box} pivot={[2, 1]} className="theme-beat tet-flap" delay={delay}>
        <path d="M6 1Q6-12-6-15-3-7-6 2z" fill="#46587f" />
      </Piece>
    </>
  );
}
