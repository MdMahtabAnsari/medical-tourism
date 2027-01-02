import { Badge } from "../components/badge";
export function StatusBadge({ value }: { value: string }) {
  const tone =
    /^(paid|accepted|approved|completed|active|converted|confirmed|qualified)$/i.test(
      value,
    )
      ? "bg-emerald-50 text-emerald-800"
      : /cancel|lost|reject|overdue|urgent|failed/i.test(value)
        ? "bg-rose-50 text-rose-800"
        : /pending|waiting|review|high/i.test(value)
          ? "bg-amber-50 text-amber-900"
          : "bg-sky-50 text-sky-800";
  return (
    <Badge
      variant="secondary"
      className={tone + " rounded-full px-2.5 py-1 font-medium"}
    >
      {value}
    </Badge>
  );
}
