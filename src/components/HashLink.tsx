"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * A link to a section of the homepage that still works the second time.
 *
 * `next/link` compares the target href against the current URL and skips the
 * navigation when they match. For a plain page link that is the right call, but
 * for a fragment it means that once the address bar reads `/#signup`, every
 * later click on the same link is a no-op — the user scrolls away, presses the
 * button again, and nothing happens. It looks completely broken, and it stays
 * broken until a hard reload.
 *
 * So on the homepage we bypass the router and scroll ourselves. Anywhere else
 * the default behaviour is correct — Next navigates to `/` and honours the
 * fragment on arrival — so the click handler stands down.
 */
export function HashLink({
  hash,
  children,
  className,
  onNavigate,
}: {
  /** Target element id, without the "#". */
  hash: string;
  children: React.ReactNode;
  className?: string;
  /** Extra work on activation, e.g. closing the mobile menu. */
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  function handleClick(event: React.MouseEvent<HTMLAnchorElement>) {
    onNavigate?.();

    // Not on the homepage: let Next route to /#hash as normal.
    if (pathname !== "/") return;

    const target = document.getElementById(hash);
    if (!target) return;

    event.preventDefault();

    const scrollToTarget = () => {
      // The CSS reduced-motion block can't reach scrollIntoView, so check here.
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });

      // Native fragment navigation moves focus to the target as well as
      // scrolling it into view; preventing the default drops that, which
      // strands keyboard and screen reader users at the top of the document.
      // Sections aren't focusable by default, so make this one focusable.
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });

      // Keep the address bar in step without pushing a history entry —
      // otherwise Back would just undo the scroll rather than leaving the page.
      history.replaceState(null, "", `#${hash}`);
    };

    // Wait for the browser to commit any layout change `onNavigate` caused
    // before measuring where to scroll. This is not defensive padding: on
    // mobile, onNavigate closes the disclosure menu, and scrolling in the same
    // tick targets a position computed with that ~313px panel still in the
    // document. The panel then unmounts, everything shifts up by its height,
    // and the user lands well below the section heading. Two frames, because
    // one gets us past React's commit and the second past the reflow.
    requestAnimationFrame(() => requestAnimationFrame(scrollToTarget));
  }

  return (
    <Link href={`/#${hash}`} onClick={handleClick} className={className}>
      {children}
    </Link>
  );
}
