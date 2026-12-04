import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import * as pack from "@/constants/text-pack";

/**
 * Source lock (brief gate 01): every public string in constants/text-pack.ts
 * must appear verbatim in the approved text pack. The pack PDF text is
 * confidential and local-only (Docs/05-about project/, git-ignored), so
 * this check skips where it is absent (CI).
 */

const SOURCE = path.join(
  process.cwd(),
  "Docs",
  "05-about project",
  "pack-raw.txt",
);

/** Collapse whitespace and unify quotes/dashes so PDF wrapping is ignored. */
function normalize(text: string) {
  return text
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, "-")
    .replace(/\s+/g, " ")
    .trim();
}

/** Keys that are not public copy (internal notes, config). */
const SKIP_KEYS = new Set(["hold", "key"]);

function collect(value: unknown, out: string[], key = "") {
  if (typeof value === "string") {
    if (!SKIP_KEYS.has(key)) out.push(value);
  } else if (Array.isArray(value)) {
    value.forEach((item) => collect(item, out, key));
  } else if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) collect(v, out, k);
  }
}

describe.skipIf(!existsSync(SOURCE))("text pack source lock", () => {
  const source = existsSync(SOURCE)
    ? normalize(readFileSync(SOURCE, "utf8"))
    : "";
  const strings: string[] = [];
  collect(
    {
      HOME: pack.HOME,
      PLATFORM: pack.PLATFORM,
      PILLARS: pack.PILLARS,
      SOLUTIONS: pack.SOLUTIONS,
      SOLUTIONS_CTA: pack.SOLUTIONS_CTA,
      USE_CASES: pack.USE_CASES,
      WHY: pack.WHY,
      CONTACT: pack.CONTACT,
      SITEMAP_SERVICES: pack.SITEMAP_SERVICES,
      BRAND_IDEA: pack.BRAND_IDEA,
    },
    strings,
  );

  it.each(strings.map((s) => [s]))("%s", (text) => {
    expect(source).toContain(normalize(text));
  });
});

describe("sitemap sub-services", () => {
  it.each(pack.PILLAR_ORDER.map((slug) => [slug]))(
    "%s: every approved service sits under exactly one sitemap entry",
    (slug) => {
      const grouped = pack.SITEMAP_SERVICES[slug].flatMap((g) => g.services);
      const approved = pack.PILLARS[slug].services.map((s) => s.name);
      expect([...grouped].sort()).toEqual([...approved].sort());
      expect(new Set(grouped).size).toBe(grouped.length);
    },
  );

  it("short pillar names come from the approved Explore CTAs", () => {
    for (const slug of pack.PILLAR_ORDER) {
      expect(pack.HOME.pillars.items[slug].cta).toBe(
        `Explore ${pack.PILLAR_SHORT[slug]}`,
      );
    }
  });
});

describe("route targets", () => {
  const labels = [
    ...Object.values(pack.SOLUTIONS).flatMap((s) => s.routes),
    ...Object.values(pack.USE_CASES).flatMap((u) => u.services),
  ];
  const anchors = new Set(
    pack.PILLAR_ORDER.flatMap((slug) =>
      pack.SITEMAP_SERVICES[slug].map(
        (g) =>
          `${slug}#${g.name
            .toLowerCase()
            .replace(/&/g, "and")
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "")}`,
      ),
    ),
  );

  it.each(labels.map((l) => [l]))(
    "%s links to a real pillar module",
    (label) => {
      const target = pack.ROUTE_TARGETS[label];
      expect(target).toBeDefined();
      if (target?.anchor) {
        expect(anchors.has(`${target.pillar}#${target.anchor}`)).toBe(true);
      }
    },
  );
});
