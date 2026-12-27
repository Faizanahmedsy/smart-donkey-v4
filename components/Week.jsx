"use client";

import Link from "next/link";
import { useState } from "react";
import { letterOf, plus, shortDay, weekOf } from "@/lib/dates";
import { active, count, weekLine } from "@/lib/state";
import { useS, useToday } from "@/lib/store";
import { SUBJECTS, linkTo } from "@/lib/subjects";
import Icon from "./Icon";
import { Title } from "./kit";

export default function Week() {
  const s = useS();
  const date = useToday();
  const [back, setBack] = useState(0);
  if (!s) return null;
  const days = weekOf(plus(date, -7 * back));
  return (
    <div className="page">
      <div className="top"><Title>{weekLine(s, days, date)}</Title></div>
      <div className="pager" data-in>
        <button type="button" className="round" aria-label="The week before" onClick={() => setBack(back + 1)}><Icon name="prev" /></button>
        <b>{back ? `${shortDay(days[0])} to ${shortDay(days[6])}` : "This week"}</b>
        <button type="button" className="round" aria-label="The week after" disabled={!back} onClick={() => setBack(back - 1)}><Icon name="next" /></button>
      </div>
      <div className="card week" data-in>
        <table>
          <thead><tr><td />{days.map((d) => <th key={d} scope="col" className={d === date ? "now" : ""} aria-label={shortDay(d)}>{letterOf(d)}</th>)}<td /></tr></thead>
          <tbody>
            {SUBJECTS.map((x) => (
              <tr key={x.id} data-ground={x.ground}>
                <th scope="row"><Link href={linkTo(x)} aria-label={x.name}><Icon name={x.icon} /><span>{x.name}</span></Link></th>
                {days.map((d) => <td key={d}><i className={active(s, x.id, d) ? "on" : d > date ? "later" : ""} role="img" aria-label={active(s, x.id, d) ? "done" : "nothing"} /></td>)}
                <td className="sum">{count(s, x.id, days)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
