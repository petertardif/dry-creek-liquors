import type { Metadata } from "next";

import { StubPage } from "@/components/StubPage";

export const metadata: Metadata = {
  title: "Categories",
  description:
    "Wine, spirits and bourbon, beer and kegs, tiki and novelty, non-alcoholic, and vape at Dry Creek Liquors in Centennial, Colorado.",
};

export default function CategoriesPage() {
  return (
    <StubPage eyebrow="What we carry" heading="Shop by category">
      <p>
        Over 1,000 spirits, a wall of wine, a walk-in beer cooler, and the tiki shelf people drive
        across town for. Full category pages are on the way &mdash; in the meantime, come see the
        aisles for yourself.
      </p>
    </StubPage>
  );
}
