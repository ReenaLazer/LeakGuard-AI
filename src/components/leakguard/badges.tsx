import { ArrowDownRight, ArrowUpRight, CheckCircle2, XCircle } from "lucide-react";
import type { Recommendation } from "@/lib/leakguard-data";
import { cn } from "@/lib/utils";

export function RecommendationBadge({ value, className }: { value: Recommendation; className?: string }) {
  const map = {
    keep: { label: "Keep", cls: "bg-success/15 text-success", Icon: CheckCircle2 },
    cancel: { label: "Cancel", cls: "bg-destructive/12 text-destructive", Icon: XCircle },
    downgrade: { label: "Downgrade", cls: "bg-warning/18 text-warning", Icon: ArrowDownRight },
  } as const;
  const { label, cls, Icon } = map[value];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
        cls,
        className,
      )}
    >
      <Icon className="h-3.5 w-3.5" />
      {label}
    </span>
  );
}

export function PriceIncreaseBadge({ percent }: { percent: number }) {
  if (percent <= 0) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">
        Stable price
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-destructive/12 px-2.5 py-1 text-xs font-semibold text-destructive">
      <ArrowUpRight className="h-3.5 w-3.5" />+{percent}% silent increase
    </span>
  );
}

export function StatusBadge({ status }: { status: "active" | "paused" | "trial" }) {
  const cls = {
    active: "bg-success/15 text-success",
    paused: "bg-muted text-muted-foreground",
    trial: "bg-secondary/15 text-secondary",
  }[status];
  return (
    <span className={cn("inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize", cls)}>
      {status}
    </span>
  );
}