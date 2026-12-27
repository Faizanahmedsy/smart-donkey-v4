import Link from "next/link";
import Icon from "@/components/Icon";
import { Pips } from "@/components/Progress";
import { Title } from "@/components/kit";
import { SITE, ld } from "@/lib/site";
import { SUBJECTS, linkTo } from "@/lib/subjects";

const title = "Life skills school didn't teach you: free lessons";
const description = "Free video lessons on personal finance, communication and physical health. One good video per topic, in the right order, with one small task after each.";
export const metadata = { title: { absolute: `${title} | Smart Donkey` }, description, alternates: { canonical: "/learn" }, openGraph: { title, description, url: "/learn", images: ["/og.jpg"] } };

export default function Learn() {
  return (
    <div className="page">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld({ "@type": "ItemList", name: title, itemListElement: SUBJECTS.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: SITE + linkTo(s) })) })} />
      <div className="top"><Title>What school didn’t teach you</Title></div>
      <div className="tiles">
        {SUBJECTS.map((s) => (
          <Link key={s.id} href={linkTo(s)} data-in data-ground={s.ground} className="tile"><Icon name={s.icon} /><h2>{s.name}</h2><p>{s.intro}</p><Pips id={s.id} /></Link>
        ))}
      </div>
    </div>
  );
}
