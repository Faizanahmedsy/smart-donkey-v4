import Link from "next/link";
import Donkey from "./Donkey";

export default function Brand() {
  return <Link href="/" className="brand"><Donkey still /><span>Smart Donkey</span></Link>;
}
