"use client";

import { useEffect, useState } from "react";
import { create } from "zustand";
import { clean, uid } from "./state";
import { today } from "./dates";

const KEY = "smart-donkey";

/** A short message at the bottom, with an optional way back. */
export const useToast = create((set) => ({ now: null, say: (text, undo) => set({ now: { text, undo, id: uid() } }), hide: () => set({ now: null }) }));
export const say = (text, undo) => useToast.getState().say(text, undo);

/** `s` is everything the person wrote. It is null until the browser has been read. */
export const useStore = create(() => ({ s: null }));

function read() {
  try {
    return clean(JSON.parse(localStorage.getItem(KEY)));
  } catch (e) {
    return clean(null);
  }
}

/** Changes a copy of everything, then keeps it. */
export function change(edit) {
  const next = structuredClone(useStore.getState().s);
  edit(next);
  put(next);
}
export function put(next) {
  useStore.setState({ s: next });
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch (e) {
    say("This browser could not save that. Download a backup from Settings.");
  }
}

/** Reads the browser once, and again when another tab writes. */
export function useWake() {
  useEffect(() => {
    useStore.setState({ s: read() });
    const on = (e) => e.key === KEY && useStore.setState({ s: read() });
    addEventListener("storage", on);
    return () => removeEventListener("storage", on);
  }, []);
}

export const useS = () => useStore((x) => x.s);

/** Today's date. It changes by itself at midnight. */
export function useToday() {
  const [d, set] = useState(today);
  useEffect(() => {
    const look = () => set(today());
    const t = setInterval(look, 20000);
    document.addEventListener("visibilitychange", look);
    return () => {
      clearInterval(t);
      document.removeEventListener("visibilitychange", look);
    };
  }, []);
  return d;
}
