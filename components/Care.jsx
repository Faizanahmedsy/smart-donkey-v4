"use client";

import { useEffect, useRef, useState } from "react";
import { create } from "zustand";
import { CARE, SHARED, due, nextLine, readLines } from "@/lib/care";
import { calm, gsap, sparks, useIso } from "@/lib/motion";
import { useS, useStore } from "@/lib/store";
import Donkey from "./Donkey";

const KEY = "smart-donkey-care";
/** The reminder on screen now. */
export const useCare = create(() => ({ now: null }));
let seen = [];
let lines = null;

/** The shared funny lines: the ones kept in this browser at once, then the newest. */
async function fetchLines() {
  const KEPT = "smart-donkey-lines";
  try {
    lines = readLines(JSON.parse(localStorage.getItem(KEPT)));
  } catch (e) {
    // Our own few lines do until the new ones are here.
  }
  try {
    const j = await (await fetch(SHARED)).json();
    if (!readLines(j)) return;
    lines = readLines(j);
    localStorage.setItem(KEPT, JSON.stringify(j));
  } catch (e) {
    // No internet: the kept ones stay.
  }
}

const readLast = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch (e) {
    return {};
  }
};
const keepLast = (last) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(last));
  } catch (e) {
    // Then the minutes only count while this page is open.
  }
};
/** Starts the minutes of one reminder again. */
export const restart = (key) => keepLast({ ...readLast(), [key]: Date.now() });

/** Shows one reminder: the card, and a system notification when those are allowed. */
export function remind(key) {
  const { lang } = useStore.getState().s;
  const c = CARE.find((x) => x.key === key);
  const title = nextLine(key, lang, seen, lines);
  seen = [...seen, title].slice(-40);
  useCare.setState({ now: { key, title, at: Date.now() } });
  if (typeof Notification === "undefined" || Notification.permission !== "granted") return;
  try {
    // With the same tag, two open tabs still give one notification.
    const n = new Notification(title, { body: c.todo, tag: `smart-donkey-${key}`, icon: "/icon-512.png" });
    n.onclick = () => { window.focus(); n.close(); };
  } catch (e) {
    // Android browsers do not allow this from a page. The card still shows.
  }
}

export function CareCard() {
  const s = useS();
  const { now } = useCare();
  const box = useRef(null);
  const [left, setLeft] = useState(0);
  const c = now && CARE.find((x) => x.key === now.key);

  useEffect(() => {
    fetchLines();
    // After a long time away nothing is due at once. The minutes start again.
    const fresh = Date.now();
    const last = readLast();
    for (const x of CARE) if (!(fresh - last[x.key] < s.care[x.key].every * 60000)) last[x.key] = fresh;
    keepLast(last);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const look = () => {
      const [key] = due(s.care, readLast(), Date.now());
      // One at a time. The others wait for the next look.
      if (!key || useCare.getState().now) return;
      restart(key);
      remind(key);
    };
    const t = setInterval(look, 15000);
    return () => clearInterval(t);
  }, [s.care]);

  const close = () => {
    if (calm() || !box.current) return useCare.setState({ now: null });
    sparks(box.current.querySelector(".donkey"));
    gsap.to(box.current, { y: 70, autoAlpha: 0, duration: 0.25, ease: "power2.in", onComplete: () => useCare.setState({ now: null }) });
  };

  useIso(() => {
    if (!now) return;
    if (!calm()) gsap.fromTo(box.current, { y: 120, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: "back.out(1.5)" });
  }, [now]);

  useEffect(() => {
    if (!now) return;
    const end = now.at + (c.seconds || 60) * 1000;
    const tick = () => {
      const n = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(n);
      if (!n) { clearInterval(t); close(); }
    };
    const t = setInterval(tick, 250);
    tick();
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [now]);

  return (
    <div role="status">
      {now && (
        <div ref={box} className="care-card" key={now.at}>
          <Donkey mood={0.9} />
          <div><h2>{now.title}</h2><p>{c.todo}</p></div>
          {c.seconds ? <output>{left}</output> : <button type="button" className="btn" onClick={close}>Done</button>}
        </div>
      )}
    </div>
  );
}
