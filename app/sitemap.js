import { SITE } from "@/lib/site";
import { SUBJECTS, linkTo } from "@/lib/subjects";

// Change this when the words of the lessons change.
const lastModified = "2026-12-27";

export default function sitemap() {
  return ["/", "/learn", ...SUBJECTS.flatMap((s) => [linkTo(s), ...s.lessons.map((l) => linkTo(s, l))])].map((p) => ({ url: p === "/" ? SITE : SITE + p, lastModified }));
}
