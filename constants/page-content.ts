import { HOME } from "@/constants/text-pack";

/**
 * Editable page modules (developer brief §05 CMS: "each approved module
 * editable individually by MarCom"). The approved text pack stays the
 * default; the CMS stores only fields an editor changed, and "Reset to
 * approved" deletes the change. Every string in the homepage text becomes
 * a field, so nothing is retyped and the approved order cannot drift.
 */

/** Deeply widens string literals so CMS text can replace approved text. */
export type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Widen<U>[]
    : T extends object
      ? { readonly [K in keyof T]: Widen<T[K]> }
      : T;

export type HomeContent = Widen<typeof HOME>;

export type ContentField = {
  /** Dot path inside the module's page object, e.g. "hero.headline". */
  path: string;
  label: string;
  approved: string;
  multiline: boolean;
};

export type ContentModule = {
  /** Row key in page_content, e.g. "home.hero". */
  key: string;
  page: "Home";
  title: string;
  fields: ContentField[];
};

/** Sections not edited here: SEO stays with page metadata; the homepage
 * no longer shows "Why Telecel Global" (insights cards took its place). */
const SKIP_SECTIONS = new Set(["seo", "why"]);
/** Approved strings the homepage does not render from this content
 * (the closing form has its own buttons and confirmation). */
const SKIP_PATHS = new Set([
  "final.primaryCta",
  "final.secondaryCta",
  "final.confirmation",
]);
/** Structural keys, not copy. */
const SKIP_KEYS = new Set(["key", "slug", "href"]);

const SECTION_TITLES: Record<string, string> = {
  hero: "Hero",
  challenge: "Customer challenge",
  pillars: "Five service pillars",
  outcomes: "Outcomes",
  solutions: "Buyer pathways",
  delivery: "Delivery model",
  proof: "Proof and differentiation",
  why: "Why Telecel Global",
  final: "Final call to action",
};

function humanize(path: string[]) {
  return path
    .map((part) =>
      /^\d+$/.test(part)
        ? `#${Number(part) + 1}`
        : part
            .replace(/([a-z])([A-Z])/g, "$1 $2")
            .replace(/-/g, " ")
            .replace(/^./, (c) => c.toUpperCase()),
    )
    .join(" › ");
}

function walk(value: unknown, path: string[], out: ContentField[]) {
  if (typeof value === "string") {
    if (SKIP_PATHS.has(path.join("."))) return;
    out.push({
      path: path.join("."),
      label: humanize(path.slice(1)) || "Text",
      approved: value,
      multiline: value.length > 70,
    });
    return;
  }
  if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) {
      if (SKIP_KEYS.has(k)) continue;
      walk(v, [...path, k], out);
    }
  }
}

export const HOME_MODULES: readonly ContentModule[] = Object.entries(HOME)
  .filter(([section]) => !SKIP_SECTIONS.has(section))
  .map(([section, value]) => {
    const fields: ContentField[] = [];
    walk(value, [section], fields);
    return {
      key: `home.${section}`,
      page: "Home" as const,
      title: SECTION_TITLES[section] ?? humanize([section]),
      fields,
    };
  });

export const CONTENT_MODULES: readonly ContentModule[] = HOME_MODULES;

export function getContentModule(key: string) {
  return CONTENT_MODULES.find((m) => m.key === key);
}

export const PAGE_CONTENT_CACHE_TAG = "page-content";
export const PAGE_CONTENT_REVALIDATE_SECONDS = 300;
export const CONTENT_FIELD_MAX = 2000;

/** Overrides stored per module: field path → text. */
export type ContentOverrides = Record<string, string>;

/** Keeps only known, non-empty, changed fields of a module. */
export function cleanOverrides(
  mod: ContentModule,
  raw: Record<string, unknown>,
): ContentOverrides {
  const out: ContentOverrides = {};
  for (const field of mod.fields) {
    const v = raw[field.path];
    if (typeof v !== "string") continue;
    const text = v.trim().slice(0, CONTENT_FIELD_MAX);
    if (text && text !== field.approved) out[field.path] = text;
  }
  return out;
}

function setPath(target: Record<string, unknown>, path: string[], v: string) {
  let node: Record<string, unknown> = target;
  for (const part of path.slice(0, -1)) {
    const next = node[part];
    if (!next || typeof next !== "object") return;
    node = next as Record<string, unknown>;
  }
  const last = path[path.length - 1];
  if (typeof node[last] === "string") node[last] = v;
}

/** The approved homepage text with any CMS changes laid over it. */
export function applyHomeOverrides(
  rows: readonly { key: string; value: unknown }[],
): HomeContent {
  const home = structuredClone(HOME) as unknown as Record<string, unknown>;
  for (const row of rows) {
    const mod = getContentModule(row.key);
    if (!mod || !row.value || typeof row.value !== "object") continue;
    const clean = cleanOverrides(mod, row.value as Record<string, unknown>);
    for (const [path, text] of Object.entries(clean)) {
      setPath(home, path.split("."), text);
    }
  }
  return home as unknown as HomeContent;
}
