import { StatusBadge } from "../molecules/status-badge";
import type { Row, Column } from "./record-grid";
export function RecordSummary({
  record,
  columns,
}: {
  record: Row;
  columns: Column[];
}) {
  return (
    <dl className="grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2">
      {columns.map((c) => (
        <div className="bg-card p-5" key={c.key}>
          <dt className="mb-2 text-sm text-muted-foreground">{c.label}</dt>
          <dd className="break-words font-medium">
            {c.kind === "status" ? (
              <StatusBadge value={record[c.key]} />
            ) : (
              record[c.key] || "—"
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
