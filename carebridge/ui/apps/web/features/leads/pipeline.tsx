"use client";
import { useState } from "react";
import { Search } from "lucide-react";
import { Input, Button } from "@carebridge/ui/atoms/index";
import { RecordTile } from "@carebridge/ui/molecules/record-tile";
import { StatusBadge } from "@carebridge/ui/molecules/status-badge";
import { StageBoard } from "@carebridge/ui/organisms/stage-board";
import { RecordDialog } from "@carebridge/ui/organisms/record-dialog";
import { useRecords } from "../records/use-records";
import type { Resource } from "../records/model";

export function Pipeline({ resource }: {resource: Resource}) {
  const { rows, open, dialog } = useRecords(resource);
  const [query, search] = useState("");
  const [owner, assignFilter] = useState("");
  const visible = rows.filter(r => (!owner || owner === r.coordinator) &&
    [r.name,r.country,r.treatment,r.id].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  return <>
    <div className="flex flex-wrap items-center gap-3">
      <div className="relative min-w-0 grow">
        <Search className="absolute top-2.5 left-3 size-4 text-muted-foreground" aria-hidden/>
        <Input type="search" aria-label="Search enquiries" placeholder="Search name, treatment or country"
          className="bg-card pl-9" value={query} onChange={e=>search(e.target.value)}/>
      </div>
      <select aria-label="Coordinator" className="h-9 rounded-md border bg-card px-3 text-sm"
        value={owner} onChange={e=>assignFilter(e.target.value)}>
        <option value="">All coordinators</option>
        {[...new Set(rows.map(r=>r.coordinator))].sort().map(s=><option key={s}>{s}</option>)}
      </select>
      <span role="status" className="text-sm text-muted-foreground">{visible.length} of {rows.length} enquiries</span>
      {(query || owner) && <Button variant="outline" onClick={()=>{search("");assignFilter("")}}>Reset</Button>}
    </div>
    <StageBoard rows={visible} stages={["New","Contacted","Qualified","Medical review","Converted"]}
      stageOf={r=>r.status} renderItem={r=>
        <button className="block w-full rounded-xl" onClick={()=>open(r.id)}>
          <RecordTile title={r.name} subtitle={r.country} footer={<><span>{r.coordinator}</span><StatusBadge value={r.priority}/></>}>
            {r.treatment}
          </RecordTile>
        </button>}/>
    <RecordDialog {...dialog}/>
  </>;
}
