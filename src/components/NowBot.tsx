"use client";

import { useEffect, useState } from "react";
import { whereAmIData } from "@/data/whereAmI";

/** How long the section has to stay on screen to count, so scrolling past it doesn't. */
const ARRIVAL_MS = 1000;

/** A small robot that wanders along the bottom of the screen until the visitor finds the "Now" section. */
export default function NowBot() {
  const [found, setFound] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const section = document.getElementById("now");
    if (!section) return;

    let timer: ReturnType<typeof setTimeout>;
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) timer = setTimeout(() => setFound(true), ARRIVAL_MS);
      },
      // only the upper 70% of the screen counts, so a sliver at the bottom is not "there"
      { rootMargin: "0px 0px -30% 0px" }
    );
    observer.observe(section);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  if (found) return null;

  // Go to the top of the section, or centre the cartoon if the screen is too short to show it from there.
  const goToSection = () => {
    const section = document.getElementById("now");
    const scene = section?.querySelector("svg");
    if (!section) return;

    const fits = !scene || scene.getBoundingClientRect().bottom - section.getBoundingClientRect().top <= window.innerHeight;
    if (fits) section.scrollIntoView({ behavior: "smooth" });
    else scene.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div
      className={`now-patrol fixed bottom-5 right-4 z-40 w-44 transition-opacity sm:w-52 duration-300 ${
        inView ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <button
        type="button"
        onClick={goToSection}
        className="group mx-auto flex w-fit cursor-pointer flex-col items-center gap-2"
      >
        <span className="relative rounded-2xl border border-emerald-500/40 bg-zinc-900 px-3 py-1.5 text-center text-[11px] sm:px-4 sm:py-2 sm:text-xs font-medium leading-relaxed text-zinc-200 shadow-lg shadow-black/40 transition-colors group-hover:border-emerald-400">
          {whereAmIData.botMessage}
          <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-emerald-500/40 bg-zinc-900" />
        </span>
        <Bot />
      </button>
    </div>
  );
}

function Bot() {
  return (
    <svg viewBox="0 0 64 72" className="now-hover h-12 w-11 sm:h-16 sm:w-14 transition-transform group-hover:scale-110" aria-hidden="true">
      <path d="M32 14 V6" stroke="#71717a" strokeWidth={3} />
      <circle cx={32} cy={6} r={4} fill="#34d399" className="now-twinkle" />
      {/* head */}
      <rect x={10} y={14} width={44} height={30} rx={12} fill="#e4e4e7" />
      <rect x={16} y={20} width={32} height={18} rx={8} fill="#18181b" />
      <g fill="#34d399" className="now-blink">
        <circle cx={25} cy={29} r={4} />
        <circle cx={39} cy={29} r={4} />
      </g>
      {/* body and arms */}
      <rect x={18} y={46} width={28} height={18} rx={8} fill="#10b981" />
      <path d="M18 50 Q8 52 8 60" stroke="#a1a1aa" strokeWidth={5} fill="none" strokeLinecap="round" />
      <path className="now-wave" d="M46 50 Q58 48 57 38" stroke="#a1a1aa" strokeWidth={5} fill="none" strokeLinecap="round" />
      {/* thruster glow */}
      <ellipse cx={32} cy={68} rx={10} ry={3} fill="#34d399" className="now-twinkle" opacity={0.7} />
    </svg>
  );
}
