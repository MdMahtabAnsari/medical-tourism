import { Card, CardContent } from "../components/card";
export function Metric({
  label,
  value,
}: {
  label: string;
  value: number | string;
}) {
  return (
    <Card className="h-full transition-colors hover:border-primary">
      <CardContent>
        <p className="text-sm text-muted-foreground">{label}</p>
        <strong className="mt-2 block text-3xl tabular-nums">{value}</strong>
      </CardContent>
    </Card>
  );
}
