"use client";

import { useEffect, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";

const browser = typeof window !== "undefined";
if (browser) {
  gsap.registerPlugin(MorphSVGPlugin);
  gsap.config({ nullTargetWarn: false });
}
export { gsap };

/** People who ask their device for less motion get the end state straight away. */
export const calm = () => browser && matchMedia("(prefers-reduced-motion: reduce)").matches;
export const useIso = browser ? useLayoutEffect : useEffect;

// While a wave covers the page, new parts wait for it.
let open = 0;
export const holdFor = (seconds) => (open = performance.now() + seconds * 1000);
const wait = () => Math.max(0, (open - performance.now()) / 1000);

/** A page has arrived: the headline forms out of the light, the rest comes up from below. */
export function enter(page) {
  if (calm()) return () => {};
  const c = gsap.context(() => {
    const delay = wait();
    gsap.from(page.querySelectorAll("h1 .ch"), { autoAlpha: 0, scaleX: 1.9, color: "#99ddfd", transformOrigin: "0% 60%", duration: 0.45, delay, stagger: { amount: 0.22 }, ease: "power2.out", clearProps: "all" });
    const parts = [...page.querySelectorAll("[data-in]")].slice(0, 24);
    if (parts.length) gsap.from(parts, { y: 56, scale: 0.97, autoAlpha: 0, duration: 0.55, delay, stagger: { amount: Math.min(0.3, parts.length * 0.04) }, ease: "power3.out", clearProps: "transform,opacity,visibility" });
  });
  return () => c.revert();
}

/** Small sparks fly out of something. */
export function sparks(el, n = 12, far = 60) {
  const layer = document.getElementById("fx");
  if (!el || !layer || calm()) return;
  const b = el.getBoundingClientRect();
  const [x, y] = [b.left + b.width / 2, b.top + b.height / 2];
  for (let i = 0; i < n; i++) {
    const e = document.createElement("i");
    const a = (i / n) * Math.PI * 2 + Math.random() * 0.4;
    const d = far * (0.7 + Math.random() * 0.5);
    const z = 5 + Math.random() * 6;
    e.style.cssText = `width:${z}px;height:${z}px;background:${["#99ddfd", "#fff", "#8f7bff"][i % 3]}`;
    layer.append(e);
    gsap.timeline({ onComplete: () => e.remove() })
      .set(e, { x: x - z / 2, y: y - z / 2 })
      .to(e, { x: x + Math.cos(a) * d, y: y + Math.sin(a) * d, duration: 0.5, ease: "power3.out" })
      .to(e, { scale: 0, duration: 0.25 }, 0.32);
  }
}

/** Every press squashes and springs back. One listener for the whole page. */
export function useTouch() {
  useEffect(() => {
    let held = null;
    const free = () => {
      if (held) gsap.to(held, { scale: 1, duration: 0.6, ease: "elastic.out(1.1,.45)", overwrite: "auto", clearProps: "transform" });
      held = null;
    };
    const down = (e) => {
      const el = e.target.closest?.("button, a.btn, a.tile, .tabs a");
      if (!el || el.disabled || e.button > 0 || calm()) return;
      held = el;
      gsap.to(el, { scale: el.offsetWidth > 260 ? 0.975 : 0.92, duration: 0.12, ease: "power2.out", overwrite: "auto" });
    };
    const opts = { capture: true, passive: true };
    const ends = ["pointerup", "pointercancel"];
    document.addEventListener("pointerdown", down, opts);
    ends.forEach((t) => document.addEventListener(t, free, opts));
    return () => {
      document.removeEventListener("pointerdown", down, opts);
      ends.forEach((t) => document.removeEventListener(t, free, opts));
    };
  }, []);
}

/** A closed curve with soft petals. Every one has the same points, so any two can morph. */
export function petal(r, lobes, amp, n = 48) {
  const P = Array.from({ length: n }, (_, i) => {
    const t = (i / n) * Math.PI * 2;
    const q = r * (1 + amp * Math.cos(lobes * t));
    return [100 + q * Math.cos(t), 100 + q * Math.sin(t)];
  });
  const f = (v) => v.toFixed(2);
  return `${P.reduce((d, b, i) => {
    const [a, c, e] = [P[(i - 1 + n) % n], P[(i + 1) % n], P[(i + 2) % n]];
    return `${d}C${[b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]].map(f).join(" ")}`;
  }, `M${f(P[0][0])} ${f(P[0][1])}`)}Z`;
}
