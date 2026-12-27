import { SITE } from "@/lib/site";
import { SUBJECTS, linkTo } from "@/lib/subjects";

export const dynamic = "force-static";

/** The whole site as plain text, for assistants that answer from it. */
export function GET() {
  const text = `# Smart Donkey

> Free lessons on what school does not teach: personal finance, communication and physical health. One video per topic, made by others and credited, in order, with one small task after each. Made by Faizanahmed Saiyed.

${SUBJECTS.map((s) => `## ${s.name}\n\n${s.lessons.map((l) => `- [${l.title}](${SITE}${linkTo(s, l)}): ${l.qa[0][1]}`).join("\n")}`).join("\n\n")}
`;
  return new Response(text, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
