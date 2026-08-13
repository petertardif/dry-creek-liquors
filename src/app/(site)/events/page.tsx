import type { Metadata } from "next";

import { StubPage } from "@/components/StubPage";

export const metadata: Metadata = {
  title: "Events & Tastings",
  description:
    "Tastings, whiskey flights, and in-store events at Dry Creek Liquors in Centennial, Colorado.",
};

export default function EventsPage() {
  return (
    <StubPage eyebrow="This month" heading="Events & tastings">
      <p>
        The full calendar is coming soon. The next two events always show on the homepage, and
        we announce everything on Instagram first.
      </p>
    </StubPage>
  );
}
