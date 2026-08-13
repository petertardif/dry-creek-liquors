import type { Metadata } from "next";

import { StubPage } from "@/components/StubPage";

export const metadata: Metadata = {
  title: "Recipes",
  description:
    "Cocktail recipes and staff picks from the team at Dry Creek Liquors in Centennial, Colorado.",
};

export default function RecipesPage() {
  return (
    <StubPage eyebrow="Staff picks" heading="Recipes">
      <p>
        The recipe archive is coming soon. This month&rsquo;s cocktail is on the homepage, and our
        staff are always good for a recommendation in store.
      </p>
    </StubPage>
  );
}
