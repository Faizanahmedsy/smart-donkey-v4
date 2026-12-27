"use client";

import { useEffect, useState } from "react";
import { CARE } from "@/lib/care";
import { change, say, useS } from "@/lib/store";
import { remind, restart } from "./Care";
import Icon from "./Icon";
import { Segs, Switch, Title } from "./kit";

export default function Reminders() {
  const s = useS();
  const [allowed, setAllowed] = useState("");
  useEffect(() => setAllowed(typeof Notification === "undefined" ? "none" : Notification.permission), []);
  if (!s) return null;
  const set = (key, x) => {
    change((n) => Object.assign(n.care[key], x));
    restart(key);
  };
  const ask = async () => {
    const answer = await Notification.requestPermission();
    setAllowed(answer);
    if (answer === "denied") say("Notifications are blocked for this site. The card still shows on this page.");
  };
  const any = CARE.some((c) => s.care[c.key].on);
  return (
    <div className="page">
      <div className="top"><Title>Reminders</Title><Segs label="Language" value={s.lang} onChange={(v) => change((n) => (n.lang = v))} options={[["hi", "Hindi"], ["en", "English"]]} /></div>
      <ul className="cares">
        {CARE.map((c) => {
          const { on, every } = s.care[c.key];
          return (
            <li key={c.key} className="card care" data-in>
              <Icon name={c.icon} /><h2>{c.name}</h2>
              <Switch on={on} label={c.name} onChange={(v) => { set(c.key, { on: v }); if (v && allowed === "default") ask(); }} />
              <div className="stepper">
                <button type="button" aria-label={`${c.name} more often`} disabled={every <= 10} onClick={() => set(c.key, { every: every - 5 })}><Icon name="minus" /></button>
                <output>{every} min</output>
                <button type="button" aria-label={`${c.name} less often`} disabled={every >= 240} onClick={() => set(c.key, { every: every + 5 })}><Icon name="plus" /></button>
              </div>
              <button type="button" className="text" onClick={() => remind(c.key)}>Try it</button>
            </li>
          );
        })}
      </ul>
      {any && <p className="onground-note" data-in>Keep Smart Donkey open in a tab. Reminders stop when it is closed.</p>}
    </div>
  );
}
