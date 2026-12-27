"use client";

import { useEffect, useId, useRef } from "react";
import { calm, gsap } from "@/lib/motion";

const EYES = [118, 282];
const RIMS = "M48 92a70 70 0 1 0 140 0a70 70 0 1 0-140 0M212 92a70 70 0 1 0 140 0a70 70 0 1 0-140 0M184 72Q200 56 216 72M52 70L16 56M348 70L384 56";

/**
 * The donkey, as nothing but his eyes and glasses. The eyes follow the pointer and blink.
 * `mood`: low is sleepy (half shut), 1 is proud (smiling eyes).
 */
export default function Donkey({ mood = 0.6, className = "", still }) {
  const el = useRef(null);
  const id = useId().replace(/:/g, "");
  const rest = mood <= 0.35 ? 0.5 : 0;
  const happy = mood >= 0.95;

  useEffect(() => {
    const root = el.current;
    const lids = root.querySelectorAll(".dk-lid");
    gsap.set(lids, { scaleY: rest, transformOrigin: "50% 0%" });
    if (still || calm()) return;
    const blink = gsap.timeline({ repeat: -1, repeatDelay: 3.4, delay: 1.5 }).to(lids, { scaleY: 1, duration: 0.08 }).to(lids, { scaleY: rest, duration: 0.12 });
    const pupils = root.querySelector(".dk-look");
    const [x, y] = [gsap.quickTo(pupils, "x", { duration: 0.4 }), gsap.quickTo(pupils, "y", { duration: 0.4 })];
    const move = (e) => {
      const b = root.getBoundingClientRect();
      const [dx, dy] = [e.clientX - b.left - b.width / 2, e.clientY - b.top - b.height / 2];
      const far = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, far / 200) * 24;
      x((dx / far) * reach);
      y((dy / far) * reach);
    };
    addEventListener("pointermove", move, { passive: true });
    return () => {
      blink.kill();
      removeEventListener("pointermove", move);
    };
  }, [still, rest]);

  return (
    <svg ref={el} viewBox="0 0 400 180" className={`donkey ${className}`} aria-hidden>
      {EYES.map((cx) => (
        <g key={cx}>
          <clipPath id={`${id}${cx}`}><circle cx={cx} cy="92" r="66" /></clipPath>
          <circle className="dk-eye" cx={cx} cy="92" r="68" />
        </g>
      ))}
      <g className="dk-look" style={{ opacity: happy ? 0 : 1 }}>
        {EYES.map((cx) => <g key={cx}><circle className="dk-ink" cx={cx} cy="96" r="30" /><circle fill="#fff" cx={cx + 11} cy="84" r="10" /></g>)}
      </g>
      {happy && EYES.map((cx) => <path key={cx} className="dk-happy" d={`M${cx - 34} 108Q${cx} 62 ${cx + 34} 108`} />)}
      {EYES.map((cx) => <g key={cx} clipPath={`url(#${id}${cx})`}><rect className="dk-lid" x={cx - 70} y="22" width="140" height="140" /></g>)}
      <path className="dk-rim" d={RIMS} />
      <path className="dk-glass" d={RIMS} />
    </svg>
  );
}
