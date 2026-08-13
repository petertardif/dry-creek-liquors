import Link from "next/link";

import type { Cocktail, StoreEvent } from "@/sanity/types";

/** The store is in Colorado; render dates there regardless of the viewer's clock. */
const TZ = "America/Denver";

const monthFmt = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: TZ });
const dayFmt = new Intl.DateTimeFormat("en-US", { day: "2-digit", timeZone: TZ });
const timeFmt = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: TZ,
});

export function CocktailAndEvents({
  cocktail,
  events,
}: {
  cocktail: Cocktail;
  events: StoreEvent[];
}) {
  return (
    <div className="grid bg-ink-warm lg:grid-cols-2">
      {/* Divider is a bottom border when stacked, a right border when side by side. */}
      <section
        aria-labelledby="cocktail-heading"
        className="border-b border-[color:rgba(247,241,227,0.1)] px-5 py-12 sm:px-8 lg:border-b-0 lg:border-r lg:px-12 lg:py-14"
      >
        <p className="eyebrow text-gold">Staff picks</p>
        <h2
          id="cocktail-heading"
          className="display mb-5 mt-2.5 text-[clamp(1.25rem,3vw,24px)] uppercase text-cream"
        >
          Cocktail of the month
        </h2>

        <div className="rounded-md bg-card-warm p-6 text-sand-warm">
          <h3 className="mb-3 text-[16px] font-bold text-cream">{cocktail.name}</h3>
          <p className="text-[14px] leading-[1.7]">{cocktail.recipe}</p>
          <Link href="/recipes" className="chrome mt-4 inline-block text-[13px] uppercase">
            More recipes &rarr;
          </Link>
        </div>
      </section>

      <section aria-labelledby="events-heading" className="px-5 py-12 sm:px-8 lg:px-12 lg:py-14">
        <p className="eyebrow text-gold">This month</p>
        <h2
          id="events-heading"
          className="display mb-5 mt-2.5 text-[clamp(1.25rem,3vw,24px)] uppercase text-cream"
        >
          Events &amp; tastings
        </h2>

        {events.length > 0 ? (
          <ul className="flex flex-col gap-3.5">
            {events.map((event) => {
              const date = new Date(event.startsAt);
              return (
                <li
                  key={event._id}
                  className="flex items-center gap-4 rounded-md bg-card-warm p-4"
                >
                  <time
                    dateTime={event.startsAt}
                    className="min-w-[52px] shrink-0 rounded bg-gold px-3 py-2 text-center font-[family-name:var(--font-ui)] text-[13px] font-bold uppercase text-ink"
                  >
                    {monthFmt.format(date)}
                    <span className="block text-[18px]">{dayFmt.format(date)}</span>
                  </time>
                  <p className="text-[14px] text-sand-warm">
                    {event.title}{" "}
                    <span className="text-[13px] text-sand-dim">
                      &mdash; {timeFmt.format(date)}
                    </span>
                  </p>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="rounded-md bg-card-warm p-4 text-[14px] text-sand-warm">
            No tastings on the calendar right now — check back soon, or ask in store.
          </p>
        )}

        <Link href="/events" className="chrome mt-4.5 inline-block text-[13px] uppercase">
          Full calendar &rarr;
        </Link>
      </section>
    </div>
  );
}
