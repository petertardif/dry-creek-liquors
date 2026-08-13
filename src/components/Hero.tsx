import Image from "next/image";

import { HashLink } from "@/components/HashLink";
import { directionsUrl } from "@/lib/site";
import { sized } from "@/sanity/image";
import type { Img, SiteSettings } from "@/sanity/types";

/**
 * Note on the buttons: the comp had "SHOP NOW" (gold) + "GET DIRECTIONS"
 * (outline). SHOP NOW was cut — this site has no cart. Directions was promoted
 * into the gold slot, and "See what's new" fills the outline slot so the pair
 * still reads as designed. That second button is a judgement call; it points at
 * the arrivals section because that is the part of the page the store actually
 * updates week to week.
 */
export function Hero({ settings, image }: { settings: SiteSettings; image: Img | null }) {
  const lines = settings.heroHeadline.split("\n").filter(Boolean);

  return (
    <section className="relative grid bg-ink lg:grid-cols-[1.1fr_1fr] lg:items-stretch">
      {/* Photo first in the DOM on mobile so the page opens on an image, matching
          how the comp reads left-to-right on desktop. */}
      <div className="relative order-first h-[220px] sm:h-[300px] lg:order-last lg:h-auto lg:min-h-[480px]">
        {image ? (
          <Image
            src={sized(image, 1200)}
            alt={image.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 46vw"
            placeholder={image.blurDataURL ? "blur" : "empty"}
            blurDataURL={image.blurDataURL ?? undefined}
            className="object-cover contrast-[1.1]"
          />
        ) : (
          <div className="h-full w-full bg-card" />
        )}

        {/* The comp's gradient: solid ink at the seam, transparent by 30%.
            Vertical on mobile where the image sits above the copy. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,17,16,0)_45%,#141110_100%)] lg:bg-[linear-gradient(90deg,#141110_0%,rgba(20,17,16,0)_30%)]"
        />
      </div>

      <div className="z-[2] flex flex-col justify-center px-5 py-12 sm:px-8 lg:px-16 lg:py-16">
        <p className="eyebrow text-gold">{settings.heroEyebrow}</p>

        <h1 className="display mt-4 max-w-[560px] text-[clamp(2rem,6vw,46px)] uppercase text-cream">
          {lines.map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </h1>

        <p className="mt-5 max-w-[480px] text-[15px] leading-[1.6] text-sand sm:text-[16px]">
          {settings.heroBody}
        </p>

        <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="chrome rounded-[2px] bg-gold px-6 py-3.5 text-center text-[14px] font-bold uppercase !text-ink hover:!text-ink"
          >
            Get directions
          </a>
          {/* Same fragment-link problem as the header CTA — see HashLink. */}
          <HashLink
            hash="new-arrivals"
            className="chrome rounded-[2px] border border-gold-edge px-6 py-3.5 text-center text-[14px] uppercase !text-cream hover:!text-gold"
          >
            See what&rsquo;s new
          </HashLink>
        </div>
      </div>
    </section>
  );
}
