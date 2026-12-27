import Link from "next/link";
import { LessonMark, Pips } from "@/components/Progress";
import { Title } from "@/components/kit";
import { SITE, crumbs, ld } from "@/lib/site";
import { SUBJECTS, linkTo, subjectOf } from "@/lib/subjects";

export const dynamicParams = false;
export const generateStaticParams = () => SUBJECTS.map((s) => ({ subject: s.id }));
export function generateMetadata({ params }) {
  const s = subjectOf(params.subject);
  return { title: { absolute: s.title }, description: s.description, alternates: { canonical: linkTo(s) }, openGraph: { title: s.title, description: s.description, url: linkTo(s), images: [`/og-${s.id}.jpg`] } };
}

export default function Subject({ params }) {
  const s = subjectOf(params.subject);
  return (
    <div className="page">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld({ "@graph": [
        crumbs([["Learn", "/learn"], [s.name, linkTo(s)]]),
        { "@type": "ItemList", name: s.title, description: s.description, numberOfItems: s.lessons.length, itemListElement: s.lessons.map((l, i) => ({ "@type": "ListItem", position: i + 1, name: l.title, url: SITE + linkTo(s, l) })) },
      ] })} />
      <nav className="crumbs" aria-label="Breadcrumb"><Link href="/learn">Learn</Link></nav>
      <div className="top"><div><Title>{s.name}</Title><p className="lead">{s.intro}</p></div></div>
      <Pips id={s.id} wide />
      <ol className="path">
        {s.lessons.map((l, i) => (
          <li key={l.slug} data-in>
            <Link href={linkTo(s, l)} className="card lesson">
              <LessonMark id={s.id} slug={l.slug} n={i + 1} />
              <span><h2>{l.title}</h2><span className="by">{l.by}{l.min ? `, ${l.min} min` : ""}{l.lang ? `, in ${l.lang}` : ""}</span></span>
            </Link>
          </li>
        ))}
      </ol>
      {s.more && <a className="btn" href={s.more.href} target="_blank" rel="noopener">{s.more.text}</a>}
      {s.fine && <p className="lead">{s.fine}</p>}
    </div>
  );
}
