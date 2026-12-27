const two = (n) => String(n).padStart(2, "0");
export const iso = (d) => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
// Noon, so that a clock change can never move a date to the day before.
export const asDate = (s) => new Date(`${s}T12:00`);
export const isDay = (s) => typeof s === "string" && /^\d{4}-\d\d-\d\d$/.test(s) && !isNaN(asDate(s));
export const plus = (s, n) => {
  const d = asDate(s);
  d.setDate(d.getDate() + n);
  return iso(d);
};
export const today = () => iso(new Date());
/** The seven days of the week that `s` is in, from Monday. */
export const weekOf = (s) => {
  const monday = plus(s, -((asDate(s).getDay() + 6) % 7));
  return Array.from({ length: 7 }, (_, i) => plus(monday, i));
};
const show = (s, how) => asDate(s).toLocaleDateString("en-IN", how);
export const longDay = (s) => show(s, { weekday: "long", day: "numeric", month: "long" });
export const shortDay = (s) => show(s, { day: "numeric", month: "short" });
export const letterOf = (s) => "SMTWTFS"[asDate(s).getDay()];
export const clock12 = (t) => {
  const [h, m] = t.split(":").map(Number);
  return `${h % 12 || 12}:${two(m)} ${h < 12 ? "am" : "pm"}`;
};
