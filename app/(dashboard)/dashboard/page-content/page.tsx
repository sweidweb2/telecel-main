import type { Metadata } from "next";

import { PortalPageHeader } from "@/components/dashboard/portal-page-header";
import { AccessDenied } from "@/components/layout/access-denied";
import { PageModuleForm } from "@/components/page-content/page-module-form";

import { Text } from "@/components/ui/text";
import { getPortalSection } from "@/constants/dashboard-nav";
import { CONTENT_MODULES } from "@/constants/page-content";
import { ROUTES } from "@/constants/routes";
import { requireSection } from "@/data/auth";
import { getStoredModules } from "@/data/page-content";

export const metadata: Metadata = {
  title: getPortalSection(ROUTES.pageContent)?.title ?? "Page content",
};

export default async function PageContentPage() {
  const { section, allowed } = await requireSection(ROUTES.pageContent);
  if (!allowed) return <AccessDenied />;

  const stored = await getStoredModules();

  return (
    <main className="dashboard-page">
      <PortalPageHeader
        title={section.title}
        description="Website copy and card artwork by section. The approved text pack is the default; every change is logged in the activity log and can be reset."
      />
      <nav aria-label="Sections" className="mb-6 flex flex-wrap gap-2">
        {CONTENT_MODULES.map((m) => (
          <a
            key={m.key}
            href={`#${m.key.replace(".", "-")}`}
            className="rounded-full border px-3 py-1 text-sm hover:bg-accent"
          >
            {m.page} / {m.title}
            {stored[m.key] ? " •" : ""}
          </a>
        ))}
      </nav>
      <div className="grid gap-6">
        {CONTENT_MODULES.map((m) => {
          const id = m.key.replace(".", "-");
          const saved = stored[m.key];
          return (
            <details
              key={m.key}
              id={id}
              aria-labelledby={`${id}-heading`}
              className="scroll-mt-6 rounded-xl border border-border bg-card p-6"
            >
              <summary
                className="cursor-pointer font-semibold"
                id={`${id}-heading`}
              >
                {m.page} · {m.title}
              </summary>
              <Text variant="muted" className="mt-1 mb-6">
                {saved
                  ? `Edited ${new Date(saved.updatedAt ?? "").toLocaleString("en-GB")}.`
                  : "Showing the approved text."}
              </Text>
              <PageModuleForm
                moduleKey={m.key}
                fields={m.fields}
                stored={saved?.value ?? {}}
              />
            </details>
          );
        })}
      </div>
    </main>
  );
}
