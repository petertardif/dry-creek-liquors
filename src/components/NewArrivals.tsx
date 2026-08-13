import Image from "next/image";
import Link from "next/link";

import { Placeholder } from "@/components/Placeholder";
import { sized } from "@/sanity/image";
import type { Arrival } from "@/sanity/types";

export function NewArrivals({ arrivals }: { arrivals: Arrival[] }) {
  return (
    <section
      id="new-arrivals"
      aria-labelledby="arrivals-heading"
      className="scroll-mt-4 bg-ink px-5 py-12 sm:px-8 lg:px-12 lg:py-14"
    >
      <div className="mb-7 flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <p className="eyebrow text-gold">Fresh off the shelf</p>
          <h2
            id="arrivals-heading"
            className="display mt-2 text-[clamp(1.375rem,3.4vw,26px)] uppercase text-cream"
          >
            New arrivals &amp; restocks
          </h2>
        </div>
        <Link href="/categories" className="chrome text-[13px] uppercase">
          See all &rarr;
        </Link>
      </div>

      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
        {arrivals.map((arrival) => (
          <li key={arrival._id} className="overflow-hidden rounded-md bg-card">
            {/* Product shots sit contained on a white panel rather than filling
                the card, for two reasons specific to this content:

                  1. These are portrait/square bottle shots (800×800, 860×897).
                     object-cover into a 5:3 box crops ~40% vertically and cuts
                     the necks and bases off the bottles.
                  2. Half of them are studio shots on a white ground with no
                     alpha channel, so they would show as a white block against
                     the card's dark surface however they were fitted.

                A white panel makes the white-ground shots seamless and gives the
                photographed ones a consistent frame, so the row reads as one set.
                Cards with no image keep the dark placeholder instead. */}
            <div
              className={`relative h-[150px] lg:h-[180px] ${
                arrival.image ? "bg-paper p-3" : ""
              }`}
            >
              {arrival.image ? (
                <Image
                  src={sized(arrival.image, 600)}
                  alt={arrival.image.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 24vw"
                  placeholder={arrival.image.blurDataURL ? "blur" : "empty"}
                  blurDataURL={arrival.image.blurDataURL ?? undefined}
                  className="object-contain"
                />
              ) : (
                <Placeholder label={arrival.title} tone="dark" />
              )}
            </div>
            <div className="p-4">
              <p className="text-[14px] font-semibold text-cream">{arrival.title}</p>
              {arrival.note && (
                <p className="mt-1 text-[12.5px] text-sand-dim">{arrival.note}</p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
