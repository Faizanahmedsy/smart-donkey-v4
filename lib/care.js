import { LINES } from "./lines.js";

/** Small health reminders. All are off until chosen. `every` is in minutes. */
export const CARE = [
  { key: "water", icon: "drop", every: 60, name: "Water", todo: "Take a few sips." },
  { key: "eyes", icon: "eye", every: 20, name: "Eyes", todo: "Look at something far away for 20 seconds.", seconds: 20 },
  { key: "posture", icon: "posture", every: 45, name: "Posture", todo: "Back straight, shoulders loose." },
  { key: "stretch", icon: "stretch", every: 60, name: "Stretch", todo: "Stand up and walk a few steps." },
];

/** The funny lines live in Work Watch (utils/careLines.json there). A line added there also shows up here. */
export const SHARED = "https://work-watch.vercel.app/lines.json";

/** The shared lines in our shape, or null when something is missing from them. */
export function readLines(j) {
  const pick = (from) => Object.fromEntries(CARE.map((c) => [c.key, (Array.isArray(from?.[c.key]) ? from[c.key] : []).filter((l) => typeof l === "string" && l && l.length < 160)]));
  const out = { hi: pick(j?.reminders?.hindi), en: pick(j?.reminders?.english) };
  return CARE.every((c) => out.hi[c.key].length && out.en[c.key].length) ? out : null;
}

/** The next line for a reminder. It goes through all of them before one comes again. */
export function nextLine(key, lang, seen, lines) {
  const all = (lines || LINES)[lang][key];
  const left = all.filter((l) => !seen.includes(l));
  const from = left.length ? left : all;
  return from[Math.floor(Math.random() * from.length)];
}

/** Which reminders are due. `last` holds when each one last came, in milliseconds. */
export const due = (care, last, now) => CARE.filter((c) => care[c.key]?.on && now - (last[c.key] ?? now) >= care[c.key].every * 60000).map((c) => c.key);
