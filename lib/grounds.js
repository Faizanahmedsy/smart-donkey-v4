import { SUBJECTS, subjectOf } from "./subjects.js";

/** Every page has its own colour and picture. A lesson has those of its subject. */
const PAGES = { "/learn": ["violet", "book"], "/today": ["night", "today"], "/week": ["indigo", "stats"], "/reminders": ["haze", "bell"] };
export function lookOf(path) {
  const s = path.startsWith("/learn/") && subjectOf(path.split("/")[2]);
  return s ? [s.ground, s.icon] : PAGES[path] || PAGES["/learn"];
}

/** Runs before the first paint, so that a page never starts in another page's colour. */
export const FIRST = `(function(m){var p=location.pathname.split("/");document.documentElement.dataset.ground=m[p[1]=="learn"&&p[2]||p[1]]||"violet"})(${JSON.stringify({
  ...Object.fromEntries(Object.entries(PAGES).map(([p, [g]]) => [p.slice(1), g])),
  ...Object.fromEntries(SUBJECTS.map((s) => [s.id, s.ground])),
})})`;
