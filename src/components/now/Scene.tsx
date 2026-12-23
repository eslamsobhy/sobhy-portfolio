import { useId } from "react";
import type { ActivityId } from "@/data/whereAmI";
import type { Light, Season, Weather } from "@/lib/whereAmI";
import { Head, Limb, ProfileHead, Torso, outfit, SKIN, type Outfit } from "./Character";
import { Mug, Seated, Table } from "./Furniture";
import { Break, Brushing, Dressing, Family, Friends, HomeDecor, Mosque, OfficeDecor, Praying, Remote, Shower, Sportswear, Tiles } from "./Routines";

type SceneProps = {
  activity: ActivityId;
  light: Light;
  season: Season;
  weather: Weather;
  temperature: number;
  label: string;
  atOffice: boolean;
  studyTopic: string;
};

const OUTDOOR: ActivityId[] = ["commutingToWork", "commutingHome", "padel", "friends"];
const BATHROOM: ActivityId[] = ["brushing", "shower"];

const FOLIAGE: Record<Season, string> = {
  winter: "#4d7c5f",
  spring: "#5fbf6a",
  summer: "#2f9e58",
  autumn: "#d0873a",
};

export default function Scene({ activity, light, season, weather, temperature, label, atOffice, studyTopic }: SceneProps) {
  const id = useId();
  const skyId = `${id}sky`;
  const windowId = `${id}window`;
  const glowId = `${id}glow`;
  const wear = outfit(temperature);
  const { darkness } = light;
  const outdoor = OUTDOOR.includes(activity);
  const bathroom = BATHROOM.includes(activity);
  const mosque = activity === "praying";
  const lampOn = activity !== "sleeping" && darkness > 0.25;

  return (
    <svg viewBox="0 0 800 450" className="h-auto w-full" role="img" aria-label={label}>
      <defs>
        <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={light.top} />
          <stop offset="1" stopColor={light.bottom} />
        </linearGradient>
        <clipPath id={windowId}>
          <rect x={520} y={50} width={220} height={170} rx={10} />
        </clipPath>
        <radialGradient id={glowId}>
          <stop offset="0" stopColor="#ffd98a" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {outdoor ? (
        <>
          <Sky fill={`url(#${skyId})`} x={0} y={0} width={800} height={340} light={light} weather={weather} />
          <Skyline darkness={darkness} />
          <Tree x={70} y={340} color={FOLIAGE[season]} />
          <Tree x={735} y={340} color={FOLIAGE[season]} />
          <rect y={340} width={800} height={110} fill={activity === "padel" ? "#1f6fb2" : "#6b6f76"} />
        </>
      ) : bathroom ? (
        <Tiles />
      ) : mosque ? (
        <Mosque clipId={`${id}arches`}>
          <Sky fill={`url(#${skyId})`} x={90} y={45} width={620} height={235} light={light} weather={weather} />
        </Mosque>
      ) : (
        <>
          <rect width={800} height={450} fill={atOffice ? "#cfd4e2" : "#c9d6cf"} />
          <rect y={360} width={800} height={90} fill="#a9774f" />
          <g clipPath={`url(#${windowId})`}>
            <Sky fill={`url(#${skyId})`} x={520} y={50} width={220} height={170} light={light} weather={weather} />
            <Tree x={705} y={250} color={FOLIAGE[season]} />
          </g>
          <rect x={520} y={50} width={220} height={170} rx={10} fill="none" stroke="#f4efe6" strokeWidth={10} />
          <path d="M630 50 V220 M520 135 H740" stroke="#f4efe6" strokeWidth={5} />
          {atOffice ? <OfficeDecor /> : <HomeDecor />}
        </>
      )}

      {activity === "sleeping" && <Sleeping temperature={temperature} />}
      {activity === "brushing" && <Brushing />}
      {activity === "dressing" && <Dressing wear={wear} />}
      {activity === "breakfast" && <Breakfast wear={wear} />}
      {activity === "break" && <Break wear={wear} />}
      {activity === "shower" && <Shower />}
      {activity === "working" && <Working wear={wear} />}
      {activity === "remote" && <Remote wear={wear} />}
      {activity === "studying" && <Studying wear={wear} topic={studyTopic} />}
      {activity === "chilling" && <Chilling wear={wear} />}
      {activity === "family" && <Family wear={wear} />}
      {(activity === "commutingToWork" || activity === "commutingHome") && (
        <Commuting wear={wear} darkness={darkness} homeward={activity === "commutingHome"} />
      )}
      {activity === "sportswear" && <Sportswear />}
      {activity === "padel" && <Padel wear={wear} />}
      {activity === "praying" && <Praying wear={wear} />}
      {activity === "friends" && <Friends wear={wear} />}

      {/* night falls over the whole scene, then lamps punch through it */}
      <rect width={800} height={450} fill="#050a1f" opacity={darkness * (outdoor ? 0.35 : 0.5)} />
      {lampOn &&
        (outdoor ? (
          <>
            <StreetLamp x={150} glow={`url(#${glowId})`} />
            <StreetLamp x={660} glow={`url(#${glowId})`} />
          </>
        ) : (
          <circle cx={120} cy={170} r={200} fill={`url(#${glowId})`} />
        ))}
      {!outdoor && !mosque && <Lamp on={lampOn} />}
      {activity === "sleeping" && <Zzz />}
    </svg>
  );
}

function Sky({ fill, x, y, width, height, light, weather }: { fill: string; x: number; y: number; width: number; height: number; light: Light; weather: Weather }) {
  const { orb, darkness } = light;
  const scale = width / 800;
  const orbX = x + width * (0.1 + 0.8 * orb.progress);
  const orbY = y + height * (0.65 - 0.45 * Math.sin(Math.PI * orb.progress));
  const orbR = 16 + 18 * scale;
  const overcast = weather === "cloudy" || weather === "rainy";

  return (
    <g>
      <rect x={x} y={y} width={width} height={height} fill={fill} />
      {darkness > 0.6 &&
        !overcast &&
        Array.from({ length: 24 }, (_, i) => (
          <circle
            key={i}
            className="now-twinkle"
            style={{ animationDelay: `${(i % 7) * 0.4}s` }}
            cx={x + ((i * 137) % 100) * (width / 100)}
            cy={y + ((i * 53) % 60) * (height / 100)}
            r={1.5}
            fill="#fff"
          />
        ))}
      {orb.isSun ? (
        <circle cx={orbX} cy={orbY} r={orbR} fill="#ffd54a" />
      ) : (
        <path
          d={`M${orbX} ${orbY - orbR} a${orbR} ${orbR} 0 1 0 ${orbR} ${orbR} a${orbR * 0.8} ${orbR * 0.8} 0 0 1 ${-orbR} ${-orbR}Z`}
          fill="#f1f3f9"
        />
      )}
      {overcast && <rect x={x} y={y} width={width} height={height} fill="#5d6b7a" opacity={0.45} />}
      <g opacity={overcast ? 0.95 : 0.5} fill={overcast ? "#aab4c0" : "#ffffff"}>
        {(overcast ? [0.08, 0.34, 0.6, 0.84] : [0.3]).map((at, i) => (
          <g key={at} className="now-drift" style={{ animationDelay: `${-i * 3}s` }}>
            <g transform={`translate(${x + width * at} ${y + height * (0.18 + (i % 2) * 0.1)}) scale(${0.45 + scale * 0.55})`}>
              <ellipse rx={55} ry={20} />
              <circle cx={-15} cy={-12} r={22} />
              <circle cx={18} cy={-8} r={18} />
            </g>
          </g>
        ))}
      </g>
      {weather === "rainy" && (
        <g stroke="#cfe6ff" strokeWidth={2} strokeLinecap="round" opacity={0.8}>
          {Array.from({ length: Math.round(60 * scale) + 20 }, (_, i) => (
            <line
              key={i}
              className="now-rain"
              style={{ animationDelay: `${-(i % 10) * 0.1}s` }}
              x1={x + ((i * 61) % 100) * (width / 100)}
              y1={y + ((i * 37) % 100) * (height / 100)}
              x2={x + ((i * 61) % 100) * (width / 100) - 4}
              y2={y + ((i * 37) % 100) * (height / 100) + 12}
            />
          ))}
        </g>
      )}
      {weather === "dusty" && <rect x={x} y={y} width={width} height={height} fill="#d9a45b" opacity={0.4} />}
    </g>
  );
}

function Skyline({ darkness }: { darkness: number }) {
  const buildings = [[120, 110], [190, 170], [265, 90], [330, 140], [430, 200], [505, 120], [580, 160], [640, 80]];
  return (
    <g>
      {buildings.map(([x, h]) => (
        <g key={x}>
          <rect x={x} y={340 - h} width={60} height={h} fill="#7c8aa5" opacity={0.75} />
          {Array.from({ length: Math.floor((h - 20) / 30) }, (_, row) =>
            [12, 36].map((dx) => (
              <rect
                key={`${row}-${dx}`}
                x={x + dx}
                y={355 - h + row * 30}
                width={12}
                height={14}
                fill={darkness > 0.5 && (x + row + dx) % 3 ? "#ffe08a" : "#dbe6f5"}
              />
            ))
          )}
        </g>
      ))}
    </g>
  );
}

function Tree({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g>
      <rect x={x - 7} y={y - 60} width={14} height={60} fill="#7a5537" />
      <g className="now-sway" style={{ transformOrigin: `${x}px ${y - 60}px` }} fill={color}>
        <circle cx={x} cy={y - 95} r={40} />
        <circle cx={x - 26} cy={y - 70} r={26} />
        <circle cx={x + 26} cy={y - 70} r={26} />
      </g>
    </g>
  );
}

function Lamp({ on }: { on: boolean }) {
  return (
    <g>
      <path d="M120 0 V140" stroke="#3f3f46" strokeWidth={4} />
      <path d="M90 175 Q90 138 120 138 Q150 138 150 175Z" fill="#10b981" />
      <ellipse cx={120} cy={175} rx={18} ry={8} fill={on ? "#fff3c4" : "#d4d4d8"} />
    </g>
  );
}

function StreetLamp({ x, glow }: { x: number; glow: string }) {
  return (
    <g>
      <path d={`M${x} 340 V190`} stroke="#3f3f46" strokeWidth={8} />
      <circle cx={x} cy={185} r={60} fill={glow} />
      <circle cx={x} cy={185} r={11} fill="#fff3c4" />
    </g>
  );
}

function Sleeping({ temperature }: { temperature: number }) {
  return (
    <g>
      <rect x={130} y={240} width={30} height={160} rx={8} fill="#6b4a33" />
      <rect x={145} y={310} width={490} height={60} rx={14} fill="#f4efe6" />
      <rect x={145} y={355} width={490} height={24} fill="#6b4a33" />
      <ellipse cx={235} cy={300} rx={70} ry={28} fill="#fff" />
      <Head x={240} y={275} rotate={-18} asleep />
      <g className="now-breathe" style={{ transformOrigin: "450px 355px" }}>
        {/* a thick duvet in winter, a thin sheet when it is hot */}
        <path
          d={temperature < 22 ? "M265 355 Q270 270 360 268 Q450 255 540 285 Q635 295 635 355Z" : "M320 355 Q330 295 400 295 Q500 285 560 305 Q630 320 635 355Z"}
          fill={temperature < 22 ? "#3f6fb5" : "#8fd3c1"}
        />
      </g>
      {temperature >= 22 && <Fan x={715} y={300} />}
    </g>
  );
}

function Fan({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x} ${y} V400 M${x - 28} 400 H${x + 28}`} stroke="#52525b" strokeWidth={8} strokeLinecap="round" />
      <circle cx={x} cy={y} r={42} fill="#e4e4e7" opacity={0.85} />
      <g className="now-spin" style={{ transformOrigin: `${x}px ${y}px` }} fill="#71717a">
        {[0, 120, 240].map((angle) => (
          <ellipse key={angle} cx={x} cy={y - 20} rx={11} ry={20} transform={`rotate(${angle} ${x} ${y})`} />
        ))}
      </g>
      <circle cx={x} cy={y} r={8} fill="#3f3f46" />
    </g>
  );
}

function Zzz() {
  return (
    <g fill="#fff" fontWeight={700}>
      {[[295, 225, 24], [325, 190, 32], [362, 148, 42]].map(([x, y, size], i) => (
        <text key={size} x={x} y={y} fontSize={size} className="now-float" style={{ animationDelay: `${i * 0.6}s` }}>
          z
        </text>
      ))}
    </g>
  );
}

function Breakfast({ wear }: { wear: Outfit }) {
  return (
    <g>
      <Seated wear={wear} />
      <Table />
      <Limb d="M365 265 L325 305 L345 315" color={wear.top} />
      <g className="now-sip">
        <Limb d="M435 265 L480 295 L450 275" color={wear.sleeve} />
        <Mug x={425} y={245} />
      </g>
      <ellipse cx={300} cy={318} rx={52} ry={10} fill="#fff" />
      <ellipse cx={290} cy={314} rx={20} ry={8} fill="#fde68a" />
      <circle cx={290} cy={313} r={6} fill="#f59e0b" />
      <rect x={315} y={305} width={24} height={12} rx={4} fill="#d9a066" />
    </g>
  );
}

function Working({ wear }: { wear: Outfit }) {
  return (
    <g>
      <Seated wear={wear} />
      <Table />
      <g className="now-type">
        <Limb d="M365 265 L330 310 L370 312" color={wear.sleeve} />
      </g>
      <g className="now-type" style={{ animationDelay: "0.15s" }}>
        <Limb d="M435 265 L470 310 L430 312" color={wear.sleeve} />
      </g>
      <path d="M340 320 L350 250 H450 L460 320Z" fill="#a1a1aa" />
      <circle cx={400} cy={285} r={9} fill="#10b981" />
      <rect x={225} y={215} width={100} height={70} rx={6} fill="#18181b" />
      <path d="M237 232 h40 M247 245 h55 M247 258 h30 M237 271 h48" stroke="#34d399" strokeWidth={5} strokeLinecap="round" />
      <rect x={268} y={285} width={14} height={35} fill="#52525b" />
      <Mug x={520} y={286} />
    </g>
  );
}

function Studying({ wear, topic }: { wear: Outfit; topic: string }) {
  return (
    <g>
      {topic && (
        <g>
          <rect x={200} y={60} width={260} height={56} rx={8} fill="#27403a" stroke="#8a5a3b" strokeWidth={6} />
          <text x={330} y={95} textAnchor="middle" fontSize={20} fill="#f4f4f5">
            {topic.length > 22 ? `${topic.slice(0, 21)}…` : topic}
          </text>
        </g>
      )}
      <Seated wear={wear} />
      <Table />
      <Limb d="M365 265 L325 310 L355 305" color={wear.sleeve} />
      <Limb d="M435 265 L475 310 L445 305" color={wear.sleeve} />
      <path d="M400 318 Q365 290 325 305 L325 260 Q365 248 400 272 Q435 248 475 260 L475 305 Q435 290 400 318Z" fill="#fdfaf3" stroke="#6366f1" strokeWidth={4} />
      <path d="M400 272 V318 M338 272 l45 8 M338 287 l45 8 M417 280 l45 -8 M417 295 l45 -8" stroke="#a1a1aa" strokeWidth={3} />
      {[["#ef4444", 300], ["#f59e0b", 284], ["#10b981", 268]].map(([color, y]) => (
        <rect key={color} x={215} y={Number(y) + 4} width={80} height={16} rx={3} fill={String(color)} />
      ))}
      <Mug x={525} y={286} />
    </g>
  );
}

function Chilling({ wear }: { wear: Outfit }) {
  return (
    <g>
      <rect x={220} y={215} width={360} height={130} rx={34} fill="#5b4b8a" />
      <Torso x={400} y={245} wear={wear} />
      <Head x={400} y={195} />
      <rect x={225} y={315} width={350} height={65} rx={18} fill="#6d5aa6" />
      <rect x={195} y={270} width={60} height={115} rx={22} fill="#5b4b8a" />
      <rect x={545} y={270} width={60} height={115} rx={22} fill="#5b4b8a" />
      <Limb d="M375 330 L340 345 L335 405" color="#334155" width={30} />
      <Limb d="M425 330 L460 345 L465 405" color="#334155" width={30} />
      <Limb d="M365 270 L335 310 L385 318" color={wear.sleeve} />
      <Limb d="M435 270 L465 310 L415 318" color={wear.sleeve} />
      {/* game controller */}
      <rect x={370} y={303} width={60} height={30} rx={15} fill="#18181b" />
      <circle cx={385} cy={318} r={5} fill="#10b981" />
      <circle cx={415} cy={318} r={5} fill="#f97362" />
    </g>
  );
}

function Commuting({ wear, darkness, homeward }: { wear: Outfit; darkness: number; homeward: boolean }) {
  return (
    // mirrored on the way home, so the car drives back the other way
    <g transform={homeward ? "translate(800 0) scale(-1 1)" : undefined}>
      <path d="M0 405 H800" className="now-road" stroke="#f4f4f5" strokeWidth={8} strokeDasharray="50 40" />
      <g className="now-bounce">
        <path d="M250 300 L300 200 Q310 185 335 185 H480 Q505 185 520 205 L570 300Z" fill="#0f9d74" />
        <path d="M290 290 L322 212 Q328 203 342 203 H470 Q486 203 496 217 L535 290Z" fill="#bfe6fb" />
        {/* seen from the side, looking down the road */}
        <rect x={340} y={232} width={22} height={60} rx={10} fill="#3f3f46" />
        <rect x={376} y={262} width={22} height={24} fill={SKIN} />
        <path d="M356 300 V292 Q358 274 388 274 Q416 276 418 300Z" fill={wear.top} />
        <ProfileHead x={390} y={245} />
        <ellipse cx={468} cy={278} rx={9} ry={27} transform="rotate(-20 468 278)" fill="none" stroke="#27272a" strokeWidth={8} />
        <Limb d="M388 290 L425 302 L466 268" color={wear.sleeve} width={17} />
        <circle cx={466} cy={268} r={9} fill={SKIN} />
        <rect x={190} y={285} width={440} height={85} rx={36} fill="#10b981" />
        <rect x={595} y={310} width={28} height={20} rx={8} fill="#fff3c4" />
        {darkness > 0.25 && <path d="M620 312 L790 290 V370 L620 330Z" fill="#fff3c4" opacity={0.45} />}
        {[285, 530].map((x) => (
          <g key={x}>
            <circle cx={x} cy={370} r={38} fill="#18181b" />
            <g className="now-spin" style={{ transformOrigin: `${x}px 370px` }}>
              <circle cx={x} cy={370} r={17} fill="#d4d4d8" />
              <path d={`M${x - 15} 370 H${x + 15} M${x} 355 V385`} stroke="#71717a" strokeWidth={5} />
            </g>
          </g>
        ))}
      </g>
    </g>
  );
}

function Padel({ wear }: { wear: Outfit }) {
  return (
    <g>
      {/* glass walls and net */}
      <g stroke="#e4e4e7" strokeWidth={4} opacity={0.7}>
        <path d="M0 210 H800 M0 210 V340 M133 210 V340 M266 210 V340 M400 210 V340 M533 210 V340 M666 210 V340 M797 210 V340" />
      </g>
      <path d="M30 390 H770 M400 340 V450" stroke="#fff" strokeWidth={4} fill="none" />
      <Limb d="M320 320 L295 360 L275 400" color="#27272a" width={24} />
      <Limb d="M350 320 L385 355 L390 405" color="#27272a" width={24} />
      <Torso x={335} y={235} wear={wear} />
      <Head x={335} y={185} />
      <Limb d="M300 255 L260 285 L240 260" color={wear.sleeve} />
      <g className="now-swing" style={{ transformOrigin: "370px 250px" }}>
        <Limb d="M370 255 L425 270 L450 235" color={wear.sleeve} />
        <path d="M448 240 L465 215" stroke="#18181b" strokeWidth={10} />
        <ellipse cx={485} cy={187} rx={30} ry={38} transform="rotate(35 485 187)" fill="#f97362" />
        {[[478, 172], [494, 182], [480, 190], [470, 200], [488, 204]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r={3.5} fill="#7f2d22" />
        ))}
      </g>
      <g className="now-ball">
        <circle cx={545} cy={175} r={13} fill="#d9f43b" />
      </g>
    </g>
  );
}
