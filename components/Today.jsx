"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { clock12, longDay, plus } from "@/lib/dates";
import { calm, gsap, sparks } from "@/lib/motion";
import { nextOf, planOf, stepOf, uid } from "@/lib/state";
import { change, put, say, useS, useStore, useToday } from "@/lib/store";
import { SUBJECTS, linkTo } from "@/lib/subjects";
import Donkey from "./Donkey";
import Icon from "./Icon";
import { Title } from "./kit";

function Step({ subject, s, date }) {
  const badge = useRef(null);
  const step = stepOf(s, subject);
  const next = nextOf(s, subject);
  const done = s.done[date]?.[subject.id];
  if (!step) {
    return (
      <li data-in data-ground={subject.ground} className="step">
        <Link href={linkTo(subject, next)} className="step-main"><Icon name={subject.icon} /><span className="step-text"><small>{subject.name}</small><b>{next.title}</b></span><span className="badge"><Icon name="play" /></span></Link>
      </li>
    );
  }
  const flip = () => {
    if (!done) {
      sparks(badge.current);
      if (!calm()) gsap.fromTo(badge.current, { scale: 0.4, rotation: -60 }, { scale: 1, rotation: 0, duration: 0.6, ease: "elastic.out(1,.5)", clearProps: "transform" });
    }
    change((x) => {
      const row = (x.done[date] ||= {});
      if (done) delete row[subject.id];
      else row[subject.id] = step;
      if (!Object.keys(row).length) delete x.done[date];
    });
  };
  return (
    <li data-in data-ground={subject.ground} className={done ? "step done" : "step"}>
      <button type="button" className="step-main" aria-pressed={!!done} onClick={flip}>
        <Icon name={subject.icon} /><span className="step-text"><small>{subject.name}</small><b>{done || step}</b></span><span className="badge" ref={badge}><Icon name="check" /></span>
      </button>
      {next && <Link href={linkTo(subject, next)} className="step-next"><Icon name="play" />{next.title}</Link>}
    </li>
  );
}

function Plan({ s, date }) {
  const [text, setText] = useState("");
  const [at, setAt] = useState("");
  const before = planOf(s, plus(date, -1)).filter((p) => !p.ok);
  const add = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    change((x) => x.plan.push({ id: uid(), d: date, t: text.trim(), at, ok: false }));
    setText("");
    setAt("");
  };
  const flip = (p, el) => {
    if (!p.ok) sparks(el, 8, 34);
    change((x) => {
      const q = x.plan.find((y) => y.id === p.id);
      q.ok = !q.ok;
    });
  };
  const drop = (p) => {
    const was = useStore.getState().s;
    change((x) => (x.plan = x.plan.filter((q) => q.id !== p.id)));
    say("Deleted", () => put(was));
  };
  return (
    <section className="card plan" data-in>
      <h2>{longDay(date)}</h2>
      {before.length > 0 && (
        <button type="button" className="carry" onClick={() => change((x) => x.plan.forEach((p) => before.some((b) => b.id === p.id) && (p.d = date)))}>
          <Icon name="undo" />Bring {before.length} unfinished from yesterday
        </button>
      )}
      <ul>
        {planOf(s, date).map((p) => (
          <li key={p.id} className={p.ok ? "ok" : ""}>
            <button type="button" className="tick" aria-pressed={p.ok} aria-label={p.t} onClick={(e) => flip(p, e.currentTarget)}><Icon name="check" /></button>
            <span className="what">{p.t}</span>
            {p.at && <time>{clock12(p.at)}</time>}
            <button type="button" className="bare" aria-label={`Delete ${p.t}`} onClick={() => drop(p)}><Icon name="x" /></button>
          </li>
        ))}
      </ul>
      <form onSubmit={add}>
        <input aria-label="Something to do today" placeholder="Something to do today" maxLength={120} value={text} onChange={(e) => setText(e.target.value)} />
        <input type="time" aria-label="Time, if it has one" value={at} onChange={(e) => setAt(e.target.value)} />
        <button className="btn" aria-label="Add" disabled={!text.trim()}><Icon name="plus" /></button>
      </form>
    </section>
  );
}

export default function Today() {
  const s = useS();
  const date = useToday();
  const donkey = useRef(null);
  if (!s) return null;
  const steps = SUBJECTS.filter((x) => stepOf(s, x));
  const left = steps.filter((x) => !s.done[date]?.[x.id]).length;
  const line = !steps.length ? "Start with one video" : left ? `${left} small ${left === 1 ? "step" : "steps"} left` : "All done. Good donkey.";
  const poke = () => {
    sparks(donkey.current, 10, 90);
    if (!calm()) gsap.fromTo(donkey.current, { rotation: -9 }, { rotation: 0, duration: 1, ease: "elastic.out(1.4,.25)", clearProps: "transform" });
  };
  return (
    <div className="page">
      <div className="top"><Title>{line}</Title><button type="button" className="poke" ref={donkey} aria-label="Poke the donkey" onClick={poke}><Donkey mood={steps.length ? 1 - left / steps.length : 0.5} /></button></div>
      <div className="two">
        <ul className="steps">{SUBJECTS.map((x) => <Step key={x.id} subject={x} s={s} date={date} />)}</ul>
        <Plan s={s} date={date} />
      </div>
    </div>
  );
}
