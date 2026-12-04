import { expect, it } from "vitest";
import { sanitizeBlogHtml } from "@/lib/sanitize-html";

it("adds rel to target links and strips scripts", () => {
  const out = sanitizeBlogHtml(
    '<a href="https://x.test" target="_blank" rel="opener">x</a><script>1</script>',
  );
  expect(out).toContain('rel="noopener noreferrer"');
  expect(out).not.toContain("script");
});
