import { CARE } from "./care.js";
import { isDay } from "./dates.js";
import { SUBJECTS, lessonOf, subjectOf } from "./subjects.js";

/**
 * Everything a person does here, as plain data. New versions only add keys, in clean().
 * Never rename or drop one, or something of theirs is lost.
 *
 * seen: subject -> lesson -> the day it was watched
 * now:  subject -> the lesson whose task is the daily step
 * done: day -> subject -> the step that was ticked
 */
const text = (v, n) => (typeof v === "string" ? v.trim().slice(0, n) : "");
const map = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
export const uid = () => Math.random().toString(36).slice(2, 10);

/** Whatever comes in from storage or a file, this is what comes out. */
export function clean(o) {
  o = map(o);
  const out = { v: 1, seen: {}, now: {}, done: {}, plan: [], care: {}, lang: o.lang === "en" ? "en" : "hi" };
  for (const s of SUBJECTS) {
    // Lessons that are not on the site any more stay saved.
    const seen = Object.entries(map(map(o.seen)[s.id])).filter(([k, d]) => /^[a-z0-9-]{1,80}$/.test(k) && isDay(d));
    if (seen.length) out.seen[s.id] = Object.fromEntries(seen);
    const now = map(o.now)[s.id];
    if (lessonOf(s, now) && out.seen[s.id]?.[now]) out.now[s.id] = now;
  }
  for (const [d, row] of Object.entries(map(o.done))) {
    if (!isDay(d)) continue;
    const kept = Object.entries(map(row)).filter(([a, t]) => subjectOf(a) && text(t, 120));
    if (kept.length) out.done[d] = Object.fromEntries(kept.map(([a, t]) => [a, text(t, 120)]));
  }
  for (const p of Array.isArray(o.plan) ? o.plan : []) {
    if (isDay(p?.d) && text(p.t, 120)) out.plan.push({ id: /^[a-z0-9]{1,20}$/.test(p.id) ? p.id : uid(), d: p.d, t: text(p.t, 120), at: /^([01]\d|2[0-3]):[0-5]\d$/.test(p.at) ? p.at : "", ok: !!p.ok });
  }
  for (const c of CARE) {
    const mine = map(map(o.care)[c.key]);
    const every = Number.isFinite(mine.every) ? mine.every : c.every;
    out.care[c.key] = { on: !!mine.on, every: Math.min(240, Math.max(10, Math.round(every))) };
  }
  return out;
}

export const seenOf = (s, id) => s?.seen[id] || {};
export const watched = (s, subject) => subject.lessons.filter((l) => seenOf(s, subject.id)[l.slug]).length;
/** The first lesson of a subject that was not watched yet. */
export const nextOf = (s, subject) => subject.lessons.find((l) => !seenOf(s, subject.id)[l.slug]);
/** The daily step: the task of the lesson watched last. */
export const stepOf = (s, subject) => lessonOf(subject, s.now[subject.id])?.task;

export function watch(s, id, slug, day) {
  (s.seen[id] ||= {})[slug] = day;
  s.now[id] = slug;
}
export function unwatch(s, id, slug) {
  delete s.seen[id]?.[slug];
  if (s.now[id] !== slug) return;
  const last = Object.entries(seenOf(s, id)).filter(([k]) => lessonOf(subjectOf(id), k)).sort((a, b) => a[1].localeCompare(b[1])).pop();
  if (last) s.now[id] = last[0];
  else delete s.now[id];
}

/** A subject counts on a day when its step was ticked or a lesson was watched. */
export const active = (s, id, d) => !!s.done[d]?.[id] || Object.values(seenOf(s, id)).includes(d);
export const count = (s, id, days) => days.filter((d) => active(s, id, d)).length;

/** Things with a time come first, in order. The rest keep the order they were written in. */
export const planOf = (s, d) => s.plan.filter((p) => p.d === d).sort((a, b) => (a.at || "99").localeCompare(b.at || "99"));

/** One sentence about a week: what got nothing, or the least. */
export function weekLine(s, days, today) {
  const past = days.filter((d) => d <= today);
  const rows = SUBJECTS.map((x) => ({ name: x.name, n: count(s, x.id, past) }));
  const none = rows.filter((r) => !r.n);
  if (none.length === rows.length) return days.includes(today) ? "Nothing yet this week" : "Nothing that week";
  if (none.length > 1) return `Only ${rows.find((r) => r.n).name.toLowerCase()} so far`;
  if (none.length) return `${none[0].name} got nothing`;
  const low = Math.min(...rows.map((r) => r.n));
  const least = rows.filter((r) => r.n === low);
  return least.length > 1 ? "A balanced week" : `${least[0].name} got the least`;
}
