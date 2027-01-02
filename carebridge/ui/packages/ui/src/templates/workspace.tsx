import type { ReactNode } from "react";
import { PageHeader } from "../molecules/page-header";
export function Shell({
  navigation,
  children,
}: {
  navigation: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[245px_minmax(0,1fr)]">
      <a
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3"
        href="#content"
      >
        Skip to content
      </a>
      {navigation}
      <main
        id="content"
        className="mx-auto w-full min-w-0 max-w-[1500px] p-4 sm:p-8 lg:p-10"
      >
        {children}
      </main>
    </div>
  );
}
export function WorkspacePage({
  children,
  ...header
}: React.ComponentProps<typeof PageHeader> & { children: ReactNode }) {
  return (
    <div className="grid min-w-0 grid-cols-1 gap-6">
      <PageHeader {...header} />
      {children}
    </div>
  );
}
