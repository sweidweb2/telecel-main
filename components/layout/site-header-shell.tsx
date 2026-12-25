import type { ReactNode } from "react";

export function SiteHeaderShell({ children }: { children: ReactNode }) {
  return (
    <header className="site-header sticky top-0 z-40 border-b bg-background">
      {children}
    </header>
  );
}
