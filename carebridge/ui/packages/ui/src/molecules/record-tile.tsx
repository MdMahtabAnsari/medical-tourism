import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Card } from "../components/card";

export function RecordTile({ title, subtitle, children, footer }: {
  title: string; subtitle: string; children: ReactNode; footer: ReactNode;
}) {
  return <Card className="gap-3 rounded-xl p-4 text-left shadow-xs transition hover:border-primary">
    <div className="flex items-start justify-between gap-2">
      <div className="min-w-0 wrap-anywhere">
        <strong className="text-sm">{title}</strong>
        <p className="text-xs text-muted-foreground">{subtitle}</p>
      </div>
      <ArrowUpRight aria-hidden className="size-4 shrink-0 text-primary"/>
    </div>
    <div className="text-sm wrap-anywhere">{children}</div>
    <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs text-muted-foreground">{footer}</div>
  </Card>;
}
