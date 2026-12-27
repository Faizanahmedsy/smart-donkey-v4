"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { calm, enter, gsap, useIso, useTouch } from "@/lib/motion";
import { useS, useWake } from "@/lib/store";
import Brand from "./Brand";
import Foot from "./Foot";
import Icon from "./Icon";
import Settings from "./Settings";
import Wave from "./Wave";
import { CareCard } from "./Care";
import { Toast } from "./kit";

const TABS = [["/learn", "Learn", "book"], ["/today", "Today", "today"], ["/week", "Week", "stats"], ["/reminders", "Reminders", "bell"]];

function Tabs() {
  const path = usePathname();
  const box = useRef(null);
  const at = TABS.findIndex(([href]) => path.startsWith(href));
  useEffect(() => {
    const fit = (move) => {
      const on = box.current?.querySelector(".on");
      const ind = box.current?.querySelector(".ind");
      if (!on) return;
      gsap.to(ind, { x: on.offsetLeft, width: on.offsetWidth, autoAlpha: 1, duration: move && !calm() ? 0.5 : 0, ease: "back.out(1.35)", overwrite: true });
    };
    fit(true);
    // It reports once at the start, which is not a change.
    let first = true;
    const watch = new ResizeObserver(() => (first ? (first = false) : fit(false)));
    watch.observe(box.current);
    return () => watch.disconnect();
  }, [at]);
  return (
    <nav className="tabs" aria-label="Main" ref={box}>
      <span className="ind" />
      {TABS.map(([href, label, icon], i) => (
        <Link key={href} href={href} className={i === at ? "on" : ""} aria-current={i === at ? "page" : undefined}><Icon name={icon} /><span>{label}</span></Link>
      ))}
    </nav>
  );
}

function Stage({ children }) {
  const path = usePathname();
  const el = useRef(null);
  const ready = !!useS();
  const landed = useRef(false);
  useIso(() => {
    if (!ready) return;
    const first = !landed.current;
    landed.current = true;
    // Lessons come with their words from the server, so the first one is already on the screen.
    if (first && path.startsWith("/learn")) return;
    if (!first) scrollTo(0, 0);
    return enter(el.current);
  }, [path, ready]);
  return <main ref={el} className="main">{children}</main>;
}

export default function Frame({ children }) {
  const [settings, setSettings] = useState(false);
  const ready = !!useS();
  useWake();
  useTouch();
  return (
    <div className="app">
      <div id="sky" aria-hidden><i /><i /></div>
      <header className="head">
        <Brand />
        <button type="button" className="round" aria-label="Settings" onClick={() => setSettings(true)}><Icon name="settings" /></button>
      </header>
      <Stage>{children}</Stage>
      <Foot />
      {ready && <><Wave /><CareCard /><Settings open={settings} onClose={() => setSettings(false)} /></>}
      <Tabs />
      <Toast />
      <div id="fx" aria-hidden />
    </div>
  );
}
