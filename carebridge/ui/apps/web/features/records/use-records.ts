"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { Row } from "@carebridge/ui/organisms/record-grid";
import type { Resource } from "./model";

export function useRecords(m: Resource) {
  const router = useRouter();
  const [extra, setExtra] = useState<Row[]>([]);
  const [selected, select] = useState<Row>();
  useEffect(() => {
    function refresh() {
      try {
        const rows = JSON.parse(sessionStorage.getItem("cb-demo-leads") || "[]");
        setExtra(Array.isArray(rows) ? rows.filter(r => r && typeof r.id === "string") : []);
      } catch { setExtra([]); }
    }
    if (m.slug !== "leads") return;
    refresh();
    window.addEventListener("pageshow", refresh);
    return () => window.removeEventListener("pageshow", refresh);
  }, [m.slug]);
  const drafts = m.slug === "leads" ? extra : [];
  function open(id: string) {
    const draft = drafts.find(r => r.id === id);
    if (draft) select(draft);
    else router.push("/" + m.slug + "/" + encodeURIComponent(id));
  }
  return { rows: [...drafts, ...m.rows], open, dialog: {
    columns: m.columns, record: selected, onClose: () => select(undefined),
  }};
}
