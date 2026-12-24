import type { ReactNode } from 'react';
import { type Box, Piece } from './rig';
import { KidStill } from './pirate-actors';
import { Skull } from './pirate-art';

/** Tàu cướp biển và khinh khí cầu của theme Hải tặc, quay mũi sang phải. */

const HULL =
  'M-124-76Q-118-32-102 4-94 22-80 30H80Q110 16 124-26 129-46 142-60 118-44 84-42H-46Q-60-42-62-76z';
const RATLINES = 'M-30-42-3-150M30-42 3-150M-24-66H24M-18-90H18M-12-114H12';

/** Lỗ pháo có nắp mở lên. */
function GunPort({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} -17)`}>
      <path d="M-9-14H9V-7H-9z" fill="url(#pirate-red)" stroke="#8a1f2c" />
      <path d="M-8.5-7H8.5V8H-8.5z" fill="#2f1a10" stroke="url(#pirate-gold)" strokeWidth="1.8" />
      <circle r="6" fill="url(#pirate-iron)" />
      <circle r="3.2" fill="#171c28" />
    </g>
  );
}

function Hull() {
  return (
    <>
      <path
        d="M126-46 180-76"
        stroke="url(#pirate-wood-dark)"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path d={HULL} fill="url(#pirate-wood)" />
      <path d="M-109-14Q0-2 121-16 112 14 80 30H-80Q-98 22-109-14z" fill="url(#pirate-wood-dark)" />
      <path
        d="M-114-32Q0-22 126-33M-107-4Q0 8 118-6M-98 12Q0 20 106 9"
        fill="none"
        stroke="#4b2611"
        strokeWidth="1.6"
        opacity="0.55"
      />
      <path
        d="M-62-42H84Q118-44 142-60"
        fill="none"
        stroke="url(#pirate-red)"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path d="M-62-38H84Q116-40 138-54" fill="none" stroke="url(#pirate-gold)" strokeWidth="2.4" />
      <path d="M-120-58H-62V-42H-116z" fill="#6d3a1c" />
      {[-109, -91, -73].map((x) => (
        <path
          key={x}
          d={`M${x - 5.5}-44V-51Q${x - 5.5}-56 ${x}-56T${x + 5.5}-51V-44z`}
          fill="#ffe27a"
          stroke="url(#pirate-gold)"
          strokeWidth="1.8"
        />
      ))}
      <path d="M-128-76H-58" stroke="url(#pirate-red)" strokeWidth="7" strokeLinecap="round" />
      <path d="M-126-72H-60" stroke="url(#pirate-gold)" strokeWidth="2.4" />
      <path
        d="M-54-42V-53M-38-42V-53M-22-42V-53M-6-42V-53M10-42V-53M26-42V-53M42-42V-53M58-42V-53M74-42V-53M88-43V-54M-122-76V-86M-108-76V-86M-94-76V-86M-80-76V-86M-66-76V-86"
        stroke="#8a4d28"
        strokeWidth="3"
      />
      <path
        d="M-58-54H76Q94-54 108-60M-124-87H-62"
        fill="none"
        stroke="url(#pirate-wood-light)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {[-40, -8, 24, 56].map((x) => (
        <GunPort key={x} x={x} />
      ))}
      {/* Mũi tàu: đầu chim mạ vàng. */}
      <path
        d="M118-36Q136-38 144-56 148-68 158-68 166-68 167-60 160-61 158-56 154-40 138-30 126-24 118-24z"
        fill="url(#pirate-gold)"
        stroke="#b8730f"
        strokeWidth="1.4"
      />
      <circle cx="157" cy="-62" r="1.7" fill="#54301a" />
      <path d="M126-31Q136-34 143-45" fill="none" stroke="#b8730f" strokeWidth="1.6" />
      <path
        d="M96-16q7-6 12 0t10-2"
        fill="none"
        stroke="url(#pirate-gold)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </>
  );
}

function Masts() {
  return (
    <>
      <path d="M-75-76H-69V-204H-75zM79-42H85V-186H79z" fill="url(#pirate-trunk)" />
      <path d="M-4-42H4L3-262H-3z" fill="url(#pirate-trunk)" />
      <path
        d="M-72-202-126-86M-72-202 0-240 82-184 178-76M82-184 126-56"
        fill="none"
        stroke="#6d4a2c"
        strokeWidth="1.3"
        opacity="0.8"
      />
      <path d={RATLINES} fill="none" stroke="#6d4a2c" strokeWidth="1.2" opacity="0.7" />
    </>
  );
}

/** Cánh buồm vuông no gió: `w` là nửa bề ngang của xà trên, buồm phồng sang phải. */
function squareSail(x: number, top: number, w: number, h: number) {
  const [l, r, b] = [x - w, x + w, top + h];
  const swell = w * 0.42;
  /*
   * Các dải đỏ dọc, tính theo đúng mép buồm nên không cần clipPath: khuôn cắt trùng tên với bản nằm trong
   * phần tử đang ẩn thì trình duyệt bỏ qua.
   */
  const between = (from: number, to: number, f: number) => (from + (to - from) * f).toFixed(1);
  const bow = (from: number, control: number, to: number, f: number) =>
    ((1 - f) ** 2 * from + 2 * (1 - f) * f * control + f * f * to).toFixed(1);
  const seam = (f: number) => ({
    start: `${between(l, r, f)} ${bow(top, top + 5, top, f)}`,
    bend: `${between(l + swell * 0.9, r + swell, f)} ${top + h * 0.5}`,
    end: `${between(l - 3, r + 5, f)} ${bow(b, b + 12, b, f)}`,
  });
  const stripes = [0.02, 0.36, 0.7].map((f) => {
    const [left, right] = [seam(f), seam(f + 0.18)];
    return `M${left.start}Q${left.bend} ${left.end}L${right.end}Q${right.bend} ${right.start}z`;
  });
  return {
    stripes: stripes.join(''),
    cloth: `M${l} ${top}Q${x} ${top + 5} ${r} ${top}Q${r + swell} ${top + h * 0.5} ${r + 5} ${b}Q${x + 4} ${b + 12} ${l - 3} ${b}Q${l + swell * 0.9} ${top + h * 0.5} ${l} ${top}z`,
    shade: `M${r} ${top}Q${r + swell} ${top + h * 0.5} ${r + 5} ${b}Q${x + 4} ${b + 12} ${l - 3} ${b}L${l + 1} ${b - 8}Q${x + 6} ${b + 1} ${r - 4} ${b - 10}Q${r + swell - 12} ${top + h * 0.5} ${r - 6} ${top + 1}z`,
    yard: `M${l - 7} ${top - 1}Q${x} ${top + 4} ${r + 7} ${top - 1}`,
  };
}

const SAILS = {
  main: squareSail(0, -148, 47, 80),
  top: squareSail(0, -216, 35, 58),
  fore: squareSail(82, -130, 31, 66),
  foreTop: squareSail(82, -178, 23, 40),
};

function SquareSail({
  sail,
  striped = false,
  children,
}: {
  sail: (typeof SAILS)['main'];
  striped?: boolean;
  children?: ReactNode;
}) {
  return (
    <>
      <path d={sail.cloth} fill="url(#pirate-sail)" />
      {striped && <path d={sail.stripes} fill="#ec4a4c" />}
      <path d={sail.shade} fill="#9c6a3c" opacity="0.2" />
      {children}
      <path
        d={sail.yard}
        stroke="url(#pirate-wood-dark)"
        strokeWidth="5.5"
        strokeLinecap="round"
        fill="none"
      />
    </>
  );
}

const SHIP_BOX: Box = [-144, -286, 332, 320];

/** Tàu lớn; mặt nước ở y = 12. */
export function Ship() {
  const box = SHIP_BOX;
  return (
    <>
      <Piece box={box} pivot={[0, -262]} className="theme-rock pirate-flag">
        <path
          d="M2-284Q-16-292-32-284T-62-284L-56-268-62-254Q-46-262-32-254T2-256z"
          fill="#2b2436"
        />
        <Skull ink="#fff8ea" paper="#2b2436" x={-28} y={-270} s={0.62} />
      </Piece>
      <Piece box={box}>
        <Masts />
        <path d="M0-286a3.5 3.5 0 1 1 0 .1zM-1.5-284H1.5V-250H-1.5z" fill="url(#pirate-gold)" />
        <KidStill look="girl" x={-98} y={-74} s={0.66} />
        <KidStill look="sailor" x={0} y={-216} s={0.5} />
        <path d="M-15-236H15L10-219H-10z" fill="url(#pirate-wood)" stroke="#6b3a1c" />
        <path d="M-17-237H17" stroke="url(#pirate-gold)" strokeWidth="4" strokeLinecap="round" />
      </Piece>
      <Piece box={box} pivot={[-72, -160]} className="theme-rock pirate-sail">
        <path d="M-88-146-54-206Q-30-172-44-134-66-134-88-146z" fill="url(#pirate-red)" />
        <path
          d="M-54-206Q-30-172-44-134-56-134-66-137-42-158-54-206z"
          fill="#7d1226"
          opacity="0.28"
        />
        <path
          d="M-92-141-50-211"
          stroke="url(#pirate-wood-dark)"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </Piece>
      <Piece box={box} pivot={[82, -120]} className="theme-rock pirate-sail" delay={-1.2}>
        <SquareSail sail={SAILS.foreTop} striped />
        <SquareSail sail={SAILS.fore} striped />
      </Piece>
      <Piece box={box} pivot={[0, -148]} className="theme-rock pirate-sail" delay={-2.3}>
        <SquareSail sail={SAILS.top} />
        <SquareSail sail={SAILS.main}>
          <Skull ink="#3a2c44" paper="#fdf3df" x={10} y={-106} s={1.48} />
        </SquareSail>
      </Piece>
      <Piece box={box}>
        <Hull />
        <path d="M-126-76Q-136-84-134-96" fill="none" stroke="#54301a" strokeWidth="3" />
        <path
          d="M-140-112h12l2 14h-16z"
          fill="#ffe27a"
          stroke="url(#pirate-gold)"
          strokeWidth="2"
        />
        <path d="M-141-112-134-120-127-112z" fill="url(#pirate-gold)" />
      </Piece>
      <Piece box={box} pivot={[-134, -104]} className="pirate-glow">
        <circle cx="-134" cy="-104" r="22" fill="url(#pirate-halo)" />
      </Piece>
    </>
  );
}

const MINI_SHIP_BOX: Box = [-52, -64, 112, 74];

/** Tàu nhỏ trên header: ít chi tiết, nét to để vẫn rõ ở cỡ vài chục pixel. */
export function MiniShip() {
  const box = MINI_SHIP_BOX;
  return (
    <>
      <Piece box={box}>
        <path d="M-2-14V-62M28-14V-48M-26-20V-46" stroke="#a8713f" strokeWidth="2.6" />
        <path d="M44-18 60-28" stroke="#a8713f" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M-26-46-2-60 28-48 58-27" fill="none" stroke="#a8713f" strokeWidth="0.8" />
      </Piece>
      <Piece box={box} pivot={[-2, -62]} className="theme-rock pirate-flag">
        <path
          d="M-2-64Q-9-67-14-64T-24-64L-22-59-24-54Q-19-57-14-54T-2-54z"
          fill="#1c1626"
          stroke="#fff8ea"
          strokeWidth="0.7"
        />
        <circle cx="-13" cy="-59.5" r="2.6" fill="#fff8ea" />
      </Piece>
      <Piece box={box} pivot={[0, -34]} className="theme-rock pirate-sail">
        <path d="M-40-24-20-46Q-10-34-15-24-28-20-40-24z" fill="url(#pirate-red)" />
        <path
          d="M17-46Q28-44 39-46 47-32 41-19 29-15 16-19 23-32 17-46z"
          fill="url(#pirate-sail)"
        />
        <path
          d="M21-46h5q7 14 0 28l-6-1q8-14 1-27zM32-46h5q7 14 1 27l-6 1q7-14 0-28z"
          fill="#ec4a4c"
        />
        <path d="M-18-54Q-2-51 14-54 24-36 17-18-1-13-19-18-9-36-18-54z" fill="url(#pirate-sail)" />
        <Skull ink="#3a2c44" paper="#fdf3df" x={3} y={-35} s={0.66} />
      </Piece>
      <Piece box={box}>
        <path
          d="M-46-26Q-43-8-34 6H30Q42 0 47-12 49-20 55-25 44-16 32-15H-18Q-24-15-25-26z"
          fill="url(#pirate-wood)"
        />
        <path d="M-41-6Q0-1 45-7 40 2 30 6H-34z" fill="url(#pirate-wood-dark)" />
        <path
          d="M-24-15H32Q46-17 55-25M-47-26H-24"
          fill="none"
          stroke="url(#pirate-gold)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {[-14, 2, 18].map((x) => (
          <circle key={x} cx={x} cy="-7" r="3" fill="#2f1a10" stroke="#f0b030" strokeWidth="1.2" />
        ))}
        <circle cx="-36" cy="-18" r="3" fill="#ffe27a" />
      </Piece>
    </>
  );
}

const AIRSHIP_BOX: Box = [-130, -152, 260, 236];

/** Khinh khí cầu treo chiếc xuồng gỗ, chân vịt quay ở đuôi. */
export function Airship() {
  const box = AIRSHIP_BOX;
  return (
    <>
      <Piece box={box} pivot={[-104, -84]} className="theme-rock pirate-rudder">
        <path
          d="M-96-92Q-116-124-128-122-122-100-124-84-122-68-128-46-116-44-96-76z"
          fill="url(#pirate-navy)"
        />
        <path d="M-100-88-120-108M-102-84H-120M-100-80-120-60" stroke="#8fb4ee" strokeWidth="1.6" />
      </Piece>
      <Piece box={box}>
        <path
          d="M-54-36-40 24M-22-28-18 24M22-28 20 24M54-36 48 22"
          stroke="#8a6238"
          strokeWidth="2.2"
        />
        <path
          d="M-108-84Q-92-146 6-148 104-146 122-84 104-24 6-22-92-24-108-84z"
          fill="url(#pirate-balloon)"
        />
        <path
          d="M-108-84Q-86-140 6-148-30-136-50-84-30-32 6-22-86-28-108-84zM6-148Q26-134 30-84 26-34 6-22-14-34-18-84-14-134 6-148zM6-148Q98-140 122-84 98-28 6-22 58-34 78-84 58-134 6-148z"
          fill="url(#pirate-cream)"
        />
        <path
          d="M-91-53.2Q6-12 104-53.2 74.6-23.4 6-22-62.6-23.4-91-53.2z"
          fill="#7a1030"
          opacity="0.18"
        />
        <path
          d="M-84-112Q-50-140 4-142"
          stroke="#fff"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
          opacity="0.55"
        />
        <path d="M-108-84Q6-60 122-84" fill="none" stroke="url(#pirate-gold)" strokeWidth="4" />
        <circle
          cx="6"
          cy="-82"
          r="28"
          fill="#2b2436"
          stroke="url(#pirate-gold)"
          strokeWidth="3.5"
        />
        <Skull ink="#fff8ea" paper="#2b2436" x={6} y={-82} s={1.12} />
        <path d="M120-90q10 6 0 12z" fill="url(#pirate-gold)" />
        <KidStill look="sailor" x={26} y={48} s={0.72} />
        <KidStill look="girl" x={-16} y={48} s={0.72} />
      </Piece>
      <Piece box={box} pivot={[-72, 38]} className="theme-beat pirate-propeller">
        <path
          d="M-72 38Q-80 24-74 10-66 22-72 38-64 54-72 66-80 54-72 38z"
          fill="url(#pirate-gold)"
          stroke="#b8730f"
        />
      </Piece>
      <Piece box={box}>
        <path d="M-72 38H-56" stroke="#54301a" strokeWidth="4" strokeLinecap="round" />
        <path
          d="M-62 16Q-58 58-34 72H42Q66 62 76 14 58 26 38 26H-36Q-50 26-62 16z"
          fill="url(#pirate-wood)"
        />
        <path d="M-56 42Q6 50 70 42 60 66 42 72H-34Q-50 62-56 42z" fill="url(#pirate-wood-dark)" />
        <path
          d="M-62 16Q-50 26-36 26H38Q58 26 76 14"
          fill="none"
          stroke="url(#pirate-red)"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M-60 21Q-48 30-36 30H38Q58 30 73 20"
          fill="none"
          stroke="url(#pirate-gold)"
          strokeWidth="2.2"
        />
        {[-28, 4, 36].map((x) => (
          <circle
            key={x}
            cx={x}
            cy="46"
            r="6"
            fill="#ffe27a"
            stroke="url(#pirate-gold)"
            strokeWidth="2.4"
          />
        ))}
        <path d="M-46 76h12v8h-12zM36 76h12v8H36z" fill="#e8c78e" />
        <path d="M-40 60V76M42 60V76" stroke="#8a6238" strokeWidth="1.6" />
      </Piece>
    </>
  );
}
