import Link from "next/link";

/**
 * Placeholder for the five nav destinations.
 *
 * Only the homepage was designed. These exist so no nav link 404s and so the
 * header, footer, and type scale can be reviewed in situ — they are not designed
 * pages and should be replaced, not extended.
 */
export function StubPage({
  eyebrow,
  heading,
  children,
}: {
  eyebrow: string;
  heading: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-cream px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-[640px] text-center">
        <p className="eyebrow text-gold-deep">{eyebrow}</p>
        <h1 className="display mt-2.5 text-[clamp(1.75rem,5vw,38px)] uppercase text-espresso">
          {heading}
        </h1>

        <div className="mt-6 text-[15px] leading-[1.7] text-mud">
          {children ?? (
            <p>
              This page hasn&rsquo;t been built yet. Call us at{" "}
              <a href="tel:+13032209399" className="font-semibold">
                303-220-9399
              </a>{" "}
              or stop by &mdash; we&rsquo;re happy to help in person.
            </p>
          )}
        </div>

        <Link
          href="/"
          className="chrome mt-8 inline-block rounded-[2px] bg-ink px-6 py-3.5 text-[13px] font-bold uppercase !text-gold hover:!text-gold-hi"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
