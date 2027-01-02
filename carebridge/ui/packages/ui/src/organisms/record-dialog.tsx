"use client";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogHeader,
} from "../components/dialog";
import type { Column, Row } from "./record-grid";
export function RecordDialog({
  record,
  columns,
  onClose,
  children,
}: {
  record?: Row;
  columns: Column[];
  onClose: () => void;
  children?: React.ReactNode;
}) {
  return (
    <Dialog
      open={!!record}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="bg-card">
        <DialogHeader>
          <DialogTitle>{record?.[columns[0].key]}</DialogTitle>
          <DialogDescription>{record?.id}</DialogDescription>
        </DialogHeader>
        <dl>
          {columns.slice(1).map((c) => (
            <div
              key={c.key}
              className="flex justify-between gap-4 border-t py-3"
            >
              <dt className="text-muted-foreground">{c.label}</dt>
              <dd>{record?.[c.key]}</dd>
            </div>
          ))}
        </dl>
        {children}
      </DialogContent>
    </Dialog>
  );
}
