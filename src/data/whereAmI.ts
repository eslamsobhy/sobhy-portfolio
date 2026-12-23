// Everything about the "Where am I now?" section that you might want to edit.

export type ActivityId =
  | "sleeping"
  | "brushing"
  | "dressing"
  | "commutingToWork"
  | "working"
  | "remote"
  | "breakfast"
  | "break"
  | "commutingHome"
  | "shower"
  | "chilling"
  | "studying"
  | "sportswear"
  | "padel"
  | "praying"
  | "family"
  | "friends";

export const whereAmIData = {
  title: "Where Am I Now?",
  subtitle: "A peek into my day",
  disclaimer:
    "Not live tracking: this is a cartoon guess based on my usual routine and the typical Cairo season.",
  /** What the floating bot says to invite visitors to this section. */
  botMessage: "Do you wanna know where I am now? Click me!",
  city: "Cairo",
  timeZone: "Africa/Cairo",
  /** What I am learning these days, e.g. "System design". Leave empty to hide it. */
  currentlyStudying: "BE Development...",
  /** Set to an activity id to pin it (e.g. during a holiday), or null to follow the schedule. */
  statusOverride: null as ActivityId | null,
};

export const activities: Record<
  ActivityId,
  { label: string; emoji: string; captions: string[] }
> = {
  sleeping: {
    label: "Sleeping",
    emoji: "😴",
    captions: ["Recharging. Bugs can wait until morning.", "Deep in REM, probably dreaming in TypeScript."],
  },
  brushing: {
    label: "Waking up",
    emoji: "🪥",
    captions: ["Brushing my teeth, still half asleep.", "Booting up."],
  },
  dressing: {
    label: "Getting dressed",
    emoji: "👕",
    captions: ["Picking today's outfit.", "Almost out the door."],
  },
  commutingToWork: {
    label: "Commuting to work",
    emoji: "🚗",
    captions: ["Somewhere in Cairo traffic.", "On the road with a good playlist."],
  },
  working: {
    label: "At the office",
    emoji: "💻",
    captions: ["Shipping front ends.", "In the zone. Probably arguing with a CSS layout."],
  },
  remote: {
    label: "Working from home",
    emoji: "🏡",
    captions: ["Same code, comfier chair.", "Home office day. The cat is reviewing my PR."],
  },
  breakfast: {
    label: "Having breakfast",
    emoji: "🍳",
    captions: ["Fuel first, then more code.", "One bite, one sip."],
  },
  break: {
    label: "On a break",
    emoji: "🥪",
    captions: ["Stepping away from the screen for an hour.", "Lunch and a breather."],
  },
  commutingHome: {
    label: "Heading home",
    emoji: "🚙",
    captions: ["Done for the day, now for the traffic.", "Homeward bound."],
  },
  shower: {
    label: "Taking a shower",
    emoji: "🚿",
    captions: ["Washing the day off.", "Where the best bug fixes show up."],
  },
  chilling: {
    label: "Chilling",
    emoji: "🛋️",
    captions: ["Off the clock.", "Feet up, notifications off."],
  },
  studying: {
    label: "Studying",
    emoji: "📚",
    captions: ["Learning something new.", "Reading docs, for fun this time."],
  },
  sportswear: {
    label: "Getting ready for padel",
    emoji: "🎽",
    captions: ["Kit on, racket packed.", "Lacing up for the match."],
  },
  praying: {
    label: "Praying",
    emoji: "🕌",
    captions: ["Friday prayer.", "Taking a quiet hour for Friday prayer."],
  },
  padel: {
    label: "Playing padel",
    emoji: "🎾",
    captions: ["Chasing a ball off the glass wall.", "On court. Replies may be delayed by a bandeja."],
  },
  family: {
    label: "With my family",
    emoji: "👨‍👩‍👦",
    captions: ["Family time comes first on Fridays.", "Good food and long conversations."],
  },
  friends: {
    label: "Out with friends",
    emoji: "🧋",
    captions: ["Catching up with the gang.", "Touching grass, with caffeine."],
  },
};

/** Each entry starts at `from` (24h clock) and lasts until the next one. Start every day at 00:00. */
export type DayPlan = { from: string; activity: ActivityId; atOffice?: boolean }[];

const officeDay: DayPlan = [
  { from: "07:00", activity: "brushing" },
  { from: "07:30", activity: "dressing" },
  { from: "08:00", activity: "commutingToWork" },
  { from: "09:30", activity: "working", atOffice: true },
  { from: "10:30", activity: "breakfast", atOffice: true },
  { from: "11:00", activity: "working", atOffice: true },
  { from: "12:30", activity: "break", atOffice: true },
  { from: "13:30", activity: "working", atOffice: true },
  { from: "17:30", activity: "commutingHome" },
  { from: "19:30", activity: "shower" },
];

const sleepIn: DayPlan = [{ from: "00:00", activity: "sleeping" }];

const quietEvening: DayPlan = [{ from: "23:00", activity: "studying" }];

const freeEvening: DayPlan = [{ from: "20:00", activity: "chilling" }, ...quietEvening];

/** Indexed by weekday: 0 = Sunday ... 6 = Saturday. */
export const weekPlan: DayPlan[] = [
  // Sunday
  [...sleepIn, ...officeDay, ...freeEvening],
  // Monday: padel 9:30 - 11:30 PM
  [
    ...sleepIn,
    ...officeDay,
    { from: "20:00", activity: "chilling" },
    { from: "21:00", activity: "sportswear" },
    { from: "21:30", activity: "padel" },
    { from: "23:30", activity: "shower" },
  ],
  // Tuesday: work from home
  [
    ...sleepIn,
    { from: "08:45", activity: "brushing" },
    { from: "09:30", activity: "remote" },
    { from: "10:30", activity: "breakfast" },
    { from: "11:00", activity: "remote" },
    { from: "12:30", activity: "break" },
    { from: "13:30", activity: "remote" },
    { from: "17:30", activity: "chilling" },
    ...quietEvening,
  ],
  // Wednesday
  [...sleepIn, ...officeDay, ...freeEvening],
  // Thursday: padel 9:00 PM - midnight
  [
    ...sleepIn,
    ...officeDay,
    { from: "20:00", activity: "chilling" },
    { from: "20:30", activity: "sportswear" },
    { from: "21:00", activity: "padel" },
  ],
  // Friday: family
  [
    { from: "00:00", activity: "shower" },
    { from: "00:30", activity: "chilling" },
    { from: "01:00", activity: "sleeping" },
    { from: "10:00", activity: "brushing" },
    { from: "10:30", activity: "breakfast" },
    { from: "11:30", activity: "family" },
    { from: "12:00", activity: "praying" },
    { from: "13:00", activity: "family" },
    { from: "16:00", activity: "studying" },
    { from: "18:00", activity: "family" },
    { from: "22:00", activity: "chilling" },
  ],
  // Saturday: friends
  [
    { from: "00:00", activity: "chilling" },
    { from: "01:00", activity: "sleeping" },
    { from: "10:00", activity: "brushing" },
    { from: "10:30", activity: "breakfast" },
    { from: "11:30", activity: "studying" },
    { from: "14:00", activity: "chilling" },
    { from: "17:00", activity: "friends" },
    { from: "23:00", activity: "chilling" },
  ],
];

/**
 * Typical Cairo climate per month, January first.
 * sunrise/sunset are local hours (daylight saving included); high/low are °C;
 * cloudy/rainy/dusty are the chance that a given day looks that way.
 */
export const climate = [
  { sunrise: 6.85, sunset: 17.25, high: 19, low: 10, cloudy: 0.3, rainy: 0.15, dusty: 0.05 },
  { sunrise: 6.6, sunset: 17.7, high: 21, low: 11, cloudy: 0.25, rainy: 0.12, dusty: 0.1 },
  { sunrise: 6.1, sunset: 18.0, high: 24, low: 13, cloudy: 0.2, rainy: 0.07, dusty: 0.2 },
  { sunrise: 5.5, sunset: 18.35, high: 29, low: 16, cloudy: 0.15, rainy: 0.03, dusty: 0.25 },
  { sunrise: 6.05, sunset: 19.7, high: 33, low: 20, cloudy: 0.1, rainy: 0, dusty: 0.15 },
  { sunrise: 5.9, sunset: 19.95, high: 35, low: 22, cloudy: 0.03, rainy: 0, dusty: 0.03 },
  { sunrise: 6.1, sunset: 19.95, high: 36, low: 24, cloudy: 0.03, rainy: 0, dusty: 0 },
  { sunrise: 6.4, sunset: 19.55, high: 36, low: 24, cloudy: 0.03, rainy: 0, dusty: 0 },
  { sunrise: 6.75, sunset: 18.9, high: 34, low: 22, cloudy: 0.05, rainy: 0, dusty: 0.03 },
  { sunrise: 6.95, sunset: 18.25, high: 30, low: 20, cloudy: 0.15, rainy: 0.03, dusty: 0.05 },
  { sunrise: 6.3, sunset: 17.05, high: 25, low: 15, cloudy: 0.25, rainy: 0.08, dusty: 0.03 },
  { sunrise: 6.7, sunset: 17.0, high: 21, low: 12, cloudy: 0.3, rainy: 0.13, dusty: 0.03 },
];
