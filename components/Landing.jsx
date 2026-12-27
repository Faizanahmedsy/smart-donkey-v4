"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { calm } from "@/lib/motion";
import { AUTHOR, SITE, ld } from "@/lib/site";
import { SUBJECTS, linkTo } from "@/lib/subjects";
import Donkey from "./Donkey";
import Icon from "./Icon";

const Letters = ({ text }) => text.split(" ").map((w, i) => <span key={i} aria-hidden><span className="word">{[...w].map((c, k) => <span key={k} className="ch">{c}</span>)}</span> </span>);

const [money, talk, body] = SUBJECTS;
const WEEK = [[money, "1101110"], [talk, "0000000"], [body, "0111011"]];

const SCENES = [
  {
    ground: "night", title: "What school didn’t teach you", text: "How to handle money, how to talk to people, how to look after your body.",
    vis: <div className="v-areas">{SUBJECTS.map((s) => <Link key={s.id} href={linkTo(s)} data-ground={s.ground} className="pop"><Icon name={s.icon} />{s.name}</Link>)}</div>,
  },
  {
    ground: "ice", title: "One good video, not twenty", text: "Every topic has one short video, and they come in an order that makes sense.",
    vis: <ol className="v-steps">{money.lessons.slice(0, 4).map((l) => <li key={l.slug} className="pop"><Icon name="play" /><b>{l.title}</b></li>)}</ol>,
  },
  {
    ground: "blue", side: true, title: "Then do one small thing", text: "Watching feels like learning. Doing is what changes your day, so every video ends with one small task.",
    vis: <ul className="v-steps">{SUBJECTS.map((s) => <li key={s.id} className="pop"><Icon name={s.icon} /><b>{s.lessons[0].task}</b><span className="v-tick"><i className="v-done"><Icon name="check" /></i></span></li>)}</ul>,
  },
  {
    ground: "indigo", title: "See what you ignore", text: "The week shows where your time went, and which part of life got nothing.",
    vis: <div className="v-week pop">{WEEK.map(([s, days]) => <div key={s.id} data-ground={s.ground} className={days.includes("1") ? "" : "none"}><Icon name={s.icon} />{[...days].map((d, i) => <span key={i}>{d === "1" && <i className="v-dot" />}</span>)}</div>)}</div>,
  },
  {
    ground: "orchid", side: true, title: "Reminders that nag nicely", text: "Water, eyes, posture and stretching, while you work.",
    vis: <div className="v-care"><p className="v-line pop">Plant ko paani diya, khud ko kab doge?</p><div className="v-icons">{["drop", "eye", "posture", "stretch"].map((n) => <span key={n} className="pop"><Icon name={n} /></span>)}</div></div>,
  },
];

export default function Landing() {
  const film = useRef(null);
  useEffect(() => {
    if (calm()) return;
    let stop;
    let gone = false;
    Promise.all([import("@/lib/film"), document.fonts?.ready]).then(([m]) => {
      if (!gone && film.current) stop = m.start(film.current);
    });
    return () => {
      gone = true;
      stop?.();
    };
  }, []);

  return (
    <div className="land">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld({ "@type": "WebSite", name: "Smart Donkey", url: SITE, inLanguage: "en", description: "Free lessons on personal finance, communication and physical health.", publisher: AUTHOR })} />
      <header className="land-nav">
        <Link href="/" className="land-brand">Smart Donkey<small>by faizanahmed</small></Link>
      </header>
      <section className="hero">
        <h1>Become as <span>smart</span> as a fox and as diligent as a <span>donkey</span></h1>
        <p>Smart Donkey is a goldmine of resources collected from all over the internet to help you learn things that actually matters in life</p>
        <div>
          <Link href="/learn" className="hero-btn line">Explore</Link>
          <Link href="/today" className="hero-btn">Get Started</Link>
        </div>
      </section>

      <main className="film" ref={film}>
        <div className="stage">
          {[...SCENES.slice(1), { ground: "night" }].map((s, i) => <div key={i} className={i % 2 ? "film-wave side" : "film-wave"} data-ground={s.ground} aria-hidden />)}
          <div className="film-donkey" aria-hidden><svg className="film-blob" viewBox="0 0 200 200" data-ground="night"><path /></svg><Donkey mood={0.9} /></div>
          {SCENES.map((s) => (
            <section key={s.title} className="scene" data-ground={s.ground} data-side={s.side ? "right" : "left"}>
              <div className="scene-text"><h2 aria-label={s.title}><Letters text={s.title} /></h2><p>{s.text}</p></div>
              <div className="vis">{s.vis}</div>
            </section>
          ))}
          <section className="scene end" data-ground="night">
            <div className="vis"><h2 aria-label="Start small"><Letters text="Start small" /></h2><Link href={linkTo(money, money.lessons[0])} className="btn big">Watch the first video</Link><p>Free, with no login. Your progress stays in your browser.</p></div>
          </section>
        </div>
      </main>

      <section className="all">
        {SUBJECTS.map((s) => <div key={s.id}><h2><Link href={linkTo(s)}>{s.name}</Link></h2><ul>{s.lessons.map((l) => <li key={l.slug}><Link href={linkTo(s, l)}>{l.title}</Link></li>)}</ul></div>)}
      </section>

      <footer className="foot">
        <a href="https://faizansaiyed.in">Faizanahmed Saiyed</a>
        <a href="https://github.com/Faizanahmedsy">GitHub</a>
        <a href="https://www.linkedin.com/in/faizanahmed-saiyed/">LinkedIn</a>
        <a href="mailto:saiyed.faizanahmed1@gmail.com">Email</a>
      </footer>
    </div>
  );
}
