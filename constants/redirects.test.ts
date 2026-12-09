import { describe, expect, it } from "vitest";

import {
  USE_CASE_PAGES,
  marketingChildPath,
  marketingSectionPath,
} from "@/constants/marketing-pages";
import { LEGACY_REDIRECTS } from "@/constants/redirects";
import { ROUTES } from "@/constants/routes";

describe("LEGACY_REDIRECTS", () => {
  it("sends every retired use-case page to its section on the hub", () => {
    for (const page of USE_CASE_PAGES) {
      expect(LEGACY_REDIRECTS).toContainEqual({
        source: marketingChildPath(ROUTES.useCases, page.slug),
        destination: marketingSectionPath(ROUTES.useCases, page.slug),
      });
    }
  });
});
