import "server-only";

import { unstable_cache } from "next/cache";

import {
  applyHomeOverrides,
  PAGE_CONTENT_CACHE_TAG,
  PAGE_CONTENT_REVALIDATE_SECONDS,
  type ContentOverrides,
  type HomeContent,
} from "@/constants/page-content";
import { createPublicClient } from "@/lib/supabase/public";

type Row = { key: string; value: unknown; updated_at?: string };

async function fetchRows(prefix: string): Promise<Row[]> {
  try {
    const { data, error } = await createPublicClient()
      .from("page_content")
      .select("key, value, updated_at")
      .like("key", `${prefix}.%`);
    if (error) return [];
    return data ?? [];
  } catch {
    // No Supabase (local preview, build) or table missing: approved copy.
    return [];
  }
}

const cachedHomeRows = unstable_cache(
  () => fetchRows("home"),
  ["page-content-home"],
  {
    tags: [PAGE_CONTENT_CACHE_TAG],
    revalidate: PAGE_CONTENT_REVALIDATE_SECONDS,
  },
);

/** Homepage text: the approved pack with CMS changes over it (fails open). */
export async function getHomeContent(): Promise<HomeContent> {
  return applyHomeOverrides(await cachedHomeRows());
}

/** Uncached, for the editor: stored overrides and last-saved time per module. */
export async function getStoredModules(): Promise<
  Record<string, { value: ContentOverrides; updatedAt: string | null }>
> {
  const rows = await fetchRows("home");
  return Object.fromEntries(
    rows.map((r) => [
      r.key,
      {
        value:
          r.value && typeof r.value === "object"
            ? (r.value as ContentOverrides)
            : {},
        updatedAt: r.updated_at ?? null,
      },
    ]),
  );
}
