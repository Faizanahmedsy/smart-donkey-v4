"use client";

import { useEffect, useRef } from "react";
import { calm, gsap, useIso } from "@/lib/motion";
import { useToast } from "@/lib/store";
import Icon from "./Icon";

/** A headline in separate letters, so that each can form out of the light. */
export function Title({ children }) {
  const text = String(children);
  const el = useRef(null);
  const was = useRef(text);
  useIso(() => {
    if (was.current === text || calm()) return;
    was.current = text;
    gsap.from(el.current.querySelectorAll(".ch"), { autoAlpha: 0, scaleX: 1.9, transformOrigin: "0% 60%", duration: 0.4, stagger: { amount: 0.18 }, ease: "power2.out", clearProps: "all" });
  }, [text]);
  return (
    <h1 ref={el} aria-label={text}>
      {text.split(" ").map((w, i) => <span key={`${i}${w}`} aria-hidden><span className="word">{[...w].map((c, j) => <span key={j} className="ch">{c}</span>)}</span> </span>)}
    </h1>
  );
}

/** A window over the page. The browser keeps the focus inside, and Escape closes it. */
export function Sheet({ open, onClose, title, children }) {
  const el = useRef(null);
  useEffect(() => {
    const d = el.current;
    if (open && !d.open) {
      d.showModal();
      if (!calm()) gsap.from(d, { y: 70, autoAlpha: 0, duration: 0.45, ease: "power3.out", clearProps: "all" });
    }
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={el} className="sheet" aria-label={title} onClose={onClose} onClick={(e) => e.target === el.current && onClose()}>
      {open && (
        <div className="sheet-in">
          <header><h2>{title}</h2><button type="button" className="round" aria-label="Close" onClick={onClose}><Icon name="x" /></button></header>
          {children}
        </div>
      )}
    </dialog>
  );
}

export function Switch({ on, onChange, label }) {
  return <button type="button" role="switch" aria-checked={on} aria-label={label} className="switch" onClick={() => onChange(!on)}><i /></button>;
}

export function Segs({ value, onChange, options, label }) {
  return (
    <div className="segs" role="group" aria-label={label}>
      {options.map(([v, text]) => <button key={v} type="button" aria-pressed={v === value} onClick={() => onChange(v)}>{text}</button>)}
    </div>
  );
}

export function Toast() {
  const { now, hide } = useToast();
  const el = useRef(null);
  useEffect(() => {
    if (!now) return;
    if (!calm()) gsap.from(el.current, { y: 40, autoAlpha: 0, duration: 0.35, ease: "back.out(1.6)", clearProps: "all" });
    const t = setTimeout(hide, 6000);
    return () => clearTimeout(t);
  }, [now, hide]);
  return (
    <div role="status" className="toasts">
      {now && <div ref={el} className="toast">{now.text}{now.undo && <button type="button" onClick={() => { now.undo(); hide(); }}>Undo</button>}</div>}
    </div>
  );
}
