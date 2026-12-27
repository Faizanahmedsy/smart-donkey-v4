"use client";

import { useEffect, useRef } from "react";
import { calm, gsap } from "@/lib/motion";

/**
 * The donkey. His eyes follow the pointer, he blinks, and his ears go up with `mood`:
 * 0 is sleepy, 1 is proud.
 */
export default function Donkey({ mood = 0.6, className = "", still }) {
  const el = useRef(null);

  useEffect(() => {
    const ears = el.current.querySelectorAll(".dk-ear");
    const drop = 34 * (1 - mood);
    const to = (i) => ({ rotation: i ? drop : -drop, svgOrigin: i ? "262 138" : "138 138" });
    ears.forEach((e, i) => gsap.to(e, { ...to(i), duration: calm() ? 0 : 0.9, ease: "elastic.out(1,.5)" }));
    gsap.to(el.current.querySelector(".dk-smile"), { attr: { d: `M158 318Q200 ${318 + 10 + mood * 30} 242 318` }, duration: calm() ? 0 : 0.4 });
  }, [mood]);

  useEffect(() => {
    if (still || calm()) return;
    const root = el.current;
    const lids = root.querySelectorAll(".dk-lid");
    const pupils = root.querySelector(".dk-look");
    const blink = gsap.timeline({ repeat: -1, repeatDelay: 3.4 }).to(lids, { scaleY: 1, duration: 0.08, transformOrigin: "50% 0%" }).to(lids, { scaleY: 0, duration: 0.12 });
    const ear = root.querySelectorAll(".dk-tip");
    const flick = gsap.timeline({ repeat: -1, repeatDelay: 5.3, delay: 2 }).to(ear[1], { rotation: 9, svgOrigin: "262 138", duration: 0.09, yoyo: true, repeat: 3 });
    const [x, y] = [gsap.quickTo(pupils, "x", { duration: 0.4 }), gsap.quickTo(pupils, "y", { duration: 0.4 })];
    const move = (e) => {
      const b = root.getBoundingClientRect();
      const [dx, dy] = [e.clientX - b.left - b.width / 2, e.clientY - b.top - b.height / 2];
      const far = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, far / 200) * 11;
      x((dx / far) * reach);
      y((dy / far) * reach);
    };
    addEventListener("pointermove", move, { passive: true });
    return () => {
      blink.kill();
      flick.kill();
      removeEventListener("pointermove", move);
    };
  }, [still]);

  return (
    <svg ref={el} viewBox="0 0 400 400" className={`donkey ${className}`} aria-hidden>
      <g className="dk-ear"><g className="dk-tip">
        <path className="dk-fur" d="M118 150C78 122 58 62 76 14C82 0 98 0 108 10C142 42 160 96 158 142Z" />
        <path className="dk-in" d="M122 128C98 100 86 62 92 34C116 58 134 96 138 126Z" />
      </g></g>
      <g className="dk-ear"><g className="dk-tip">
        <path className="dk-fur" d="M282 150C322 122 342 62 324 14C318 0 302 0 292 10C258 42 240 96 242 142Z" />
        <path className="dk-in" d="M278 128C302 100 314 62 308 34C284 58 266 96 262 126Z" />
      </g></g>
      <path className="dk-fur" d="M200 98C262 98 304 134 304 194C304 226 296 250 296 292C296 350 256 388 200 388C144 388 104 350 104 292C104 250 96 226 96 194C96 134 138 98 200 98Z" />
      <path className="dk-mane" d="M162 108C156 84 166 66 176 58C178 68 182 74 188 78C190 62 200 48 214 42C212 54 216 62 222 68C230 64 238 64 244 68C238 78 240 94 238 108C226 146 214 158 200 170C190 156 170 140 162 108Z" />
      <path className="dk-nose" d="M200 252C258 252 300 278 300 318C300 362 258 392 200 392C142 392 100 362 100 318C100 278 142 252 200 252Z" />
      <ellipse className="dk-ink" cx="168" cy="290" rx="9" ry="12" transform="rotate(14 168 290)" />
      <ellipse className="dk-ink" cx="232" cy="290" rx="9" ry="12" transform="rotate(-14 232 290)" />
      <path className="dk-smile" d="M158 318Q200 346 242 318" />
      <circle className="dk-eye" cx="150" cy="206" r="36" /><circle className="dk-eye" cx="250" cy="206" r="36" />
      <g className="dk-look">
        <circle className="dk-ink" cx="153" cy="207" r="16" /><circle className="dk-ink" cx="247" cy="207" r="16" />
        <circle fill="#fff" cx="159" cy="200" r="5.500" /><circle fill="#fff" cx="253" cy="200" r="5.500" />
      </g>
      <g className="dk-lids">
        <rect className="dk-lid" x="113" y="169" width="74" height="74" rx="37" /><rect className="dk-lid" x="213" y="169" width="74" height="74" rx="37" />
      </g>
      <path className="dk-glass" d="M112 206a38 38 0 1 0 76 0a38 38 0 1 0-76 0M212 206a38 38 0 1 0 76 0a38 38 0 1 0-76 0M187 200Q200 190 213 200M113 198L98 190M287 198L302 190" />
    </svg>
  );
}
