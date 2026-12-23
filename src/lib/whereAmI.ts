import { climate, weekPlan, whereAmIData } from "@/data/whereAmI";

export type Season = "winter" | "spring" | "summer" | "autumn";
export type Weather = "clear" | "cloudy" | "rainy" | "dusty";

export type Moment = {
  year: number;
  /** 0-11 */
  month: number;
  date: number;
  /** 0 = Sunday */
  weekday: number;
  /** Minutes since midnight */
  minutes: number;
};

/** The wall clock in my time zone, whatever the visitor's own time zone is. */
export function getMoment(now: Date): Moment {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: whereAmIData.timeZone,
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      hourCycle: "h23",
    })
      .formatToParts(now)
      .map((part) => [part.type, Number(part.value)])
  );

  return {
    year: parts.year,
    month: parts.month - 1,
    date: parts.day,
    weekday: new Date(Date.UTC(parts.year, parts.month - 1, parts.day)).getUTCDay(),
    minutes: parts.hour * 60 + parts.minute,
  };
}

export const toMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

export const formatTime = (minutes: number) => {
  const hours = Math.floor(minutes / 60);
  const rest = String(minutes % 60).padStart(2, "0");
  return `${hours % 12 || 12}:${rest} ${hours < 12 ? "AM" : "PM"}`;
};

export function getSlot(weekday: number, minutes: number) {
  const plan = weekPlan[weekday];
  return plan.findLast((slot) => toMinutes(slot.from) <= minutes) ?? plan[0];
}

export const getSeason = (month: number): Season =>
  (["winter", "spring", "summer", "autumn"] as const)[Math.floor(((month + 1) % 12) / 3)];

/** Picked from the date, so every visitor sees the same weather on the same day. */
export function getWeather({ year, month, date }: Moment): Weather {
  const seed = Math.sin(year * 372 + month * 31 + date) * 10000;
  const roll = seed - Math.floor(seed);
  const { rainy, cloudy, dusty } = climate[month];

  if (roll < rainy) return "rainy";
  if (roll < rainy + cloudy) return "cloudy";
  if (roll < rainy + cloudy + dusty) return "dusty";
  return "clear";
}

/** Coolest around sunrise, warmest around 2 PM. */
export function getTemperature({ month, minutes }: Moment): number {
  const { high, low, sunrise } = climate[month];
  const hour = minutes / 60;
  const peak = 14;
  const rising = hour >= sunrise && hour <= peak;
  const progress = rising
    ? (hour - sunrise) / (peak - sunrise)
    : ((hour - peak + 24) % 24) / (sunrise - peak + 24);
  const eased = (1 - Math.cos(Math.PI * progress)) / 2;

  return Math.round(rising ? low + (high - low) * eased : high - (high - low) * eased);
}

export type Light = {
  top: string;
  bottom: string;
  /** 0 at full daylight, 1 at full night */
  darkness: number;
  /** Position across the sky, 0-1, and whether it is the sun or the moon */
  orb: { isSun: boolean; progress: number };
};

const SKY = {
  night: ["#0b1026", "#1e2a4a"],
  dawn: ["#5b6bb5", "#f7b08a"],
  day: ["#4fa8e8", "#bfe6fb"],
  dusk: ["#3f3d7a", "#f4845f"],
} as const;

const mix = (from: string, to: string, amount: number) => {
  const channel = (hex: string, i: number) => parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16);
  const rgb = [0, 1, 2].map((i) =>
    Math.round(channel(from, i) + (channel(to, i) - channel(from, i)) * amount)
  );
  return `#${rgb.map((value) => value.toString(16).padStart(2, "0")).join("")}`;
};

export function getLight({ month, minutes }: Moment): Light {
  const { sunrise, sunset } = climate[month];
  const hour = minutes / 60;

  // [hour, sky, darkness]; the sky blends linearly between neighbours.
  const keyframes: [number, keyof typeof SKY, number][] = [
    [0, "night", 1],
    [sunrise - 1, "night", 1],
    [sunrise, "dawn", 0.4],
    [sunrise + 1.5, "day", 0],
    [sunset - 1.5, "day", 0],
    [sunset, "dusk", 0.35],
    [sunset + 1.2, "night", 1],
    [24, "night", 1],
  ];
  const next = keyframes.findIndex(([at]) => at > hour);
  const [fromHour, fromSky, fromDark] = keyframes[next - 1];
  const [toHour, toSky, toDark] = keyframes[next];
  const amount = (hour - fromHour) / (toHour - fromHour);

  const isSun = hour >= sunrise && hour < sunset;
  const progress = isSun
    ? (hour - sunrise) / (sunset - sunrise)
    : ((hour - sunset + 24) % 24) / (sunrise - sunset + 24);

  return {
    top: mix(SKY[fromSky][0], SKY[toSky][0], amount),
    bottom: mix(SKY[fromSky][1], SKY[toSky][1], amount),
    darkness: fromDark + (toDark - fromDark) * amount,
    orb: { isSun, progress },
  };
}
