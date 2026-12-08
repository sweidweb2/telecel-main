"use server";

import { revalidatePath, updateTag } from "next/cache";

import { recordActivity, unexpectedActionError } from "@/actions/observability";
import {
  cleanOverrides,
  getContentModule,
  PAGE_CONTENT_CACHE_TAG,
} from "@/constants/page-content";
import { ROUTES } from "@/constants/routes";
import { authorizeAction } from "@/data/auth";

export type PageContentActionResult =
  | { status: "success"; message: string; changed: number }
  | { status: "error"; message: string };

/**
 * Saves one module. Only fields that differ from the approved text are
 * stored; a module with no changes is deleted, which restores approved copy.
 */
export async function savePageModule(
  key: string,
  fields: Record<string, string>,
): Promise<PageContentActionResult> {
  const mod = typeof key === "string" ? getContentModule(key) : undefined;
  if (!mod || !fields || typeof fields !== "object") {
    return { status: "error", message: "Unknown content module." };
  }

  const auth = await authorizeAction("staff");
  if (auth.status === "error") return auth;
  const { session } = auth;

  const overrides = cleanOverrides(mod, fields);
  const changed = Object.keys(overrides).length;

  const { error } =
    changed === 0
      ? await session.supabase.from("page_content").delete().eq("key", key)
      : await session.supabase.from("page_content").upsert(
          {
            key,
            value: overrides,
            updated_by: session.userId,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "key" },
        );

  if (error) {
    return unexpectedActionError({
      source: "actions.page-content.savePageModule",
      actorId: session.userId,
      error,
      userMessage: "The section could not be saved. Please try again.",
    });
  }

  await recordActivity({
    actorId: session.userId,
    action: "update",
    entityType: "page_content",
    entityId: key,
    summary: { changedFields: Object.keys(overrides) },
  });

  updateTag(PAGE_CONTENT_CACHE_TAG);
  revalidatePath(ROUTES.home);
  revalidatePath(ROUTES.pageContent);

  return {
    status: "success",
    changed,
    message:
      changed === 0
        ? "Saved. This section now shows the approved text."
        : `Saved. ${changed} field${changed === 1 ? "" : "s"} differ from the approved text.`,
  };
}
