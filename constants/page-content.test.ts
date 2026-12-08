import { describe, expect, it } from "vitest";

import {
  applyHomeOverrides,
  cleanOverrides,
  getContentModule,
  HOME_MODULES,
} from "@/constants/page-content";
import { HOME } from "@/constants/text-pack";

describe("HOME_MODULES", () => {
  it("covers every rendered homepage section, in approved order", () => {
    // SEO lives in page metadata; "why" is no longer on the homepage.
    expect(HOME_MODULES.map((m) => m.key)).toEqual(
      Object.keys(HOME)
        .filter((k) => k !== "seo" && k !== "why")
        .map((k) => `home.${k}`),
    );
  });
  it("uses the approved text as each field's default", () => {
    const hero = getContentModule("home.hero")!;
    const headline = hero.fields.find((f) => f.path === "hero.headline")!;
    expect(headline.approved).toBe(HOME.hero.headline);
  });
  it("skips structural keys", () => {
    const delivery = getContentModule("home.delivery")!;
    expect(delivery.fields.some((f) => f.path.endsWith(".key"))).toBe(false);
  });
});

describe("cleanOverrides", () => {
  it("keeps only known, changed, non-empty fields", () => {
    const mod = getContentModule("home.challenge")!;
    expect(
      cleanOverrides(mod, {
        "challenge.headline": "  New headline ",
        "challenge.body": HOME.challenge.body,
        "challenge.unknown": "x",
        "hero.headline": "other module",
      }),
    ).toEqual({ "challenge.headline": "New headline" });
  });
});

describe("applyHomeOverrides", () => {
  it("returns approved text with no rows", () => {
    expect(applyHomeOverrides([])).toEqual(HOME);
  });
  it("lays changes over the approved text without mutating it", () => {
    const home = applyHomeOverrides([
      {
        key: "home.outcomes",
        value: { "outcomes.items.1.title": "Changed title" },
      },
      { key: "home.nope", value: { "hero.headline": "ignored" } },
    ]);
    expect(home.outcomes.items[1].title).toBe("Changed title");
    expect(home.hero.headline).toBe(HOME.hero.headline);
    expect(HOME.outcomes.items[1].title).not.toBe("Changed title");
  });
  it("ignores fields that belong to another module", () => {
    const home = applyHomeOverrides([
      { key: "home.why", value: { "hero.headline": "smuggled" } },
    ]);
    expect(home.hero.headline).toBe(HOME.hero.headline);
  });
});
