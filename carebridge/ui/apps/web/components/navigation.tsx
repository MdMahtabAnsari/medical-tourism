"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@carebridge/ui/atoms/index";
export function Navigation({
  items,
}: {
  items: { title: string; slug: string; group: string }[];
}) {
  const path = usePathname(),
    [expanded, toggle] = useState(false);
  return (
    <aside className="border-r bg-white lg:sticky lg:top-0 lg:h-screen lg:overflow-auto">
      <div className="flex items-center justify-between p-5">
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold text-primary"
        >
          <Activity />
          CareBridge
        </Link>
        <Button
          className="lg:hidden"
          variant="outline"
          size="icon"
          aria-label="Menu"
          aria-expanded={expanded}
          onClick={() => toggle(!expanded)}
        >
          {expanded ? <X /> : <Menu />}
        </Button>
      </div>
      <nav
        aria-label="Workspace"
        className={(expanded ? "block" : "hidden") + " px-3 pb-6 lg:block"}
      >
        {[...new Set(items.map((i) => i.group))].map((g) => (
          <div key={g}>
            <h2 className="px-3 pt-5 pb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {g}
            </h2>
            {items
              .filter((i) => i.group === g)
              .map((i) => {
                const active = path.split("/")[1] === i.slug;
                return (
                  <Link
                    key={i.slug}
                    prefetch={false}
                    onClick={() => toggle(false)}
                    aria-current={active ? "page" : undefined}
                    className={
                      "block rounded-md px-3 py-2 text-sm hover:bg-muted " +
                      (active
                        ? "bg-secondary font-semibold text-secondary-foreground"
                        : "")
                    }
                    href={"/" + i.slug}
                  >
                    {i.title}
                  </Link>
                );
              })}
          </div>
        ))}
      </nav>
    </aside>
  );
}
