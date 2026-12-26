import { type ActorProps, type Box, Gradient, Piece, Place } from './rig';

/** Cảnh vật của theme Hải tặc, tất cả tự vẽ; đứng trên gốc (0, 0). */

type Stops = readonly (readonly [offset: number, color: string, opacity?: number])[];

const VERTICAL: Record<string, Stops> = {
  wood: [
    [0, '#c98243'],
    [1, '#8a4a25'],
  ],
  'wood-dark': [
    [0, '#8a4d28'],
    [1, '#532b16'],
  ],
  'wood-light': [
    [0, '#e8b06c'],
    [1, '#b87740'],
  ],
  sail: [
    [0, '#fffdf6'],
    [1, '#f3dfbd'],
  ],
  red: [
    [0, '#ff6d59'],
    [1, '#cb2b38'],
  ],
  gold: [
    [0, '#ffec9c'],
    [1, '#efa51e'],
  ],
  navy: [
    [0, '#4a6fb8'],
    [1, '#263c70'],
  ],
  sand: [
    [0, '#ffefc4'],
    [1, '#e8b870'],
  ],
  leaf: [
    [0, '#8be06f'],
    [1, '#2f9a51'],
  ],
  'leaf-back': [
    [0, '#4fb45c'],
    [1, '#1d7446'],
  ],
  skin: [
    [0, '#ffe4c8'],
    [1, '#f8bd94'],
  ],
  beard: [
    [0, '#f59a4a'],
    [1, '#cf5a24'],
  ],
  iron: [
    [0, '#7d8aa0'],
    [1, '#3b4458'],
  ],
  whale: [
    [0, '#6ea6e8'],
    [1, '#2f5bab'],
  ],
  dolphin: [
    [0, '#a8c4ee'],
    [1, '#5578b8'],
  ],
  belly: [
    [0, '#ffffff'],
    [1, '#cfe9f5'],
  ],
  thatch: [
    [0, '#f3cf7c'],
    [1, '#c28a3c'],
  ],
};

const ACROSS: Record<string, Stops> = {
  trunk: [
    [0, '#c99560'],
    [0.5, '#a8713f'],
    [1, '#754620'],
  ],
  barrel: [
    [0, '#8f5128'],
    [0.35, '#d08e4e'],
    [1, '#74401f'],
  ],
  balloon: [
    [0, '#ff8a6d'],
    [0.45, '#ee4247'],
    [1, '#a81d3a'],
  ],
  cream: [
    [0, '#ffffff'],
    [0.45, '#ffeccb'],
    [1, '#dfb98a'],
  ],
};

const ROUND: Record<string, Stops> = {
  octopus: [
    [0, '#e2b0ff'],
    [0.5, '#ab6be6'],
    [1, '#6f35b5'],
  ],
  crab: [
    [0, '#ff9a6b'],
    [1, '#dd3a35'],
  ],
  parrot: [
    [0, '#ff7a5c'],
    [1, '#d22a3a'],
  ],
  coconut: [
    [0, '#a87049'],
    [1, '#55301a'],
  ],
};

/** Màu chuyển dùng chung; đặt một lần ở đầu mỗi nền, không đặt trong phần tử `display: none`. */
export function ArtDefs() {
  return (
    <svg className="absolute size-0">
      <defs>
        {Object.entries(VERTICAL).map(([id, stops]) => (
          <Gradient key={id} id={`pirate-${id}`} stops={stops} />
        ))}
        {Object.entries(ACROSS).map(([id, stops]) => (
          <Gradient key={id} id={`pirate-${id}`} flat stops={stops} />
        ))}
        {Object.entries(ROUND).map(([id, stops]) => (
          <Gradient key={id} id={`pirate-${id}`} radial stops={stops} />
        ))}
        <radialGradient id="pirate-halo">
          <stop offset="0" stopColor="#ffe08a" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffa23c" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

interface SpotProps {
  x?: number;
  y?: number;
  s?: number;
  turn?: number;
}

const spot = ({ x = 0, y = 0, s = 1, turn = 0 }: SpotProps) =>
  `translate(${x} ${y}) rotate(${turn}) scale(${s})`;

/** Dấu hiệu của tàu: đầu lâu tròn đeo miếng che mắt, sau lưng là hai thanh gỗ bắt chéo. */
export function Skull({ ink, paper, ...at }: SpotProps & { ink: string; paper: string }) {
  return (
    <g transform={spot(at)}>
      <path d="M-15-9 15 13M15-9-15 13" stroke={ink} strokeWidth="4.4" strokeLinecap="round" />
      {[-1, 1].map((side) => (
        <g key={side} fill={ink}>
          <circle cx={side * 17} cy="-11.5" r="3.2" />
          <circle cx={side * 14} cy="-13" r="3" />
          <circle cx={side * 17} cy="15.5" r="3.2" />
          <circle cx={side * 14} cy="16.5" r="3" />
        </g>
      ))}
      <path
        d="M-13-4Q-13-17 0-17T13-4Q13 3 7.5 6V11Q7.5 14 4.5 14H-4.5Q-7.5 14-7.5 11V6Q-13 3-13-4z"
        fill={ink}
        stroke={paper}
        strokeWidth="1.8"
      />
      <circle cx="5" cy="-3" r="3.7" fill={paper} />
      <path d="M-9-6.5h8.2q.6 7.5-4.1 7.5T-9-6.5z" fill={paper} />
      <path d="M-12.5-8.5 12-9.5" stroke={paper} strokeWidth="1.5" />
      <path d="M0 2.5 1.7 5.5h-3.4z" fill={paper} />
      <path d="M-2.6 9.5V13M0 9.5v4M2.6 9.5V13" stroke={paper} strokeWidth="1.2" />
    </g>
  );
}

/** Tàu lá dừa: sống lá cong xuống, mép dưới xẻ thành từng thùy. */
function frond(angle: number, length: number, droop: number) {
  const a = (angle * Math.PI) / 180;
  const side = Math.cos(a) < 0 ? -1 : 1;
  const tip = [Math.cos(a) * length, Math.sin(a) * length + droop] as const;
  const mid = [Math.cos(a) * length * 0.5, Math.sin(a) * length * 0.8 - droop * 0.35] as const;
  /** Điểm trên sống lá, lùi ra `out` về phía mép dưới. */
  const on = (t: number, out: number) => {
    const u = 1 - t;
    const dx = 2 * u * mid[0] + 2 * t * (tip[0] - mid[0]);
    const dy = 2 * u * mid[1] + 2 * t * (tip[1] - mid[1]);
    const size = Math.hypot(dx, dy);
    return [
      2 * u * t * mid[0] + t * t * tip[0] - ((side * dy) / size) * out * 0.8,
      2 * u * t * mid[1] + t * t * tip[1] + ((side * dx) / size) * out * 0.8 + out * 0.4,
    ] as const;
  };
  const at = ([x, y]: readonly [number, number]) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  const lobes = 8;
  let lower = '';
  for (let i = lobes; i > 0; i--) {
    const t = i / lobes;
    lower += `L${at(on(t * 0.98 + 0.02, 13 * Math.sin(t * 2.6 + 0.4)))}L${at(on(t - 0.8 / lobes, 2.4))}`;
  }
  const upper = [0.2, 0.4, 0.6, 0.8].map((t) => `L${at(on(t, -3.6 * Math.sin(t * Math.PI)))}`);
  return {
    leaf: `M0 0${upper.join('')}L${at(tip)}${lower}z`,
    rib: `M0 0Q${at(mid)} ${at(tip)}`,
  };
}

const FRONDS_BACK = [
  frond(-168, 50, 14),
  frond(-122, 42, 6),
  frond(-58, 42, 6),
  frond(-12, 50, 14),
];
const FRONDS_FRONT = [
  frond(-192, 46, 38),
  frond(-146, 56, 14),
  frond(-104, 36, 6),
  frond(-34, 56, 14),
  frond(12, 46, 38),
];

function PalmCrown() {
  return (
    <>
      {FRONDS_BACK.map(({ leaf }) => (
        <path key={leaf} d={leaf} fill="url(#pirate-leaf-back)" />
      ))}
      {FRONDS_FRONT.map(({ leaf, rib }) => (
        <g key={leaf}>
          <path d={leaf} fill="url(#pirate-leaf)" stroke="#2b8a49" strokeWidth="0.7" />
          <path d={rib} fill="none" stroke="#c9f28f" strokeWidth="1.4" opacity="0.8" />
        </g>
      ))}
      <circle cx="-6" cy="5" r="5.5" fill="url(#pirate-coconut)" />
      <circle cx="6" cy="6" r="5.5" fill="url(#pirate-coconut)" />
      <circle cx="0" cy="9" r="5.5" fill="url(#pirate-coconut)" />
    </>
  );
}

const PALM_BOX: Box = [-50, -170, 130, 174];

/** Cây dừa ngả sang phải; tán lá đung đưa trên ngọn (22, -118). */
function Palm() {
  const box = PALM_BOX;
  return (
    <>
      <Piece box={box}>
        <path d="M-8 2Q-6-62 17-119L27-117Q8-58 11 2z" fill="url(#pirate-trunk)" />
        <path
          d="M-7.5-10Q2-5 11-10M-6-26Q2-21 10-26M-4-42Q4-37 11-42M-1-58Q6-53 14-58M4-74Q10-69 17-73M9-90Q15-85 21-89M14-105Q19-101 24-104"
          fill="none"
          stroke="#6b3f1d"
          strokeWidth="1.8"
          opacity="0.7"
        />
      </Piece>
      <Piece box={box} pivot={[22, -118]} className="theme-rock pirate-crown">
        <g transform="translate(22 -120)">
          <PalmCrown />
        </g>
      </Piece>
    </>
  );
}

export function PlacedPalm({ flip = false, ...props }: ActorProps & { flip?: boolean }) {
  return (
    <Place {...props} box={PALM_BOX} className={props.className}>
      <div
        className="absolute inset-0"
        style={flip ? { transform: 'scaleX(-1)', transformOrigin: '38.46% 50%' } : undefined}
      >
        <Palm />
      </div>
    </Place>
  );
}

/** Cây dừa đứng yên một màu, dùng cho đảo xa và nền tối. */
export function PalmShadow({ fill, ...at }: SpotProps & { fill: string }) {
  return (
    <g transform={spot(at)} fill={fill}>
      <path d="M-6 2Q-6-62 18-119L25-117Q8-58 8 2z" />
      <g transform="translate(22 -120)">
        {[...FRONDS_BACK, ...FRONDS_FRONT].map(({ leaf }) => (
          <path key={leaf} d={leaf} />
        ))}
      </g>
    </g>
  );
}

export function Barrel(props: SpotProps) {
  return (
    <g transform={spot(props)}>
      <path d="M-15-36H15Q22-18 15 0H-15Q-22-18-15-36z" fill="url(#pirate-barrel)" />
      <path
        d="M-6-36Q-9-18-6 0M6-36Q9-18 6 0"
        fill="none"
        stroke="#5e3317"
        strokeWidth="1.2"
        opacity="0.6"
      />
      <path
        d="M-17.5-28.5H17.5M-17.5-8H17.5"
        stroke="#4b5468"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <ellipse cy="-36" rx="15" ry="4" fill="#e3ab6b" stroke="#7c4720" strokeWidth="1.5" />
    </g>
  );
}

/** Chai thủy tinh có thư bên trong. */
export function Bottle(props: SpotProps) {
  return (
    <g transform={spot(props)}>
      <path
        d="M-9-26Q-9-34-4-37V-46H4V-37Q9-34 9-26V-3Q9 0 6 0H-6Q-9 0-9-3z"
        fill="#9fe6d2"
        opacity="0.85"
      />
      <path d="M-5-28H5V-5H-5z" fill="#fff3d3" />
      <path d="M-3-23H3M-3-19H3M-3-15H1" stroke="#c0884a" strokeWidth="1.3" />
      <path d="M-4-52H4V-45H-4z" fill="#b8763d" />
      <path d="M-6-28V-8" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
    </g>
  );
}

const COIN_SPOTS = [
  [-16, -23, 5],
  [-7, -26, 5.5],
  [3, -25, 5],
  [12, -27, 5.5],
  [18, -22, 4.5],
  [-2, -31, 4.5],
  [8, -32, 4],
] as const;

function ChestLid() {
  return (
    <>
      <path d="M-24-22V-29Q-24-42-11-42H11Q24-42 24-29V-22z" fill="url(#pirate-wood)" />
      <path d="M-24-30H24M-20-37H20" stroke="#6b3a1c" strokeWidth="1.2" opacity="0.6" />
      <path d="M-20-22h6.5V-41.6q-4 .2-6.5 2.6zM13.5-22H20V-39q-2.5-2.4-6.5-2.6z" fill="#f0b030" />
      <path d="M-25-25.5H25V-21H-25z" fill="url(#pirate-gold)" />
    </>
  );
}

function ChestBase() {
  return (
    <>
      <path d="M-24-22H24L22.5 0H-22.5z" fill="url(#pirate-wood)" />
      <path d="M-23.5-14H23.5M-23-7H23" stroke="#6b3a1c" strokeWidth="1.2" opacity="0.6" />
      <path d="M-20-22h6.5V0h-5.7zM13.5-22H20L19.2 0h-5.7z" fill="#f0b030" />
      <path d="M-25-23.5H25V-19H-25z" fill="url(#pirate-gold)" />
      <path d="M-6-25H6V-14Q6-9 0-9T-6-14z" fill="url(#pirate-gold)" stroke="#b8730f" />
      <circle cy="-18" r="2" fill="#5b3413" />
      <path d="M-1-18h2l.8 5h-3.6z" fill="#5b3413" />
    </>
  );
}

/** Rương đóng nắp, dùng làm quà thả xuống. */
export function ClosedChest(props: SpotProps) {
  return (
    <g transform={spot(props)}>
      <ChestLid />
      <ChestBase />
    </g>
  );
}

const CHEST_BOX: Box = [-46, -84, 92, 88];

/** Rương kho báu: nắp bật lên hạ xuống, vàng lóe sáng. */
function Chest() {
  const box = CHEST_BOX;
  return (
    <>
      <Piece box={box} pivot={[0, -34]} className="pirate-glow">
        <circle cy="-34" r="42" fill="url(#pirate-halo)" />
      </Piece>
      <Piece box={box} pivot={[-24, -23]} className="pirate-lid">
        <ChestLid />
      </Piece>
      <Piece box={box}>
        <ellipse cy="1" rx="30" ry="4" fill="#5b3413" opacity="0.25" />
        <path d="M-22-20Q-14-31 0-33T22-20z" fill="#e79a1a" />
        {COIN_SPOTS.map(([x, y, r]) => (
          <g key={x}>
            <circle cx={x} cy={y} r={r} fill="url(#pirate-gold)" stroke="#c57d10" strokeWidth="1" />
            <circle cx={x} cy={y} r={r * 0.5} fill="none" stroke="#c57d10" strokeWidth="0.8" />
          </g>
        ))}
        <path d="M-13-31l4-4h5l4 4-6.5 7z" fill="#5fe0e8" stroke="#1f9bb0" strokeWidth="0.8" />
        <circle cx="15" cy="-32" r="3.6" fill="#ff5a6b" stroke="#b81d3c" strokeWidth="0.8" />
        <ChestBase />
      </Piece>
      <Piece box={box} pivot={[-10, -44]} className="pirate-sparkle">
        <path d="M-10-56q1.5 9 10 11-8.5 2-10 11-1.5-9-10-11 8.5-2 10-11z" fill="#fff6c9" />
      </Piece>
      <Piece box={box} pivot={[18, -50]} className="pirate-sparkle" delay={-1.7}>
        <path d="M18-58q1 7 7 8-6 1-7 8-1-7-7-8 6-1 7-8z" fill="#fff6c9" />
      </Piece>
    </>
  );
}

export function PlacedChest(props: ActorProps) {
  return (
    <Place {...props} box={CHEST_BOX} className={props.className}>
      <Chest />
    </Place>
  );
}

/** Chòi lá trên bãi cát. */
export function Hut(props: SpotProps) {
  return (
    <g transform={spot(props)}>
      <path d="M-44-50H44V0H-44z" fill="url(#pirate-wood-light)" />
      <path
        d="M-33-50V0M-22-50V0M-11-50V0M22-50V0M33-50V0"
        stroke="#8f5a2c"
        strokeWidth="1.5"
        opacity="0.6"
      />
      <path d="M-10 0V-28Q-10-38 1-38T12-28V0z" fill="#54301a" />
      <path d="M20-36h16v14H20z" fill="#ffd45c" stroke="#7a4522" strokeWidth="3" />
      <path d="M28-36v14M20-29h16" stroke="#7a4522" strokeWidth="1.5" />
      <path
        d="M0-96Q-22-84-64-46L-58-40-52-45-46-38-38-44-30-37-22-43-14-37-6-43 2-37 10-43 18-37 26-43 34-37 42-44 50-38 56-45 62-40 66-46Q24-84 0-96z"
        fill="url(#pirate-thatch)"
      />
      <path
        d="M-6-88Q-24-72-44-50M-2-88Q-10-66-18-50M4-88Q8-66 10-50M8-86Q26-68 40-50"
        fill="none"
        stroke="#a8712c"
        strokeWidth="1.6"
        opacity="0.7"
      />
      <g transform="translate(-26 -64) rotate(-6)">
        <path d="M-17-13H17V13H-17z" fill="#2b2436" />
        <Skull ink="#fff8ea" paper="#2b2436" s={0.62} />
      </g>
    </g>
  );
}

/** Biển chỉ đường bằng gỗ, dấu X đỏ là chỗ chôn kho báu. */
export function Signpost(props: SpotProps) {
  return (
    <g transform={spot(props)}>
      <path d="M-3-62H3V0H-3z" fill="url(#pirate-wood-dark)" />
      <path d="M-22-60H20L30-51 20-42H-22z" fill="url(#pirate-wood-light)" stroke="#7a4522" />
      <path d="M-5-56 5-46M5-56-5-46" stroke="#d9303a" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M-26-36H-18V-22H16V-37H-26L-33-29-26-22H-18" fill="url(#pirate-wood-light)" />
      <path d="M-26-37H18V-22H-26L-34-29.5z" fill="url(#pirate-wood-light)" stroke="#7a4522" />
      <path d="M-20-29.5H-2M2-29.5H9" stroke="#8f5a2c" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

const TORCH_BOX: Box = [-24, -96, 48, 100];

/** Đuốc cắm trên cát, lửa bập bùng. */
export function PlacedTorch(props: ActorProps) {
  const box = TORCH_BOX;
  return (
    <Place {...props} box={box} className={props.className}>
      <Piece box={box} pivot={[0, -68]} className="pirate-glow">
        <circle cy="-70" r="24" fill="url(#pirate-halo)" />
      </Piece>
      <Piece box={box}>
        <path d="M-2.5-56H2.5L2 0H-2z" fill="url(#pirate-wood-dark)" />
        <path d="M-7-62H7L4-48H-4z" fill="url(#pirate-thatch)" stroke="#8a5a24" />
      </Piece>
      <Piece box={box} pivot={[0, -60]} className="pirate-flame">
        <path d="M-7-62Q-12-74-2-88-1-80 4-79 7-82 6-86 14-72 7-62z" fill="#ff8a2b" />
        <path d="M-4-62Q-7-70 0-78 5-72 4-62z" fill="#ffe27a" />
      </Piece>
    </Place>
  );
}

/** Mây bông. */
export function Cloud({ fill, shade }: { fill: string; shade: string }) {
  return (
    <svg viewBox="0 0 200 90" className="w-full overflow-visible">
      <path
        d="M28 80Q4 80 6 62 8 46 28 47 30 26 54 28 66 6 94 10 120 12 126 34 146 26 158 42 184 40 192 60 194 80 170 80z"
        fill={fill}
      />
      <path
        d="M28 80Q4 80 6 62 20 70 40 66 60 74 84 66 110 76 132 66 158 74 192 60 194 80 170 80z"
        fill={shade}
      />
    </svg>
  );
}
