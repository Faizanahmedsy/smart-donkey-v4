import test from "node:test";
import assert from "node:assert/strict";
import { clean, count, nextOf, planOf, stepOf, unwatch, watch, watched, weekLine } from "./state.js";
import { SUBJECTS } from "./subjects.js";
import { due, nextLine, readLines } from "./care.js";
import { ICONS } from "./icons.js";
import { plus, weekOf } from "./dates.js";

const [money, talk, body] = SUBJECTS;
const D = "2026-12-22";

test("every lesson is complete, and nothing is there twice", () => {
  const all = SUBJECTS.flatMap((s) => s.lessons);
  for (const key of ["slug", "id", "title", "task"]) assert.equal(new Set(all.map((l) => l[key])).size, all.length, key);
  for (const l of all) {
    assert.match(l.id, /^[\w-]{11}$/);
    assert.match(l.slug, /^[a-z0-9-]+$/);
    assert.ok(l.by && l.channel.startsWith("https://www.youtube.com/@") && l.task.length <= 70 && l.qa.length === 2, l.slug);
  }
  for (const s of SUBJECTS) {
    assert.equal(s.lessons.length, 8);
    assert.ok(ICONS[s.icon] && s.title.length <= 60 && s.description.length <= 165, s.id);
  }
});
test("junk becomes an empty state", () => {
  for (const x of [null, 4, "a", [], { seen: 3, now: [], done: [], plan: {}, care: 1 }, { seen: { communication: { a: "x" } }, now: { communication: "a" } }]) {
    const s = clean(x);
    assert.deepEqual([s.seen, s.now, s.done, s.plan], [{}, {}, {}, []]);
  }
});
test("clean keeps everything it made itself", () => {
  const s = clean(null);
  watch(s, money.id, money.lessons[0].slug, D);
  s.done[D] = { [money.id]: "x" };
  s.plan.push({ id: "p", d: D, t: "Call", at: "09:30", ok: false });
  s.care.water = { on: true, every: 45 };
  s.lang = "en";
  assert.deepEqual(clean(JSON.parse(JSON.stringify(s))), s);
});
test("a watched lesson gives its task as the daily step, and undo takes it back", () => {
  const s = clean(null);
  assert.equal(stepOf(s, money), undefined);
  assert.equal(nextOf(s, money), money.lessons[0]);
  watch(s, money.id, money.lessons[0].slug, D);
  watch(s, money.id, money.lessons[1].slug, plus(D, 1));
  assert.equal(stepOf(s, money), money.lessons[1].task);
  assert.equal(watched(s, money), 2);
  unwatch(s, money.id, money.lessons[1].slug);
  assert.equal(stepOf(s, money), money.lessons[0].task);
  unwatch(s, money.id, money.lessons[0].slug);
  assert.equal(stepOf(s, money), undefined);
  assert.deepEqual(clean(s).seen, {});
});
test("weeks start on Monday, over a new year too", () => {
  assert.equal(weekOf("2026-12-27")[0], "2026-12-21");
  assert.equal(weekOf("2027-01-01")[0], "2026-12-28");
});
test("watching and ticking on one day count once, and the week line names what was ignored", () => {
  const s = clean(null);
  const w = weekOf(D);
  assert.equal(weekLine(s, w, "2026-12-26"), "Nothing yet this week");
  assert.equal(weekLine(s, w, "2027-01-26"), "Nothing that week");
  watch(s, money.id, money.lessons[0].slug, D);
  s.done[D] = { [money.id]: "x" };
  assert.equal(count(s, money.id, w), 1);
  assert.equal(weekLine(s, w, "2026-12-26"), "Only personal finance so far");
  s.done[D][talk.id] = "x";
  assert.equal(weekLine(s, w, "2026-12-26"), "Physical health got nothing");
  s.done["2026-12-23"] = { [talk.id]: "x", [body.id]: "x", [money.id]: "x" };
  assert.equal(weekLine(s, w, "2026-12-26"), "Physical health got the least");
  s.done["2026-12-24"] = { [body.id]: "x" };
  assert.equal(weekLine(s, w, "2026-12-26"), "A balanced week");
});
test("timed plans come first, in order", () => {
  const plan = [{ id: "1", d: "d", at: "" }, { id: "2", d: "d", at: "18:00" }, { id: "3", d: "d", at: "09:00" }];
  assert.deepEqual(planOf({ plan }, "d").map((p) => p.id), ["3", "2", "1"]);
});
test("reminders come when their minutes are over, never at once", () => {
  const { care } = clean({ care: { water: { on: true, every: 60 }, eyes: { on: true, every: 20 } } });
  assert.deepEqual(due(care, {}, 1e9), []);
  assert.deepEqual(due(care, { water: 0, eyes: 0 }, 20 * 60000), ["eyes"]);
  assert.deepEqual(due(care, { water: 0, eyes: 0 }, 60 * 60000), ["water", "eyes"]);
});
test("shared lines are used when they are good, and ours when they are not", () => {
  const good = { reminders: { hindi: { water: ["a"], eyes: ["b"], posture: ["c"], stretch: ["d"] }, english: { water: ["e"], eyes: ["f"], posture: ["g"], stretch: ["h"] } } };
  assert.equal(nextLine("water", "hi", [], readLines(good)), "a");
  for (const bad of [null, {}, { reminders: { hindi: { water: [] } } }, { reminders: { hindi: { water: [3] } } }]) {
    const l = readLines(bad);
    assert.equal(l, null);
    assert.ok(nextLine("water", "en", [], l));
  }
});
