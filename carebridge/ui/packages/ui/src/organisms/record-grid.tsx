"use client";
import { useState } from "react";
import {
  ArrowUpDown,
  ArrowDown,
  ArrowUp,
  Search,
  ChevronRight,
  ChevronLeft,
  Inbox,
} from "lucide-react";
import { Button } from "../components/button";
import { Input } from "../components/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/table";
import { StatusBadge } from "../molecules/status-badge";
export type Row = { id: string; [field: string]: string };
export type Column = { key: string; label: string; kind?: "status" | "number" };
export type GridProps = {
  rows: Row[];
  columns: Column[];
  onOpen: (id: string) => void;
  label: string;
  pageSize?: number;
  loading?: boolean;
  error?: string;
  onRetry?: () => void;
};
export function RecordGrid({
  rows,
  columns,
  onOpen,
  label,
  pageSize = 8,
  loading,
  error,
  onRetry,
}: GridProps) {
  const [query, setQuery] = useState(""),
    [stage, setStage] = useState(""),
    [page, setPage] = useState(0);
  const [sort, setSort] = useState({ key: "", asc: true });
  const stages = [...new Set(rows.map((r) => r.status).filter(Boolean))];
  const matches = rows.filter(
    (row) =>
      (!stage || row.status === stage) &&
      [row.id, ...columns.map((c) => row[c.key])]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const col = columns.find((c) => c.key === sort.key);
  if (col)
    matches.sort(
      (a, b) =>
        (sort.asc ? 1 : -1) *
        (col.kind === "number"
          ? Number(a[col.key].replace(/[^0-9.-]/g, "")) -
            Number(b[col.key].replace(/[^0-9.-]/g, ""))
          : (a[col.key] ?? "").localeCompare(b[col.key] ?? "", "en", {
              numeric: true,
            })),
    );
  const last = Math.max(0, Math.ceil(matches.length / pageSize) - 1),
    current = Math.min(last, page);
  function reset() {
    setQuery("");
    setStage("");
    setPage(0);
  }
  if (loading)
    return (
      <p role="status" className="p-8 text-center">
        Loading {label}…
      </p>
    );
  if (error)
    return (
      <div role="alert" className="p-6 text-destructive">
        {error}{" "}
        {onRetry && (
          <Button variant="outline" onClick={onRetry}>
            Retry
          </Button>
        )}
      </div>
    );
  return (
    <section
      aria-label={label}
      className="overflow-hidden rounded-xl border bg-card text-card-foreground shadow-xs"
    >
      <div className="flex flex-wrap items-center gap-3 border-b p-4">
        <div className="relative min-w-44 flex-1 sm:max-w-sm">
          <Search className="absolute top-2.5 left-3 size-4 text-muted-foreground" />
          <Input
            aria-label={"Search " + label}
            type="search"
            className="pl-9"
            placeholder="Search visible records"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(0);
            }}
          />
        </div>
        {stages.length > 0 && (
          <select
            aria-label="Status"
            className="h-9 max-w-full rounded-md border border-input bg-white px-3 text-sm"
            value={stage}
            onChange={(e) => {
              setStage(e.target.value);
              setPage(0);
            }}
          >
            <option value="">All statuses</option>
            {stages.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        )}
        {(stage || query) && (
          <Button variant="ghost" onClick={reset}>
            Clear filters
          </Button>
        )}
      </div>
      {matches.length ? (
        <Table aria-label={label}>
          <TableHeader className="bg-muted">
            <TableRow>
              {columns.map((c) => {
                const Icon =
                  sort.key !== c.key
                    ? ArrowUpDown
                    : sort.asc
                      ? ArrowUp
                      : ArrowDown;
                return (
                  <TableHead
                    key={c.key}
                    aria-sort={
                      sort.key === c.key
                        ? sort.asc
                          ? "ascending"
                          : "descending"
                        : "none"
                    }
                    className="px-4"
                  >
                    <button
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                      onClick={() => {
                        setSort({
                          key: c.key,
                          asc: sort.key !== c.key || !sort.asc,
                        });
                        setPage(0);
                      }}
                    >
                      {c.label}
                      <Icon className="size-3.5" />
                    </button>
                  </TableHead>
                );
              })}
              <TableHead>
                <span className="sr-only">Details</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {matches
              .slice(current * pageSize, (current + 1) * pageSize)
              .map((row) => (
                <TableRow
                  key={row.id}
                  className="cursor-pointer hover:bg-accent/60"
                  onClick={() => onOpen(row.id)}
                >
                  {columns.map((c, i) => (
                    <TableCell className="px-4 py-3.5" key={c.key}>
                      {c.kind === "status" && row[c.key] ? (
                        <StatusBadge value={row[c.key]} />
                      ) : i === 0 ? (
                        <div className="font-semibold">
                          {row[c.key] || row.id}
                          {row[c.key] && row[c.key] !== row.id && (
                            <div className="mt-1 text-xs font-normal text-muted-foreground">
                              {row.id}
                            </div>
                          )}
                        </div>
                      ) : (
                        row[c.key] || "—"
                      )}
                    </TableCell>
                  ))}
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={"Open " + row.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpen(row.id);
                      }}
                    >
                      <ChevronRight />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      ) : (
        <div className="p-10 text-center">
          <Inbox className="mx-auto mb-2 text-muted-foreground" />
          <p>{rows.length ? "No matching records" : "No records available"}</p>
          {rows.length > 0 && (
            <Button variant="link" onClick={reset}>
              Clear filters
            </Button>
          )}
        </div>
      )}
      <footer className="flex flex-wrap items-center justify-between gap-2 border-t px-4 py-2 text-sm text-muted-foreground">
        <span aria-live="polite">
          {matches.length} of {rows.length} records
        </span>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            aria-label="Previous page"
            disabled={!current}
            onClick={() => setPage(current - 1)}
          >
            <ChevronLeft />
          </Button>
          {current + 1} / {last + 1}
          <Button
            variant="outline"
            size="icon"
            aria-label="Next page"
            disabled={current >= last}
            onClick={() => setPage(current + 1)}
          >
            <ChevronRight />
          </Button>
        </div>
      </footer>
    </section>
  );
}
