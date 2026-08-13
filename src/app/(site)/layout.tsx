import { AnnouncementBar } from "@/components/AnnouncementBar";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StructuredData } from "@/components/StructuredData";
import { getSettings } from "@/sanity/queries";

/**
 * Chrome for the public site. The Studio at /studio sits outside this route
 * group so it gets none of it.
 *
 * The 1440px shell and centring come straight from the comp, which is a fixed
 * 1440-wide canvas. Beyond that width the page is letterboxed against
 * --color-ink-deep rather than stretching.
 */
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();

  return (
    <div className="site mx-auto max-w-shell bg-cream">
      <StructuredData />
      <a
        href="#main"
        className="chrome sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-[2px] focus:bg-ink focus:px-4 focus:py-2 focus:text-[13px] focus:uppercase focus:!text-gold"
      >
        Skip to content
      </a>

      <AnnouncementBar text={settings.announcement} />
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter settings={settings} />
    </div>
  );
}
