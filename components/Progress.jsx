"use client";

import Link from "next/link";
import { useRef } from "react";
import { today } from "@/lib/dates";
import { sparks } from "@/lib/motion";
import { seenOf, unwatch, watch, watched } from "@/lib/state";
import { change, useS } from "@/lib/store";
import { subjectOf } from "@/lib/subjects";
import Icon from "./Icon";

/** One small bar per lesson, filled when it was watched. */
export function Pips({ id, wide }) {
  const s = useS();
  const subject = subjectOf(id);
  const n = watched(s, subject);
  return <span className={wide ? "pips wide" : "pips"} role="img" aria-label={`${n} of ${subject.lessons.length} watched`}>{subject.lessons.map((l) => <i key={l.slug} className={seenOf(s, id)[l.slug] ? "on" : ""} />)}</span>;
}

export function LessonMark({ id, slug, n }) {
  const on = seenOf(useS(), id)[slug];
  return <span className={on ? "mark on" : "mark"}>{on ? <><Icon name="check" /><span className="hide">Watched</span></> : n}</span>;
}

/** The task under a video. Marking the video as watched makes the task the daily step. */
export function Watched({ id, slug, task }) {
  const s = useS();
  const on = seenOf(s, id)[slug];
  const el = useRef(null);
  const flip = () => {
    if (!on) sparks(el.current, 16, 90);
    change((x) => (on ? unwatch(x, id, slug) : watch(x, id, slug, today())));
  };
  return (
    <section className="task" data-in ref={el}>
      <h2>{task}</h2>
      {on ? <div><Link href="/today" className="btn big"><Icon name="check" />It is on Today</Link><button type="button" className="text" onClick={flip}>Undo</button></div>
        : <button type="button" className="btn big" disabled={!s} onClick={flip}>I watched it. Add this to Today</button>}
    </section>
  );
}
