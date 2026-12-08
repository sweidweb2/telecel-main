import { describe, expect, it } from "vitest";

import { stagingAuthPasses } from "./staging-auth";

const basic = (s: string) => `Basic ${btoa(s)}`;

describe("stagingAuthPasses", () => {
  it("passes everything when unset", () => {
    expect(stagingAuthPasses(null, undefined)).toBe(true);
    expect(stagingAuthPasses(null, "")).toBe(true);
  });
  it("requires matching credentials when set", () => {
    expect(stagingAuthPasses(null, "tg:secret")).toBe(false);
    expect(stagingAuthPasses(basic("tg:wrong"), "tg:secret")).toBe(false);
    expect(stagingAuthPasses(basic("tg:secret"), "tg:secret")).toBe(true);
  });
  it("rejects malformed headers", () => {
    expect(stagingAuthPasses("Basic %%%", "tg:secret")).toBe(false);
    expect(stagingAuthPasses("Bearer x", "tg:secret")).toBe(false);
  });
});
