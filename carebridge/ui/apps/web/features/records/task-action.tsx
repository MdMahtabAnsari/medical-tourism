"use client";
import { useState } from "react";
import { Button } from "@carebridge/ui/atoms/index";
import { RecordSummary } from "@carebridge/ui/organisms/record-summary";
import type { Row, Column } from "@carebridge/ui/organisms/record-grid";
export function TaskAction({ row, columns }: { row: Row; columns: Column[] }) {
  const [done, setDone] = useState(false);
  return (
    <>
      <RecordSummary
        columns={columns}
        record={done ? { ...row, status: "Completed" } : row}
      />
      <div>
        <Button onClick={() => setDone(!done)}>
          {done ? "Undo completion" : "Complete task"}
        </Button>
        <p className="mt-2 text-sm text-muted-foreground">
          Preview only. Leaving this page resets the task.
        </p>
      </div>
    </>
  );
}
