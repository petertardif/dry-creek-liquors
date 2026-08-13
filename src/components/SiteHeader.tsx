"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { HashLink } from "@/components/HashLink";
import { nav, site } from "@/lib/site";

/**
 * The comp only specifies a desktop header: logo, five nav items, one CTA, all
 * on a single 48px-padded row. Below ~900px those five Oswald items collide with
 * the CTA, so this collapses to a disclosure menu. That breakpoint behaviour is
 * new work, not in the design — worth a look before launch.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the menu on navigation, otherwise it stays open over the new page.
  // Adjusted during render rather than in an effect: React re-runs this
  // component immediately without committing the stale open state to the DOM,
  // so there is no flash of the old panel and no cascading effect render.
  const [renderedPath, setRenderedPath] = useState(pathname);
  if (pathname !== renderedPath) {
    setRenderedPath(pathname);
    setOpen(false);
  }

  // While the panel is open the page behind it shouldn't scroll.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <header className="border-b border-[color:rgba(34,26,16,0.12)] bg-cream">
      <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12 lg:py-[18px]">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          {/* Circle-cropped rather than the comp's bare square. The source is a
              black-on-white JPEG with no alpha, so the white ground is always
              visible against the cream header — as a disc it reads as a
              deliberate badge instead of a stray square.

              64px is the ceiling: the asset is only 150×150, so this is still
              sharp at 2× and starts upscaling much beyond it. If the logo should
              ever get bigger, it needs re-exporting at 256px or larger —
              ideally as an SVG or a transparent PNG. */}
          <Image
            src="/assets/logo-ship-bottle.jpg"
            alt=""
            width={64}
            height={64}
            className="h-12 w-12 rounded-full object-contain lg:h-16 lg:w-16"
            priority
          />
          <span className="display text-[16px] uppercase text-espresso sm:text-[19px]">
            {site.name}
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className="chrome text-[14px] uppercase !text-espresso hover:!text-gold-deep aria-[current=page]:!text-gold-deep"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <HashLink
          hash="signup"
          className="chrome hidden shrink-0 rounded-[2px] bg-ink px-5 py-2.5 text-[13px] font-bold uppercase !text-gold hover:!text-gold-hi lg:block"
        >
          Get restock alerts
        </HashLink>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="chrome -mr-1 flex items-center gap-2 rounded-[2px] px-2 py-2 text-[13px] uppercase text-espresso lg:hidden"
        >
          <span className="sr-only sm:not-sr-only">{open ? "Close" : "Menu"}</span>
          <svg viewBox="0 0 20 20" aria-hidden="true" className="h-5 w-5" fill="currentColor">
            {open ? (
              <path d="M4.7 3.3 10 8.6l5.3-5.3 1.4 1.4L11.4 10l5.3 5.3-1.4 1.4L10 11.4l-5.3 5.3-1.4-1.4L8.6 10 3.3 4.7z" />
            ) : (
              <path d="M2 4.5h16v2H2zm0 4.5h16v2H2zm0 4.5h16v2H2z" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-[color:rgba(34,26,16,0.12)] lg:hidden">
          <nav aria-label="Main" className="flex flex-col px-5 py-2 sm:px-8">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className="chrome border-b border-[color:rgba(34,26,16,0.08)] py-3.5 text-[15px] uppercase !text-espresso last:border-b-0"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="px-5 pb-5 sm:px-8">
            {/* onNavigate is doing real work here: the panel normally closes when
                the pathname changes, and scrolling to a fragment on the current
                page isn't a pathname change. Without this the menu would stay
                open over the section it just scrolled to. */}
            <HashLink
              hash="signup"
              onNavigate={() => setOpen(false)}
              className="chrome block rounded-[2px] bg-ink px-5 py-3 text-center text-[13px] font-bold uppercase !text-gold"
            >
              Get restock alerts
            </HashLink>
          </div>
        </div>
      )}
    </header>
  );
}
