import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export function KpiCard({
  label,
  value,
  delta,
  icon: Icon,
  accent,
}: {
  label: string;
  value: string | number;
  delta?: number;
  icon: LucideIcon;
  accent?: string;
}) {
  const positive = (delta ?? 0) >= 0;
  return (
    <Card className="relative overflow-hidden">
      <span
        className="absolute inset-y-0 left-0 w-1"
        style={{ background: accent ?? "var(--color-primary)" }}
      />
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground font-medium">
              {label}
            </p>
            <p className="text-2xl font-semibold mt-2 tabular-nums">{value}</p>
          </div>
          <div
            className="h-9 w-9 rounded-md grid place-items-center"
            style={{ background: `color-mix(in oklab, ${accent ?? "var(--color-primary)"} 15%, transparent)` }}
          >
            <Icon className="h-4 w-4" style={{ color: accent ?? "var(--color-primary)" }} />
          </div>
        </div>
        {delta !== undefined && (
          <div className="mt-3 flex items-center gap-1 text-xs">
            {positive ? (
              <ArrowUpRight className="h-3.5 w-3.5 text-success" />
            ) : (
              <ArrowDownRight className="h-3.5 w-3.5 text-destructive" />
            )}
            <span className={positive ? "text-success" : "text-destructive"}>
              {positive ? "+" : ""}
              {delta}%
            </span>
            <span className="text-muted-foreground">vs last period</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
