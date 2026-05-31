import { cn } from "@/lib/utils";

interface StatusIndicatorProps {
  status: "healthy" | "degraded" | "down";
  label: string;
  subtitle?: string;
  className?: string;
}

export function StatusIndicator({ status, label, subtitle, className }: StatusIndicatorProps) {
  const colorMap = {
    healthy: "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]",
    degraded: "bg-orange-500 shadow-[0_0_8px_rgba(234,88,12,0.5)]",
    down: "bg-red-500 shadow-[0_0_8px_rgba(220,38,38,0.5)]",
  };

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span className={cn("w-3 h-3 rounded-full shrink-0", colorMap[status])} />
      <div>
        <p className="text-sm font-medium">{label}</p>
        {subtitle && (
          <p className="text-xs text-muted-foreground capitalize">{status}</p>
        )}
      </div>
    </div>
  );
}
