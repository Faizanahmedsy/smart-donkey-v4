import Link from "next/link";
import Donkey from "@/components/Donkey";

export default function NotFound() {
  return (
    <main className="lost">
      <Donkey mood={0} />
      <h1>The donkey ate this page</h1>
      <Link href="/learn" className="btn big">See the lessons</Link>
    </main>
  );
}
