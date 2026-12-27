import Week from "@/components/Week";

// Personal pages: nothing on them for a search engine.
export const metadata = { title: "Week", robots: { index: false, follow: true } };

export default function Page() {
  return <Week />;
}
