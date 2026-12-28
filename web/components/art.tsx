/** Original vector artwork. To use photos instead, swap these components for <Image>. */
type Hair = "long" | "short" | "bun" | "hijab" | "greyShort" | "greyBun";
type P = {
  x?: number; y?: number; s?: number; flip?: boolean;
  hair?: Hair; hairColor?: string; cloth?: string; skin?: string; top?: string; pants?: string;
  long?: boolean; arms?: "down" | "hold" | "reach" | "wave"; badge?: boolean; steth?: boolean; glasses?: boolean; beard?: boolean;
};
const TEAL = "#1fa9b5", NAVY = "#22234e";

function Head({ hair = "short", hairColor = "#2b2233", cloth = "#22234e", skin = "#d9a27c", glasses, beard }: P) {
  const grey = "#d9dbe3";
  const hc = hair.startsWith("grey") ? grey : hairColor;
  return (
    <g>
      {hair === "long" && <path d="M36 40C34 10 86 10 84 40L88 92C80 98 72 96 70 88H50C48 96 40 98 32 92Z" fill={hc} />}
      {(hair === "bun" || hair === "greyBun") && <circle cx="60" cy="9" r="9" fill={hc} />}
      {hair === "hijab" && <path d="M34 42C32 8 88 8 86 42C87 62 96 78 92 92C76 102 44 102 28 92C24 78 33 62 34 42Z" fill={cloth} />}
      {hair !== "hijab" && <path d="M52 56H68V74C68 81 52 81 52 74Z" fill={skin} style={{ filter: "brightness(.9)" }} />}
      <ellipse cx="60" cy="42" rx="19" ry="23" fill={skin} />
      {hair !== "hijab" && <><circle cx="41" cy="44" r="4" fill={skin} /><circle cx="79" cy="44" r="4" fill={skin} /></>}
      {hair === "hijab" && <path d="M40 40C38 16 82 16 80 40C76 26 68 23 60 23C52 23 44 26 40 40Z" fill={cloth} />}
      {(hair === "short" || hair === "greyShort") && <path d="M39 40C34 8 86 8 81 40C79 30 74 27 66 28C56 29 45 27 39 40Z" fill={hc} />}
      {(hair === "long" || hair === "bun" || hair === "greyBun") && <path d="M39 44C33 8 87 8 81 44C79 32 70 27 62 22C56 30 43 32 39 44Z" fill={hc} />}
      {beard && <path d="M42 46C42 72 78 72 78 46C74 56 70 54 60 54C50 54 46 56 42 46Z" fill={hc} />}
      <circle cx="52" cy="42" r="2" fill={NAVY} /><circle cx="68" cy="42" r="2" fill={NAVY} />
      <path d="M48 36q4-3 8 0M64 36q4-3 8 0" stroke={hair.startsWith("grey") ? "#a9abb8" : "#3a2a2a"} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M53 54q7 7 14 0" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="47" cy="50" r="3.4" fill="#ff7d6b" opacity=".28" /><circle cx="73" cy="50" r="3.4" fill="#ff7d6b" opacity=".28" />
      {glasses && <g stroke="#55566e" strokeWidth="1.5" fill="none"><circle cx="52" cy="42" r="6.5" /><circle cx="68" cy="42" r="6.5" /><path d="M58.5 42h3" /></g>}
    </g>
  );
}
function Badge({ x, y }: { x: number; y: number }) {
  return <path transform={`translate(${x} ${y}) scale(.55)`} d="M0 6C-4-4-18 0-12 11C-9 16-3 20 0 23C3 20 9 16 12 11C18 0 4-4 0 6Z" fill="none" stroke="#fff" strokeWidth="4" strokeLinejoin="round" />;
}
export function Person(p: P) {
  const { x = 0, y = 0, s = 1, flip, skin = "#d9a27c", top = TEAL, pants = NAVY, long, arms = "down", badge, steth } = p;
  const armL = { down: "M36 88C28 110 27 130 32 156", hold: "M36 88C24 112 30 132 56 134", reach: "M36 88C28 110 27 130 32 156", wave: "M36 88C28 110 27 130 32 156" }[arms];
  const armR = { down: "M84 88C92 110 93 130 88 156", hold: "M84 88C96 112 90 132 64 134", reach: "M84 88C96 108 108 116 126 122", wave: "M84 90C100 96 106 76 106 54" }[arms];
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) translate(${flip ? -120 : 0} 0)`}>
      <path d="M40 158L42 292H57L60 190L63 292H78L80 158Z" fill={pants} />
      <path d="M40 290h18v9H34c0-6 3-8 6-9ZM62 290h18c3 1 6 3 6 9H62Z" fill="#fff" stroke="#c9ccd6" />
      <path d={long ? "M60 72C42 72 33 78 31 92L36 140L28 232H92L84 140L89 92C87 78 78 72 60 72Z" : "M60 72C42 72 33 78 31 92L36 172H84L89 92C87 78 78 72 60 72Z"} fill={top} />
      <path d="M50 72L60 86L70 72Z" fill={p.hair === "hijab" ? top : skin} />
      <g fill="none" strokeLinecap="round">
        <path d={armL} stroke={skin} strokeWidth="11" /><path d={armR} stroke={skin} strokeWidth="11" />
        <path d={armL} stroke={top} strokeWidth="17" strokeDasharray={long ? "58 400" : "28 400"} />
        <path d={armR} stroke={top} strokeWidth="17" strokeDasharray={long ? "46 400" : "26 400"} />
      </g>
      <Head {...p} />
      {steth && <g fill="none" stroke={NAVY} strokeWidth="2.6"><path d="M47 74C44 100 52 108 58 110M73 74C78 96 74 104 72 114" /><circle cx="72" cy="118" r="4" fill="#fff" /></g>}
      {badge && <Badge x={steth ? 48 : 60} y={106} />}
    </g>
  );
}
export function WheelchairElder({ x = 0, y = 0, s = 1, flip, ...p }: P) {
  const { skin = "#e0b592", top = "#f8b63c", pants = "#6d7086" } = p;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) translate(${flip ? -170 : 0} 0)`}>
      <path d="M22 78V170M22 82H8" stroke={NAVY} strokeWidth="6" strokeLinecap="round" />
      <rect x="22" y="92" width="16" height="78" rx="6" fill="#343761" />
      <path d="M60 72C42 72 34 80 32 94L36 160H86L88 94C86 80 78 72 60 72Z" fill={top} />
      <path d="M40 148H100C116 148 122 156 122 168V218H104V176H40Z" fill={pants} />
      <path d="M102 214H124C132 216 136 220 136 226H102Z" fill="#fff" stroke="#c9ccd6" />
      <path d="M44 96C42 122 58 134 92 138" stroke={skin} strokeWidth="11" fill="none" strokeLinecap="round" />
      <path d="M44 96C42 122 58 134 92 138" stroke={top} strokeWidth="17" fill="none" strokeLinecap="round" strokeDasharray="44 400" />
      <Head {...p} skin={skin} />
      <rect x="28" y="168" width="80" height="8" rx="4" fill={NAVY} />
      <path d="M106 172L118 230H140" stroke={NAVY} strokeWidth="5" fill="none" strokeLinecap="round" />
      <g fill="none"><circle cx="54" cy="196" r="38" stroke={NAVY} strokeWidth="6" /><circle cx="54" cy="196" r="29" stroke="#b9bdcc" strokeWidth="2" />
        <path d="M54 160V232M18 196H90M29 171L79 221M79 171L29 221" stroke="#b9bdcc" strokeWidth="1.6" /></g>
      <circle cx="54" cy="196" r="6" fill="#f8b63c" /><circle cx="114" cy="224" r="10" fill="#fff" stroke={NAVY} strokeWidth="5" />
    </g>
  );
}
const Blobs = ({ c = "#fff", o = 0.13 }) => (
  <g fill={c} opacity={o}><ellipse cx="230" cy="190" rx="205" ry="165" /><ellipse cx="350" cy="205" rx="180" ry="150" /><circle cx="110" cy="245" r="110" /></g>
);
type Scene = { className?: string; blobs?: boolean };
const Svg = ({ vb, label, className, children }: { vb: string; label: string; className?: string; children: React.ReactNode }) => (
  <svg viewBox={vb} role="img" aria-label={label} className={className}>{children}</svg>
);
export const FamilyScene = ({ className }: Scene) => (
  <Svg vb="0 0 536 350" label="A family of three generations with a grandfather in a wheelchair" className={className}>
    <Blobs />
    <Person x={105} y={44} s={1.12} hair="hijab" cloth="#f08a78" top="#e4584c" pants="#3f5d92" long arms="reach" />
    <Person x={62} y={150} s={0.72} hair="long" top="#fff" pants="#7b8cf8" skin="#e0ac86" arms="wave" flip />
    <Person x={318} y={28} s={1.16} hair="greyBun" top="#f6c9cf" pants="#d8c3a4" long arms="down" glasses skin="#d9a27c" />
    <WheelchairElder x={196} y={106} s={1.08} hair="greyShort" top="#cfdcf5" beard glasses />
  </Svg>
);
export const CareScene = ({ className, blobs = true }: Scene) => (
  <Svg vb={blobs ? "-4 10 540 330" : "40 10 400 330"} label="A caregiver supporting an older woman" className={className}>
    {blobs && <Blobs />}
    <Person x={250} y={70} s={1.12} hair="greyBun" top="#7b8cf8" pants="#e6e7f2" long arms="down" glasses flip />
    <Person x={135} y={36} s={1.24} hair="long" arms="reach" badge />
  </Svg>
);
export const NurseScene = ({ className, blobs = true }: Scene) => (
  <Svg vb={blobs ? "-4 10 540 330" : "40 10 400 330"} label="A nurse walking beside an older man" className={className}>
    {blobs && <Blobs />}
    <Person x={250} y={54} s={1.16} hair="greyShort" beard top="#f3ead9" pants="#b99a72" long arms="hold" flip />
    <Person x={135} y={40} s={1.2} hair="hijab" cloth="#22234e" arms="reach" badge steth pants="#fff" />
  </Svg>
);
export const TherapyScene = ({ className, blobs = true }: Scene) => (
  <Svg vb={blobs ? "-4 10 540 330" : "40 10 400 330"} label="A therapist working with a patient in a wheelchair" className={className}>
    {blobs && <Blobs />}
    <Person x={262} y={34} s={1.2} hair="short" arms="reach" badge flip />
    <WheelchairElder x={96} y={70} s={1.14} hair="greyBun" top="#ff8b70" />
  </Svg>
);
export const TeamScene = ({ className }: Scene) => (
  <Svg vb="60 0 400 332" label="Four care professionals in uniform" className={className}>
    <Person x={196} y={0} s={1.18} hair="short" steth badge arms="down" skin="#c98f68" />
    <Person x={86} y={44} s={1.14} hair="hijab" cloth="#22234e" badge arms="hold" />
    <Person x={300} y={40} s={1.14} hair="bun" badge arms="wave" />
    <Person x={190} y={104} s={1.12} hair="long" hairColor="#4a2e22" top="#178f9a" badge arms="hold" skin="#e3b08b" />
  </Svg>
);
export const PairScene = ({ className, blobs }: Scene) => (
  <Svg vb="60 0 380 330" label="Two smiling care professionals" className={className}>
    {blobs && <Blobs />}
    <Person x={118} y={30} s={1.22} hair="hijab" cloth="#f8b63c" badge arms="hold" />
    <Person x={236} y={18} s={1.24} hair="short" badge steth arms="down" beard />
  </Svg>
);
export const RolePortrait = ({ role, className }: { role: string; className?: string }) => (
  <Svg vb="0 0 200 170" label={role} className={className}>
    <path d="M30 90C20 30 90 10 130 30C190 40 200 110 160 140C110 170 40 160 30 90Z" fill="#dbf6f8" />
    <svg x="20" y="8" width="160" height="162" viewBox="-20 0 160 162">
      {role === "nurse" && <Person hair="hijab" cloth="#22234e" steth badge arms="hold" />}
      {role === "caregiver" && <Person hair="long" badge arms="wave" />}
      {role === "therapist" && <Person hair="short" badge top="#7b8cf8" arms="hold" />}
      {role === "doctor" && <Person hair="short" top="#fff" steth beard arms="down" skin="#c98f68" />}
      {role === "elder" && <Person hair="greyShort" top="#f8b63c" arms="hold" glasses />}
    </svg>
  </Svg>
);
const PhoneShape = ({ x, y, r = 0, children }: { x: number; y: number; r?: number; children?: React.ReactNode }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}><rect width="74" height="142" rx="11" fill={NAVY} /><rect x="5" y="6" width="64" height="130" rx="7" fill="url(#ph)" /><rect x="25" y="6" width="24" height="6" rx="3" fill={NAVY} />{children}</g>
);
export function StepArt({ n, className }: { n: 1 | 2 | 3 | 4; className?: string }) {
  return (
    <svg viewBox="0 0 230 180" aria-hidden className={className}>
      <defs><linearGradient id="ph" x1="0" y1="0" x2=".4" y2="1"><stop stopColor="#fff" /><stop offset=".6" stopColor="#a5ecf3" /><stop offset="1" stopColor="#d9c9ff" /></linearGradient></defs>
      <ellipse cx="118" cy="88" rx="96" ry="78" fill="#f3fcfd" transform="rotate(-12 118 88)" />
      <ellipse cx="115" cy="91" rx="98" ry="80" fill="none" stroke="#32bdc7" transform="rotate(-14 115 91)" />
      {n === 1 && <><PhoneShape x={72} y={28} r={-10}><path d="M22 66L37 53L52 66V84H22Z" fill="none" stroke="#1fa9b5" strokeWidth="4" strokeLinejoin="round" /></PhoneShape><Person x={132} y={18} s={0.54} hair="bun" top="#b8dfe3" pants="#1fa9b5" arms="hold" flip /></>}
      {n === 2 && <><PhoneShape x={84} y={18} /><svg x="86" y="22" width="70" height="132" viewBox="10 0 100 190"><Person hair="short" top="#fff" steth arms="hold" /></svg></>}
      {n === 3 && <><Person x={138} y={8} s={0.55} hair="short" flip arms="reach" badge /><WheelchairElder x={66} y={40} s={0.54} hair="greyBun" /></>}
      {n === 4 && <><PhoneShape x={96} y={20} r={-4}><path d="M37 82C20 68 20 52 30 52C35 52 37 57 37 59C37 57 39 52 44 52C54 52 54 68 37 82Z" fill="none" stroke={NAVY} strokeWidth="2.5" /></PhoneShape>
        <g transform="translate(168 42) rotate(8)"><rect width="46" height="40" rx="4" fill="#f8b63c" /><path d="M8-4V6M18-4V6M28-4V6M38-4V6" stroke={NAVY} strokeWidth="3" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${7 + i * 9} 15h5M${7 + i * 9} 23h5M${7 + i * 9} 31h5`} stroke={NAVY} strokeWidth="4" />)}</g>
        <g transform="translate(74 112) rotate(-12)"><rect width="50" height="34" rx="5" fill="#1fa9b5" /><rect x="34" y="11" width="18" height="12" rx="4" fill="#0f7f89" /><circle cx="41" cy="17" r="2.5" fill="#f8b63c" /></g></>}
      <text x="22" y="148" fontSize="66" fontWeight="700" fill="#32bdc7">{n}</text>
    </svg>
  );
}
export function Wave({ fill = "#f6f6f8" }: { fill?: string }) {
  const d = "C90 65 170 76 250 75C370 73 420 42 530 45C700 50 760 105 960 105C1180 105 1330 45 1440 0V132H0Z";
  return (
    <svg viewBox="0 0 1440 130" preserveAspectRatio="none" aria-hidden className="pointer-events-none absolute inset-x-0 -bottom-[3px] h-[60px] w-full sm:h-[100px] lg:h-[130px]">
      <path d={`M0 32${d}`} fill="#cfe9ec" /><path d={`M0 45${d}`} fill={fill} transform="translate(0 14)" />
    </svg>
  );
}
