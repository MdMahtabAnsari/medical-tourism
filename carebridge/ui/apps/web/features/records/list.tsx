"use client";
import { RecordGrid } from "@carebridge/ui/organisms/record-grid";
import { RecordDialog } from "@carebridge/ui/organisms/record-dialog";
import { useRecords } from "./use-records";
import type { Resource } from "./model";

export function List({ resource }: { resource: Resource }) {
  const { rows, open, dialog } = useRecords(resource);
  return <>
    <RecordGrid label={resource.title} rows={rows} columns={resource.columns} onOpen={open}/>
    <RecordDialog {...dialog}/>
  </>;
}
