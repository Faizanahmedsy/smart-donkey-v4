import Today from "@/components/Today";

// Personal pages: nothing on them for a search engine.
export const metadata = { title: "Today", robots: { index: false, follow: true } };

export default function Page() {
  return <Today />;
}
