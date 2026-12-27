import { ICONS } from "@/lib/icons";

export default function Icon({ name, className = "" }) {
  const [body, lines] = ICONS[name];
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`i ${className}`}>
      {body && <path className="f" d={body} />}
      <path d={lines || body} />
    </svg>
  );
}
