import { StubPage } from "@/components/StubPage";

export default function NotFound() {
  return (
    <StubPage eyebrow="404" heading="That page isn't on the shelf">
      <p>
        The page you were after doesn&rsquo;t exist. Try the menu above, or give us a call and
        we&rsquo;ll point you the right way.
      </p>
    </StubPage>
  );
}
