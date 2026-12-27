import Link from "next/link";
import { SUBJECTS, linkTo } from "@/lib/subjects";
import Donkey from "./Donkey";
import Icon from "./Icon";

// The name, big, in white letters with a dashed line running round them.
const Word = ({ text, width }) => (
  <svg viewBox={`0 0 ${width} 260`} style={{ flexGrow: width, flexBasis: width / 3 }} aria-hidden>
    <text x="14" y="200" textLength={width - 34} lengthAdjust="spacingAndGlyphs" className="under">{text}</text>
    <text x="10" y="192" textLength={width - 34} lengthAdjust="spacingAndGlyphs">{text}</text>
  </svg>
);

export default function Foot() {
  return (
    <footer className="foot">
      <div className="foot-lists">
        {SUBJECTS.map((s) => (
          <nav key={s.id} aria-label={s.name}>
            <Link href={linkTo(s)} data-ground={s.ground} className="foot-head"><Icon name={s.icon} />{s.name}</Link>
            <ul>{s.lessons.map((l) => <li key={l.slug}><Link href={linkTo(s, l)}>{l.title}</Link></li>)}</ul>
          </nav>
        ))}
      </div>
      <div className="foot-links">
        <a href="https://faizansaiyed.in">Faizanahmed Saiyed</a>
        <a href="https://github.com/Faizanahmedsy">GitHub</a>
        <a href="https://www.linkedin.com/in/faizanahmed-saiyed/">LinkedIn</a>
        <a href="mailto:saiyed.faizanahmed1@gmail.com">Email</a>
      </div>
      <div className="foot-name" role="img" aria-label="Smart Donkey">
        <Donkey />
        <div><Word text="Smart" width={600} /><Word text="Donkey" width={760} /></div>
      </div>
    </footer>
  );
}
