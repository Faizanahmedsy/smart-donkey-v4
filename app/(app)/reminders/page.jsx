import Reminders from "@/components/Reminders";

// Personal pages: nothing on them for a search engine.
export const metadata = { title: "Reminders", robots: { index: false, follow: true } };

export default function Page() {
  return <Reminders />;
}
