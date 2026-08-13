/**
 * Stand-in for an image the store hasn't supplied yet.
 *
 * The comp had eleven empty <image-slot> boxes. Rather than render dead grey
 * rectangles, these carry the brand — a gold monogram rule on the section's own
 * surface colour — so an unfinished homepage still looks deliberate. Each one
 * disappears the moment someone uploads a photo in Sanity.
 */
export function Placeholder({
  label,
  tone = "dark",
  className = "",
}: {
  label: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  const surface =
    tone === "dark"
      ? "bg-[#241d16] text-sand-dim border-[color:rgba(232,200,119,0.18)]"
      : "bg-[#efe6d2] text-gold-deep border-[color:rgba(138,109,29,0.22)]";

  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-2 border border-dashed px-3 text-center ${surface} ${className}`}
      role="img"
      aria-label={`${label} — photo coming soon`}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-5 w-5 opacity-70"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        {/* A bottle, drawn rather than imported — keeps the placeholder dependency-free. */}
        <path d="M10 2h4v4.2c0 .7.3 1.3.8 1.8l1 1c.8.8 1.2 1.8 1.2 2.9V21a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-9.1c0-1.1.4-2.1 1.2-2.9l1-1c.5-.5.8-1.1.8-1.8V2Z" />
      </svg>
      <span className="chrome text-[11px] uppercase leading-tight opacity-80">{label}</span>
    </div>
  );
}
