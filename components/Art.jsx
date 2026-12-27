"use client";

import { useId } from "react";

// Glossy little objects, drawn here. Each takes a prefix so two copies never share a gradient.
const g = (id, a, b) => (
  <linearGradient id={id} x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
);

const DRAW = {
  wallet: (u) => (
    <>
      <defs>{g(`${u}a`, "#8f7bff", "#4a2bb8")}{g(`${u}b`, "#ffe58a", "#f0a918")}{g(`${u}c`, "#8ff0c4", "#1fae78")}</defs>
      <rect x="30" y="16" width="56" height="42" rx="7" fill={`url(#${u}c)`} transform="rotate(-9 58 37)" />
      <circle cx="80" cy="36" r="18" fill={`url(#${u}b)`} /><circle cx="80" cy="36" r="11" fill="none" stroke="#fff3bd" strokeWidth="3" />
      <rect x="12" y="38" width="94" height="68" rx="18" fill={`url(#${u}a)`} />
      <path d="M22 48h66" stroke="#fff" strokeOpacity=".45" strokeWidth="5" strokeLinecap="round" />
      <path d="M72 60h34v26H72a13 13 0 0 1 0-26z" fill="#3a1f99" /><circle cx="78" cy="73" r="6" fill={`url(#${u}b)`} />
    </>
  ),
  chat: (u) => (
    <>
      <defs>{g(`${u}a`, "#d68bff", "#7b22c9")}{g(`${u}b`, "#e2f6ff", "#6bb9ee")}</defs>
      <path d="M54 12h40a18 18 0 0 1 18 18v18a18 18 0 0 1-18 18l4 16-22-16H54a18 18 0 0 1-18-18V30a18 18 0 0 1 18-18z" fill={`url(#${u}b)`} />
      <path d="M26 38h46a20 20 0 0 1 20 20v18a20 20 0 0 1-20 20H48l-28 18 8-20a20 20 0 0 1-22-20V58a20 20 0 0 1 20-20z" fill={`url(#${u}a)`} />
      <path d="M22 50q4-6 14-6h26" stroke="#fff" strokeOpacity=".5" strokeWidth="5" strokeLinecap="round" fill="none" />
      {[30, 49, 68].map((x) => <circle key={x} cx={x} cy="68" r="6.5" fill="#fff" />)}
    </>
  ),
  dumbbell: (u) => (
    <>
      <defs>{g(`${u}a`, "#7fe4ff", "#1680c4")}{g(`${u}b`, "#fff", "#9aa6cf")}</defs>
      <g transform="rotate(-28 60 60)">
        <rect x="30" y="52" width="60" height="16" rx="8" fill={`url(#${u}b)`} />
        {[[20, 28, 20, 64], [8, 40, 14, 40], [80, 28, 20, 64], [98, 40, 14, 40]].map(([x, y, w, h]) => <rect key={x} x={x} y={y} width={w} height={h} rx="7" fill={`url(#${u}a)`} />)}
        <path d="M26 36v26M86 36v26" stroke="#fff" strokeOpacity=".6" strokeWidth="5" strokeLinecap="round" />
      </g>
    </>
  ),
  water: (u) => (
    <>
      <defs>{g(`${u}a`, "#b6e9ff", "#2f9fe0")}{g(`${u}b`, "#fff", "#cfe4fb")}</defs>
      <path d="M28 14h64l-9 88a10 10 0 0 1-10 9H47a10 10 0 0 1-10-9z" fill={`url(#${u}b)`} fillOpacity=".55" stroke="#eaf7ff" strokeWidth="4" strokeLinejoin="round" />
      <path d="M34 48q13-10 26 0t26 0l-6 54a7 7 0 0 1-7 6H47a7 7 0 0 1-7-6z" fill={`url(#${u}a)`} />
      <path d="M41 24l5 58" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeOpacity=".8" />
      <circle cx="64" cy="68" r="5" fill="#fff" fillOpacity=".8" /><circle cx="73" cy="86" r="3.5" fill="#fff" fillOpacity=".7" />
    </>
  ),
  week: (u) => (
    <>
      <defs>{g(`${u}a`, "#fff", "#cddcff")}{g(`${u}b`, "#b06bff", "#5c2ac4")}</defs>
      <rect x="12" y="20" width="96" height="90" rx="18" fill={`url(#${u}a)`} />
      <path d="M12 38a18 18 0 0 1 18-18h60a18 18 0 0 1 18 18v10H12z" fill={`url(#${u}b)`} />
      <path d="M36 12v18M84 12v18" stroke="#eaf7ff" strokeWidth="9" strokeLinecap="round" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={22 + (i % 4) * 20} y={58 + Math.floor(i / 4) * 22} width="15" height="15" rx="5" fill={[0, 1, 2, 5, 6].includes(i) ? "#455eb5" : "#c3cdf0"} />)}
    </>
  ),
  video: (u) => (
    <>
      <defs>{g(`${u}a`, "#3b3f7a", "#0b0d26")}{g(`${u}b`, "#c9ecff", "#5fb6ee")}</defs>
      <rect x="6" y="24" width="108" height="76" rx="18" fill={`url(#${u}a)`} stroke="#99ddfd" strokeWidth="3" />
      <circle cx="60" cy="58" r="22" fill={`url(#${u}b)`} /><path d="M53 47l19 11-19 11z" fill="#000212" stroke="#000212" strokeWidth="5" strokeLinejoin="round" />
      <path d="M20 87h80" stroke="#fff" strokeOpacity=".3" strokeWidth="5" strokeLinecap="round" /><path d="M20 87h34" stroke="#99ddfd" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
};

// Each subject's icon name, and the drawing that goes with it.
const ALIAS = { gym: "dumbbell" };

export default function Art({ name }) {
  const u = useId().replace(/:/g, "");
  return <svg className="art" viewBox="0 0 120 120" aria-hidden>{DRAW[ALIAS[name] || name](u)}</svg>;
}
