"use client";

import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/utils";
import { Badge } from "./badge";
import * as Icons from "lucide-react";

interface NotificationItemProps {
  type: "security" | "suspicious" | "payment_failed" | "system" | "kyc";
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  priority: "low" | "medium" | "high" | "critical";
  onMarkRead?: () => void;
  className?: string;
}

const typeIcons: Record<string, React.ElementType> = {
  security: Icons.Shield,
  suspicious: Icons.AlertTriangle,
  payment_failed: Icons.XCircle,
  system: Icons.Settings,
  kyc: Icons.FileText,
};

const priorityColors: Record<string, string> = {
  low: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  medium: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  high: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
  critical: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

export function NotificationItem({
  type,
  title,
  message,
  isRead,
  createdAt,
  priority,
  onMarkRead,
  className,
}: NotificationItemProps) {
  const Icon = typeIcons[type] || Icons.Bell;

  return (
    <div
      className={cn(
        "flex gap-4 p-4 rounded-lg transition-colors",
        isRead ? "bg-background" : "bg-muted/30",
        "hover:bg-muted/50 cursor-pointer",
        className
      )}
      onClick={onMarkRead}
    >
      <div className={cn(
        "p-2 rounded-lg shrink-0",
        type === "security" && "bg-red-100 text-red-600 dark:bg-red-900/30",
        type === "suspicious" && "bg-orange-100 text-orange-600 dark:bg-orange-900/30",
        type === "payment_failed" && "bg-rose-100 text-rose-600 dark:bg-rose-900/30",
        type === "system" && "bg-blue-100 text-blue-600 dark:bg-blue-900/30",
        type === "kyc" && "bg-purple-100 text-purple-600 dark:bg-purple-900/30",
      )}>
        <Icon className="w-4 h-4" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <p className={cn("text-sm", !isRead && "font-medium")}>{title}</p>
          <span className={cn("text-[10px] font-medium px-1.5 py-0.5 rounded uppercase", priorityColors[priority])}>
            {priority}
          </span>
        </div>
        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{message}</p>
        <p className="text-xs text-muted-foreground mt-2">{formatDate(createdAt)}</p>
      </div>
      {!isRead && <span className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />}
    </div>
  );
}
