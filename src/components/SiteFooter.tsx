import Image from "next/image";
import Link from "next/link";

import { nav, site } from "@/lib/site";
import type { SiteSettings } from "@/sanity/types";

export function SiteFooter({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="bg-ink px-5 pb-8 pt-12 text-sand sm:px-8 lg:px-12">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="mb-3.5 flex items-center gap-2.5">
            {/* Matches the header's circle treatment — a square mark here and a
                disc up top would read as an oversight. Kept at the comp's 38px. */}
            <Image
              src="/assets/logo-ship-bottle.jpg"
              alt=""
              width={44}
              height={44}
              className="h-[38px] w-[38px] rounded-full object-contain"
            />
            <span className="display text-[16px] uppercase text-cream">{site.name}</span>
          </div>

          {/* Marked up as a postal address so it matches the JSON-LD. */}
          <address className="text-[13.5px] not-italic leading-[1.7]">
            {site.address.street}
            <br />
            {site.address.locality}, {site.address.region} {site.address.postalCode}
            <br />
            <a href={`tel:${site.phoneE164}`}>{site.phone}</a>
          </address>
        </div>

        <div>
          <h2 className="chrome mb-3 text-[13px] uppercase text-cream">Hours</h2>
          <dl className="text-[13.5px] leading-[1.8]">
            {settings.hours.map((row, index) => (
              <div key={`${row.label}-${index}`}>
                {row.label ? (
                  <>
                    <dt className="inline">{row.label}:</dt>{" "}
                    <dd className="inline">{row.value}</dd>
                  </>
                ) : (
                  <dd className="ml-0">{row.value}</dd>
                )}
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 className="chrome mb-3 text-[13px] uppercase text-cream">Explore</h2>
          <ul className="flex flex-col gap-2 text-[13.5px]">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="chrome mb-3 text-[13px] uppercase text-cream">Follow</h2>
          <p className="text-[13.5px]">
            <a href={site.instagram.url} target="_blank" rel="noopener noreferrer">
              {site.instagram.handle} on Instagram
            </a>
          </p>
        </div>
      </div>

      <p className="mt-8 border-t border-[color:rgba(247,241,227,0.12)] pt-4.5 text-[12px] text-mud-dim">
        {site.name} · family-owned since {site.foundingYear}
      </p>
    </footer>
  );
}
