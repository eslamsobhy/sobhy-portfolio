"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { activities, whereAmIData } from "@/data/whereAmI";
import {
  formatTime,
  getLight,
  getMoment,
  getSeason,
  getSlot,
  getTemperature,
  getWeather,
  type Weather,
} from "@/lib/whereAmI";
import Scene from "./now/Scene";

gsap.registerPlugin(ScrollTrigger);

const WEATHER_LABELS: Record<Weather, string> = {
  clear: "Clear",
  cloudy: "Cloudy",
  rainy: "Rainy",
  dusty: "Dusty",
};

export default function WhereAmINow() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  // null until mounted: the server does not know what time it will be when the page is viewed.
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = setTimeout(tick, 0);
    const interval = setInterval(tick, 30_000);
    return () => {
      clearTimeout(first);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from([titleRef.current, cardRef.current], {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        immediateRender: false,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="now" className="relative bg-[#0a0a0a] py-28 lg:py-36">
      <div className="relative mx-auto max-w-4xl px-6 lg:px-8">
        <div ref={titleRef} className="mb-12 text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-emerald-400">
            {whereAmIData.subtitle}
          </span>
          <h2 className="text-4xl font-bold text-white sm:text-5xl">{whereAmIData.title}</h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-emerald-400" />
        </div>

        <div ref={cardRef} className="mx-auto max-w-[calc((100svh-11rem)*16/9)] overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50">
          {now ? (
            <Status now={now} />
          ) : (
            <div className="aspect-video animate-pulse bg-zinc-900" />
          )}
        </div>

        <p className="mt-4 text-center text-xs text-zinc-500">{whereAmIData.disclaimer}</p>
      </div>
    </section>
  );
}

function Status({ now }: { now: Date }) {
  const moment = getMoment(now);
  const slot = getSlot(moment.weekday, moment.minutes);
  const override = whereAmIData.statusOverride;
  const activity = override ?? slot.activity;
  const { label, emoji, captions } = activities[activity];
  const caption = captions[moment.date % captions.length];
  const season = getSeason(moment.month);
  const weather = getWeather(moment);
  const temperature = getTemperature(moment);
  const time = formatTime(moment.minutes);
  const topic = whereAmIData.currentlyStudying.trim();

  return (
    <>
      <Scene
        activity={activity}
        atOffice={!override && Boolean(slot.atOffice)}
        studyTopic={topic}
        light={getLight(moment)}
        season={season}
        weather={weather}
        temperature={temperature}
        label={`Cartoon of me: ${label.toLowerCase()} at ${time} in ${whereAmIData.city}`}
      />

      <div className="p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-2xl font-bold text-white">
              <span aria-hidden="true">{emoji} </span>
              {label}
            </p>
            <p className="mt-1 text-sm text-zinc-400">{caption}</p>
            {activity === "studying" && topic && (
              <p className="mt-3 inline-block rounded-full border border-emerald-500/30 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
                Currently studying: {topic}
              </p>
            )}
          </div>
          <div className="text-sm text-zinc-400 sm:text-right">
            <p className="font-mono text-lg text-emerald-400">{time}</p>
            <p>
              {whereAmIData.city} · {temperature}°C · {WEATHER_LABELS[weather]} {season}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
