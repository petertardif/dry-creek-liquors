import type { Metadata } from "next";

import { StubPage } from "@/components/StubPage";

export const metadata: Metadata = {
  title: "Rewards",
  description:
    "Dry Creek Rewards — earn points on every case at Dry Creek Liquors in Centennial, Colorado.",
};

export default function RewardsPage() {
  return (
    <StubPage eyebrow="Dry Creek Rewards" heading="Earn points on every case">
      <p>
        Program details are coming soon. Ask at the register to sign up &mdash; it takes about
        thirty seconds and points start accruing on the same visit.
      </p>
    </StubPage>
  );
}
