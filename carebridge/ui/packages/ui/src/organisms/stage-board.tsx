import type { ReactNode } from "react";
import { Badge } from "../atoms/index";

export function StageBoard<T extends {id: string}>({ stages, rows, stageOf, renderItem }: {
  stages: string[]; rows: T[]; stageOf: (row:T)=>string; renderItem: (row:T)=>ReactNode;
}) {
  const groups = new Map(stages.map(name => [name, [] as T[]]));
  for (const row of rows) {
    const name = stageOf(row);
    if (!groups.has(name)) groups.set(name, []);
    groups.get(name)!.push(row);
  }
  return <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
    {Array.from(groups, ([name, items]) =>
      <section key={name} className="min-w-0 rounded-xl bg-slate-200/55 p-2">
        <h2 className="flex items-center justify-between px-2 py-3 text-sm font-semibold">
          {name}<Badge variant="outline" className="bg-card">{items.length}</Badge>
        </h2>
        <ul className="grid gap-2">
          {items.map(row => <li key={row.id}>{renderItem(row)}</li>)}
        </ul>
        {!items.length && <p className="p-4 text-sm text-muted-foreground">No records</p>}
      </section>)}
  </div>;
}
