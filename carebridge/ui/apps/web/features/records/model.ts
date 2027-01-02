import catalog from "./catalog.json";
import type { Row, Column } from "@carebridge/ui/organisms/record-grid";
export type Resource = {
  slug: string;
  title: string;
  group: string;
  description: string;
  api: string;
  permission: string;
  roles: string[];
  rows: Row[];
  columns: Column[];
};
export const resources = catalog as unknown as Resource[];
export function resource(slug: string) {
  const item = resources.find((m) => m.slug === slug);
  if (!item) throw Error("Unknown resource");
  return item;
}
