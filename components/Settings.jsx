"use client";

import { useRef, useState } from "react";
import { today } from "@/lib/dates";
import { clean } from "@/lib/state";
import { put, say, useStore } from "@/lib/store";
import Icon from "./Icon";
import { Sheet } from "./kit";

export default function Settings({ open, onClose }) {
  const file = useRef(null);
  const [sure, setSure] = useState(false);
  const s = useStore((x) => x.s);
  const close = () => { setSure(false); onClose(); };

  const save = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify({ app: "smart-donkey", s }, null, 1)], { type: "application/json" }));
    Object.assign(document.createElement("a"), { href: url, download: `smart-donkey-${today()}.json` }).click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  };
  const load = async (e) => {
    const f = e.target.files[0];
    e.target.value = "";
    if (!f) return;
    let j;
    try { j = JSON.parse(await f.text()); } catch (x) { j = null; }
    close();
    if (j?.app !== "smart-donkey") return say("That file is not a Smart Donkey backup.");
    const was = s;
    put(clean(j.s));
    say("Backup opened", () => put(was));
  };
  const wipe = () => {
    if (!sure) return setSure(true);
    const was = s;
    put(clean(null));
    close();
    say("Everything is deleted", () => put(was));
  };

  return (
    <Sheet open={open} onClose={close} title="Settings">
      <div className="options">
        <button type="button" onClick={save}><Icon name="save" />Download a backup</button>
        <button type="button" onClick={() => file.current.click()}><Icon name="undo" />Open a backup</button>
        <button type="button" className="bad" onClick={wipe}><Icon name="trash" />{sure ? "Tap again to delete everything" : "Delete everything"}</button>
      </div>
      <input ref={file} type="file" accept=".json,application/json" hidden onChange={load} />
      <p className="fine">Your progress stays in this browser. Clearing your browser data deletes it.</p>
      <p className="fine">Made by <a href="https://faizansaiyed.in" target="_blank" rel="noopener">Faizanahmed Saiyed</a></p>
    </Sheet>
  );
}
