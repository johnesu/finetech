"use client";

import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/utils";
import * as Icons from "lucide-react";

interface ActivityItemProps {
  type: "user" | "transaction" | "kyc" | "system" | "security";
  message: string;
  timestamp: string;
  severity?: "info" | "warning" | "error";
  className?: string;
}

const typeConfig: Record<string, { icon: React.ElementType; color: string }> = {
  user: { icon: Icons.UserPlus, color: "bg-blue-100 text-blue-600 dark:bg-blue-900/30" },
  transaction: { icon: Icons.ArrowLeftRight, color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30" },
  kyc: { icon: Icons.ShieldCheck, color: "bg-purple-100 text-purple-600 dark:bg-purple-900/30" },
  system: { icon: Icons.Settings, color: "bg-slate-100 text-slate-600 dark:bg-slate-800" },
  security: { icon: Icons.Shield, color: "bg-red-100 text-red-600 dark:bg-red-900/30" },
};

export function ActivityItem({ type, message, timestamp, severity, className }: ActivityItemProps) {
  const config = typeConfig[type] || typeConfig.system;
  const Icon = config.icon;

  return (
    <div className={cn("flex gap-3 p-3 rounded-lg hover:bg-muted/30 transition-colors", className)}>
      <div className={cn("p-1.5 rounded-lg shrink-0", config.color)}>
        <Icon className="w-4 h-4" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm">{message}</p>
        <div className="flex items-center gap-2 mt-1">
          <p className="text-xs text-muted-foreground">{formatDate(timestamp)}</p>
          {severity && severity !== "info" && (
            <span className={cn(
              "text-[10px] font-medium px-1.5 py-0.5 rounded",
              severity === "warning" && "bg-orange-100 text-orange-600 dark:bg-orange-900/30",
              severity === "error" && "bg-red-100 text-red-600 dark:bg-red-900/30",
            )}>
              {severity}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
