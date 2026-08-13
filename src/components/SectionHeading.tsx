/**
 * The eyebrow + display-headline pair. It appears six times in the comp with
 * only two variations: centred on cream, left-aligned on ink.
 */
export function SectionHeading({
  eyebrow,
  heading,
  tone = "light",
  align = "center",
  size = "lg",
  id,
}: {
  eyebrow: string;
  heading: string;
  tone?: "dark" | "light";
  align?: "left" | "center";
  size?: "lg" | "md" | "sm";
  id?: string;
}) {
  const headingSize = {
    lg: "text-[clamp(1.5rem,4vw,32px)]",
    md: "text-[clamp(1.375rem,3.4vw,28px)]",
    sm: "text-[clamp(1.25rem,3vw,24px)]",
  }[size];

  return (
    <div className={align === "center" ? "text-center" : ""}>
      <p className={`eyebrow ${tone === "dark" ? "text-gold" : "text-gold-deep"}`}>{eyebrow}</p>
      <h2
        id={id}
        className={`display mt-2.5 uppercase ${headingSize} ${
          tone === "dark" ? "text-cream" : "text-espresso"
        }`}
      >
        {heading}
      </h2>
    </div>
  );
}
