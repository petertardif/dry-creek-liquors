import { defineCliConfig } from "sanity/cli";

import { dataset, projectId } from "./src/sanity/env";

export default defineCliConfig({
  api: { projectId, dataset },
  // The Studio is served by Next at /studio, not by `sanity deploy`.
  studioHost: undefined,
});
