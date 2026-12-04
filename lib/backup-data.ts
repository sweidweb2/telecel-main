import "server-only";

import {
  BACKUP_TABLE_PRIMARY_KEYS,
  type BackupExportTable,
} from "@/constants/backup-tables";
import type { BackupRow } from "@/lib/backup-export";
import { createAdminClient } from "@/lib/supabase/admin";

const PAGE_SIZE = 1000;

/**
 * Keyset-paginated pages of one allowlisted table via the service-role client.
 * Callers must authorize first (admin action or CRON_SECRET). Paging on the
 * primary key keeps pages stable while rows are inserted/deleted mid-export;
 * the loop only ends once a page comes back empty (a short page is not proof
 * that no rows remain).
 */
export async function* iterateTablePages(
  tableName: BackupExportTable,
): AsyncGenerator<BackupRow[]> {
  const admin = createAdminClient();
  const pk = BACKUP_TABLE_PRIMARY_KEYS[tableName];
  let cursor: string | number | null = null;

  for (;;) {
    // Full-row dump: select all columns intentionally for admin backups.
    let query = admin
      .from(tableName)
      .select("*")
      .order(pk, { ascending: true })
      .limit(PAGE_SIZE);
    if (cursor !== null) query = query.gt(pk, cursor);

    const { data, error } = await query;
    if (error) throw error;

    const batch = (data ?? []) as BackupRow[];
    if (batch.length === 0) return;
    yield batch;
    cursor = batch[batch.length - 1][pk] as string | number;
  }
}
