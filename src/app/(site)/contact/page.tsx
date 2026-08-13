import type { Metadata } from "next";

import { StubPage } from "@/components/StubPage";
import { directionsUrl, site } from "@/lib/site";
import { getSettings } from "@/sanity/queries";

// Literal, for the same reason as the homepage — see src/app/(site)/page.tsx.
export const revalidate = 300;

export const metadata: Metadata = {
  title: "Contact & Hours",
  description: `${site.name} — ${site.address.street}, ${site.address.locality}, ${site.address.region} ${site.address.postalCode}. Call ${site.phone}.`,
};

/**
 * Still a stub design-wise, but the actual contact details are here rather than
 * behind a "coming soon". A contact page without an address is worse than none.
 */
export default async function ContactPage() {
  const settings = await getSettings();

  return (
    <StubPage eyebrow="Come see us" heading="Contact & hours">
      <address className="not-italic">
        <p className="text-[17px] font-semibold text-espresso">{site.address.street}</p>
        <p>
          {site.address.locality}, {site.address.region} {site.address.postalCode}
        </p>
        <p className="mt-3">
          <a href={`tel:${site.phoneE164}`} className="font-semibold">
            {site.phone}
          </a>
        </p>
      </address>

      <dl className="mx-auto mt-7 max-w-[320px] text-left">
        {settings.hours.map((row, index) => (
          <div
            key={`${row.label}-${index}`}
            className="flex justify-between gap-4 border-b border-[color:rgba(34,26,16,0.1)] py-2 last:border-b-0"
          >
            <dt className="chrome text-[13px] uppercase text-espresso">{row.label || "Note"}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-7">
        <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="font-semibold">
          Get directions &rarr;
        </a>
      </p>
    </StubPage>
  );
}
