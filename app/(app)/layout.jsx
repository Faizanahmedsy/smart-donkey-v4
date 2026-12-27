import Frame from "@/components/Frame";
import { FIRST } from "@/lib/grounds";
import "./app.css";

export default function AppLayout({ children }) {
  return <><script dangerouslySetInnerHTML={{ __html: FIRST }} /><Frame>{children}</Frame></>;
}
