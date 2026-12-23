import { Head, Limb, Torso, SKIN, type Outfit } from "./Character";
import { Mug, Seated, Table } from "./Furniture";

const PYJAMA = { top: "#e4e4e7", sleeve: SKIN, warm: true };

export function HomeDecor() {
  return (
    <g>
      <rect x={225} y={70} width={90} height={70} rx={4} fill="#fdfaf3" stroke="#8a5a3b" strokeWidth={6} />
      <path d="M233 130 l25 -30 18 18 12 -14 18 26Z" fill="#5fbf6a" />
      <path d="M720 360 q-30 -50 -5 -80 q8 30 5 80 q5 -55 30 -65 q0 45 -30 65" fill="#2f9e58" />
      <path d="M698 355 h44 l-8 45 h-28Z" fill="#c2703d" />
    </g>
  );
}

export function OfficeDecor() {
  return (
    <g>
      <rect x={215} y={55} width={220} height={110} rx={6} fill="#fff" stroke="#71717a" strokeWidth={6} />
      <path d="M235 85 h55 v30 h-55Z M345 85 h55 v30 h-55Z M290 100 h55 M235 140 h120" stroke="#6366f1" strokeWidth={4} fill="none" />
      <circle cx={475} cy={70} r={26} fill="#fff" stroke="#3f3f46" strokeWidth={5} />
      <path d="M475 70 V54 M475 70 H487" stroke="#3f3f46" strokeWidth={4} strokeLinecap="round" />
    </g>
  );
}

export function Tiles() {
  return (
    <g>
      <rect width={800} height={450} fill="#bfe0e6" />
      <path
        d={[...Array.from({ length: 12 }, (_, i) => `M${i * 70 + 30} 0 V360`), ...Array.from({ length: 6 }, (_, i) => `M0 ${i * 65 + 20} H800`)].join(" ")}
        stroke="#fff"
        strokeWidth={3}
        opacity={0.7}
      />
      <rect y={360} width={800} height={90} fill="#8b9aa3" />
    </g>
  );
}

export function Brushing() {
  return (
    <g>
      <rect x={285} y={60} width={230} height={240} rx={110} fill="#e8f6fa" stroke="#8a5a3b" strokeWidth={10} />
      <Torso x={400} y={240} wear={PYJAMA} />
      <Head x={400} y={190} />
      <Limb d="M440 270 L485 305 L450 232" color={SKIN} width={18} />
      <g className="now-brush">
        <path d="M400 217 L458 232" stroke="#10b981" strokeWidth={8} strokeLinecap="round" />
        <rect x={392} y={208} width={20} height={8} rx={3} fill="#fff" />
        <circle cx={388} cy={220} r={6} fill="#fff" />
        <circle cx={413} cy={224} r={4} fill="#fff" />
      </g>
      <path d="M270 330 H530 Q520 385 400 385 Q280 385 270 330Z" fill="#fff" />
      <rect x={385} y={385} width={30} height={40} fill="#e4e4e7" />
      <rect x={480} y={300} width={26} height={30} rx={4} fill="#f97362" />
    </g>
  );
}

export function Dressing({ wear }: { wear: Outfit }) {
  return (
    <g>
      <rect x={180} y={60} width={150} height={320} rx={6} fill="#8a5a3b" />
      <path d="M255 60 V380" stroke="#6b4a33" strokeWidth={5} />
      <circle cx={243} cy={250} r={6} fill="#f4efe6" />
      <circle cx={267} cy={250} r={6} fill="#f4efe6" />
      <Limb d="M405 320 L400 405" color="#334155" width={30} />
      <Limb d="M455 320 L460 405" color="#334155" width={30} />
      <Torso x={430} y={230} wear={wear} />
      <Head x={430} y={180} />
      <Limb d="M392 252 L370 300 L385 330" color={wear.sleeve} />
      <Limb d="M468 252 L520 270 L545 225" color={wear.sleeve} />
      <g className="now-sway" style={{ transformOrigin: "545px 205px" }}>
        <path d="M545 225 V205 q0 -12 10 -8" stroke="#52525b" strokeWidth={4} fill="none" />
        <path d="M515 230 l30 -10 30 10 25 30 -18 12 -12 -14 v60 h-50 v-60 l-12 14 -18 -12Z" fill="#6366f1" />
      </g>
    </g>
  );
}

export function Shower() {
  return (
    <g>
      <path d="M230 60 V360" stroke="#71717a" strokeWidth={10} />
      <path d="M230 80 H370 V105" stroke="#71717a" strokeWidth={10} fill="none" />
      <path d="M340 125 Q370 95 400 125Z" fill="#a1a1aa" />
      <Torso x={400} y={260} wear={{ top: SKIN, sleeve: SKIN, warm: true }} />
      <Head x={400} y={210} asleep />
      <g stroke="#3b9fd6" strokeWidth={4} strokeLinecap="round">
        {Array.from({ length: 18 }, (_, i) => (
          <path key={i} className="now-rain" style={{ animationDelay: `${-(i % 6) * 0.15}s` }} d={`M${345 + (i % 6) * 22} ${140 + ((i * 47) % 130)} v14`} />
        ))}
      </g>
      {/* foam in the hair and a curtain for privacy */}
      {[[375, 165], [395, 155], [420, 162], [440, 180]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r={11} fill="#fff" className="now-float" style={{ animationDelay: `${x % 3}s` }} />
      ))}
      <path d="M270 305 H530 V400 H270Z" fill="#10b981" />
      <path d="M305 305 V400 M350 305 V400 M400 305 V400 M450 305 V400 M495 305 V400" stroke="#0d8f66" strokeWidth={8} />
      <path d="M260 305 H540" stroke="#71717a" strokeWidth={8} strokeLinecap="round" />
    </g>
  );
}

export function Break({ wear }: { wear: Outfit }) {
  return (
    <g>
      <Seated wear={wear} />
      <Table />
      <Limb d="M365 265 L325 305 L355 310" color={wear.sleeve} />
      <g className="now-sip">
        <Limb d="M435 265 L480 295 L440 268" color={wear.sleeve} />
        <path d="M415 270 l45 -14 -8 32Z" fill="#f2c078" />
        <path d="M418 272 l38 -10" stroke="#5fbf6a" strokeWidth={6} />
      </g>
      <rect x={270} y={305} width={70} height={15} rx={5} fill="#3b82f6" />
      <rect x={500} y={310} width={55} height={10} rx={4} fill="#18181b" />
      <Mug x={245} y={286} />
    </g>
  );
}

export function Remote({ wear }: { wear: Outfit }) {
  return (
    <g>
      <Seated wear={wear} />
      {/* headset */}
      <path d="M358 190 Q355 130 400 130 Q445 130 442 190" stroke="#f97362" strokeWidth={8} fill="none" />
      <rect x={350} y={180} width={16} height={28} rx={7} fill="#f97362" />
      <rect x={434} y={180} width={16} height={28} rx={7} fill="#f97362" />
      {/* shorts and slippers under the desk */}
      <Limb d="M370 345 L365 400" color={SKIN} width={20} />
      <Limb d="M430 345 L435 400" color={SKIN} width={20} />
      <Limb d="M370 345 L368 362" color="#6366f1" width={26} />
      <Limb d="M430 345 L432 362" color="#6366f1" width={26} />
      <ellipse cx={358} cy={405} rx={24} ry={11} fill="#f472b6" />
      <ellipse cx={442} cy={405} rx={24} ry={11} fill="#f472b6" />
      <Table />
      <Limb d="M365 265 L330 310 L370 312" color={wear.sleeve} />
      <Limb d="M435 265 L470 310 L430 312" color={wear.sleeve} />
      <path d="M340 320 L350 250 H450 L460 320Z" fill="#a1a1aa" />
      <path d="M385 292 v-14 l15 -12 15 12 v14Z" fill="#10b981" />
      {/* the cat supervises */}
      <g fill="#e8923c">
        <ellipse cx={545} cy={300} rx={28} ry={22} />
        <circle cx={522} cy={278} r={18} />
        <path d="M508 270 l2 -22 14 12Z M524 260 l14 -12 2 22Z" />
        <path className="now-sway" style={{ transformOrigin: "570px 305px" }} d="M570 305 q28 -5 18 -38" stroke="#e8923c" strokeWidth={9} fill="none" strokeLinecap="round" />
      </g>
      <path d="M515 278 h4 M527 278 h4" stroke="#18181b" strokeWidth={4} strokeLinecap="round" />
      <Mug x={245} y={286} />
      <g>
        <rect x={225} y={175} width={130} height={34} rx={17} fill="#10b981" />
        <text x={290} y={198} textAnchor="middle" fontSize={17} fontWeight={700} fill="#052e1f">
          🏡 WFH day
        </text>
      </g>
    </g>
  );
}

/** A cartoon companion, deliberately simpler than the main character. */
function Companion({ x, y, top, hair, long = false }: { x: number; y: number; top: string; hair: string; long?: boolean }) {
  return (
    <g>
      {long && <path d={`M${x - 38} ${y + 55} Q${x - 46} ${y - 45} ${x} ${y - 45} Q${x + 46} ${y - 45} ${x + 38} ${y + 55}Z`} fill={hair} />}
      <Torso x={x} y={y + 48} wear={{ top, sleeve: top, warm: true }} height={80} />
      <ellipse cx={x} cy={y} rx={30} ry={35} fill="#dba886" />
      <path d={`M${x - 32} ${y - 6} Q${x - 30} ${y - 42} ${x} ${y - 40} Q${x + 30} ${y - 42} ${x + 32} ${y - 6} Q${x} ${y - 30} ${x - 32} ${y - 6}Z`} fill={hair} />
      <g fill="#1d1714" className="now-blink">
        <circle cx={x - 11} cy={y - 2} r={3} />
        <circle cx={x + 11} cy={y - 2} r={3} />
      </g>
      <path d={`M${x - 11} ${y + 14} Q${x} ${y + 24} ${x + 11} ${y + 14}`} stroke="#8c4a3c" strokeWidth={3} fill="none" strokeLinecap="round" />
    </g>
  );
}

export function Family({ wear }: { wear: Outfit }) {
  return (
    <g>
      <rect x={175} y={225} width={450} height={120} rx={34} fill="#5b4b8a" />
      <Companion x={270} y={225} top="#0e7490" hair="#9ca3af" />
      <Companion x={530} y={230} top="#be5a6d" hair="#4a2f23" long />
      <Torso x={400} y={245} wear={wear} />
      <Head x={400} y={195} />
      <rect x={180} y={320} width={440} height={60} rx={18} fill="#6d5aa6" />
      <rect x={150} y={280} width={55} height={105} rx={22} fill="#5b4b8a" />
      <rect x={595} y={280} width={55} height={105} rx={22} fill="#5b4b8a" />
      <rect x={300} y={385} width={200} height={14} rx={6} fill="#8a5a3b" />
      <Mug x={325} y={351} />
      <Mug x={445} y={351} />
      <text x={400} y={165 - 40} textAnchor="middle" fontSize={34} className="now-float">
        ❤️
      </text>
    </g>
  );
}

export function Friends({ wear }: { wear: Outfit }) {
  return (
    <g>
      <Companion x={255} y={235} top="#f59e0b" hair="#2b1d16" />
      <Companion x={545} y={235} top="#6366f1" hair="#111827" />
      <Seated wear={wear} />
      <ellipse cx={400} cy={335} rx={200} ry={20} fill="#e4e4e7" />
      <path d="M400 345 V420 M340 420 H460" stroke="#71717a" strokeWidth={14} strokeLinecap="round" />
      <Limb d="M365 265 L330 305 L360 320" color={wear.sleeve} />
      <g className="now-sip">
        <Limb d="M435 265 L482 295 L452 275" color={wear.sleeve} />
        <Mug x={427} y={245} />
      </g>
      <Mug x={265} y={296} />
      <Mug x={505} y={296} />
      {["ha", "ha!"].map((word, i) => (
        <text key={word} x={300 + i * 190} y={165} fontSize={24} fontWeight={700} fill="#fff" className="now-float" style={{ animationDelay: `${i}s` }}>
          {word}
        </text>
      ))}
    </g>
  );
}

const SPORTS_KIT = { top: "#f97362", sleeve: SKIN, warm: true };

export function Sportswear() {
  return (
    <g>
      <rect x={180} y={340} width={130} height={20} rx={6} fill="#8a5a3b" />
      <path d="M195 360 V400 M295 360 V400" stroke="#6b4a33" strokeWidth={10} />
      {/* gym bag with the racket sticking out */}
      <path d="M232 295 L218 262" stroke="#18181b" strokeWidth={9} />
      <ellipse cx={205} cy={235} rx={24} ry={32} transform="rotate(-25 205 235)" fill="#10b981" />
      <rect x={195} y={290} width={105} height={52} rx={22} fill="#3b82f6" />
      <path d="M225 292 q22 -30 44 0" stroke="#1e40af" strokeWidth={7} fill="none" />
      <Limb d="M385 320 L378 402" color="#27272a" width={28} />
      <Limb d="M435 320 L468 355 L505 362" color="#27272a" width={28} />
      <ellipse cx={378} cy={408} rx={24} ry={11} fill="#f4f4f5" />
      <rect x={465} y={372} width={90} height={16} rx={6} fill="#8a5a3b" />
      <path d="M510 388 V402" stroke="#6b4a33" strokeWidth={12} />
      <ellipse cx={515} cy={362} rx={26} ry={12} fill="#f4f4f5" />
      <Torso x={410} y={230} wear={SPORTS_KIT} />
      <Head x={410} y={180} />
      {/* headband, then hands tying the lace */}
      <path d="M376 160 Q410 148 444 160" stroke="#fff" strokeWidth={10} fill="none" />
      <g className="now-type">
        <Limb d="M378 252 L420 325 L500 350" color={SKIN} width={17} />
        <Limb d="M444 252 L485 295 L515 348" color={SKIN} width={17} />
        <path d="M505 352 q-14 -22 6 -4 q22 -20 8 4" stroke="#10b981" strokeWidth={4} fill="none" />
      </g>
    </g>
  );
}

const ARCHES = [90, 330, 570].map((x) => `M${x} 280 V140 Q${x} 75 ${x + 70} 45 Q${x + 140} 75 ${x + 140} 140 V280Z`);

/** `children` is the sky and weather, seen through the arched windows. */
export function Mosque({ clipId, children }: { clipId: string; children: React.ReactNode }) {
  return (
    <g>
      <rect width={800} height={450} fill="#e9dfc9" />
      <clipPath id={clipId}>
        {ARCHES.map((d) => (
          <path key={d} d={d} />
        ))}
      </clipPath>
      <g clipPath={`url(#${clipId})`}>{children}</g>
      {ARCHES.map((d) => (
        <path key={d} d={d} fill="none" stroke="#b08d57" strokeWidth={10} />
      ))}
      <rect y={320} width={800} height={130} fill="#1f6f5c" />
      <path d="M0 345 H800 M0 395 H800" stroke="#d9b56c" strokeWidth={5} opacity={0.7} />
    </g>
  );
}

/** Seated on the knees on a prayer mat. */
export function Praying({ wear }: { wear: Outfit }) {
  return (
    <g>
      <path d="M285 345 H515 L560 430 H240Z" fill="#8c2f39" />
      <path d="M305 357 H495 L527 418 H273Z" fill="none" stroke="#e8c98a" strokeWidth={5} />
      <ellipse cx={400} cy={375} rx={95} ry={34} fill="#334155" />
      <Torso x={400} y={250} wear={wear} height={110} />
      <Head x={400} y={200} asleep />
      <Limb d="M362 272 L340 330 L368 366" color={wear.sleeve} />
      <Limb d="M438 272 L460 330 L432 366" color={wear.sleeve} />
    </g>
  );
}
