import Link from "next/link";
import Icon from "@/components/Icon";
import { Watched } from "@/components/Progress";
import Video from "@/components/Video";
import { Title } from "@/components/kit";
import { AUTHOR, SITE, crumbs, ld } from "@/lib/site";
import { SUBJECTS, lessonOf, linkTo, subjectOf } from "@/lib/subjects";

export const dynamicParams = false;
export const generateStaticParams = () => SUBJECTS.flatMap((s) => s.lessons.map((l) => ({ subject: s.id, lesson: l.slug })));

/** The first sentences of the first answer, cut at a full stop. */
const short = (l) => {
  const all = l.qa[0][1].match(/[^.]+\.(?=\s|$)/g) || [l.qa[0][1]];
  let out = "";
  for (const x of all) if ((out + x).length <= 118) out += x;
  return `${out || `${l.title}.`} Free video and one small task.`.trim();
};
export function generateMetadata({ params }) {
  const s = subjectOf(params.subject);
  const l = lessonOf(s, params.lesson);
  return { title: l.title, description: short(l), alternates: { canonical: linkTo(s, l) }, openGraph: { title: l.title, description: short(l), url: linkTo(s, l), type: "article", images: [`/og-${s.id}.jpg`] } };
}

export default function Lesson({ params }) {
  const s = subjectOf(params.subject);
  const l = lessonOf(s, params.lesson);
  const at = s.lessons.indexOf(l);
  const [before, after] = [s.lessons[at - 1], s.lessons[at + 1]];
  const url = SITE + linkTo(s, l);
  return (
    <article className="page one">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld({ "@graph": [
        crumbs([["Learn", "/learn"], [s.name, linkTo(s)], [l.title, linkTo(s, l)]]),
        { "@type": "LearningResource", name: l.title, description: short(l), url, inLanguage: "en", isAccessibleForFree: true, learningResourceType: "Lesson", teaches: l.title, publisher: AUTHOR, isPartOf: { "@type": "CreativeWork", name: s.title, url: SITE + linkTo(s) }, isBasedOn: { "@type": "CreativeWork", url: `https://www.youtube.com/watch?v=${l.id}`, author: { "@type": "Organization", name: l.by, url: l.channel } } },
        { "@type": "FAQPage", mainEntity: l.qa.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
      ] })} />
      <nav className="crumbs" aria-label="Breadcrumb"><Link href="/learn">Learn</Link><Link href={linkTo(s)}>{s.name}</Link></nav>
      <Title>{l.title}</Title>
      <Video id={l.id} title={l.title} />
      <p className="credit">Video by <a href={l.channel} target="_blank" rel="noopener">{l.by}</a>{l.lang ? `, in ${l.lang}` : ""}. <a href={`https://www.youtube.com/watch?v=${l.id}`} target="_blank" rel="noopener">Watch on YouTube</a></p>
      <Watched id={s.id} slug={l.slug} task={l.task} />
      {l.qa.map(([q, a]) => <section key={q} className="card qa" data-in><h2>{q}</h2><p>{a}</p></section>)}
      <nav className="turn" aria-label="Lessons">
        {before && <Link href={linkTo(s, before)} rel="prev"><Icon name="prev" /><span>{before.title}</span></Link>}
        <Link href={after ? linkTo(s, after) : "/learn"} rel={after ? "next" : undefined}><span>{after ? after.title : "All subjects"}</span><Icon name="next" /></Link>
      </nav>
      {s.fine && <p className="lead">{s.fine}</p>}
    </article>
  );
}
