"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ICONS } from "@/lib/icons";
import { lookOf } from "@/lib/grounds";
import { calm, gsap, holdFor, useIso } from "@/lib/motion";

const root = () => document.documentElement;
const look = lookOf;
const ORDER = ["/learn", "/today", "/week", "/reminders"];
/** Where a page stands from left to right. A lesson is to the right of its subject. */
const place = (path) => {
  const at = ORDER.findIndex((p) => path.startsWith(p));
  return at < 0 ? at : at + (path.split("/").length - 2) * 0.1;
};
const TIME = 0.6;

/**
 * Between pages a wave of light crosses the whole screen, and the page behind it takes the colour
 * of the next one. On the way, the icon of the old page bends into the icon of the new one.
 */
export default function Wave() {
  const path = usePathname();
  const router = useRouter();
  const el = useRef(null);
  const run = useRef({ on: false, from: path, to: null, pushed: false });

  const flood = useRef(null);
  flood.current = (to, push) => {
    const r = run.current;
    r.to = to;
    if (r.on) {
      // Someone changed their mind while the wave was running.
      if (push && r.pushed) router.push(to);
      return;
    }
    Object.assign(r, { on: true, pushed: !push, here: !push, full: false });
    const [wave, art] = [el.current.querySelector(".wave"), el.current.querySelector("svg")];
    const back = place(to) < place(r.from);
    const tall = innerHeight > innerWidth;
    const [axis, far, sign] = [tall ? "Y" : "X", tall ? innerHeight : innerWidth, back ? -1 : 1];
    const [ground, icon] = look(to);
    Object.assign(el.current.dataset, { ground, dir: tall ? (back ? "down" : "up") : back ? "right" : "left" });
    const shape = (n) => ICONS[n][0] || ICONS[n][1];
    const part = art.firstChild;
    part.setAttribute("d", shape(look(r.from)[1]));
    holdFor(TIME * 0.75);
    if (!push) root().dataset.leaving = "";
    gsap.set(el.current, { autoAlpha: 1 });
    // The browser moves the wave by itself, so it stays smooth while the next page is being drawn.
    const at = (n) => ({ transform: `translate${axis}(${n * far * sign}px)` });
    const sweep = wave.animate([at(1), at(-1)], { duration: TIME * 1000, easing: "cubic-bezier(.4,.1,.35,1)", fill: "both" });
    gsap.timeline()
      .fromTo(art, { scale: 0.5, autoAlpha: 0, rotation: -10 * sign }, { scale: 1, autoAlpha: 1, rotation: 0, duration: 0.24, ease: "back.out(1.5)" }, 0.14)
      .to(part, { morphSVG: shape(icon), duration: 0.3, ease: "power2.inOut" }, 0.2)
      .add(() => {
        if (r.pushed) return;
        r.pushed = true;
        root().dataset.leaving = "";
        if (r.to === location.pathname) r.here = true;
        else router.push(r.to);
        // A page that does not come must not leave an empty screen.
        r.late = setTimeout(done, 6000);
      }, TIME * 0.62);
    sweep.onfinish = () => {
      r.full = true;
      root().dataset.ground = look(r.to)[0];
      root().dataset.dir = el.current.dataset.dir;
      if (r.here) done();
      gsap.to(art, { scale: 1.5, autoAlpha: 0, duration: 0.2, ease: "power2.in" });
      sweep.cancel();
      gsap.set(wave, { [axis.toLowerCase()]: far * 2 * sign, onComplete: () => gsap.set(wave, { clearProps: "transform" }) });
      gsap.set(el.current, { autoAlpha: 0, delay: 0.22 });
    };
  };

  const done = () => {
    clearTimeout(run.current.late);
    run.current.on = false;
    delete root().dataset.leaving;
  };

  useIso(() => {
    const r = run.current;
    const ground = look(path)[0];
    if (r.on) {
      r.here = true;
      if (r.full) {
        root().dataset.ground = ground;
        done();
      }
    } else if (r.from === path || calm() || root().dataset.ground === ground) root().dataset.ground = ground;
    else flood.current(path, false);
    r.from = path;
  }, [path]);

  useEffect(() => {
    const on = (e) => {
      const a = e.target.closest?.("a[href^='/']");
      if (!a || calm() || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target) return;
      const to = a.getAttribute("href");
      // Pages of the same colour change without a wave.
      if (place(to) < 0 || (!run.current.on && look(to)[0] === root().dataset.ground)) return;
      e.preventDefault();
      flood.current(to, true);
    };
    addEventListener("click", on, true);
    return () => {
      removeEventListener("click", on, true);
      delete root().dataset.ground;
      delete root().dataset.leaving;
    };
  }, []);

  return (
    <div className="flood" ref={el} aria-hidden>
      <div className="wave" />
      <svg viewBox="0 0 24 24"><path d={ICONS.today[0] || ICONS.today[1]} /></svg>
    </div>
  );
}
