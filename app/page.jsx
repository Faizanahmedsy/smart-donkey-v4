import Landing from "@/components/Landing";
import "./landing.css";

export const metadata = { alternates: { canonical: "/" }, openGraph: { url: "/", images: ["/og.jpg"] } };

export default function Page() {
  return <Landing />;
}
