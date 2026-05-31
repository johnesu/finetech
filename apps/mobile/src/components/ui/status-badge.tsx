import { cn } from "@/lib/utils"
import type { TransactionStatus } from "@/types/transaction"
import type { CardStatus } from "@/types/card"
import { CheckCircle2, Clock, XCircle, ArrowLeftRight, Snowflake } from "lucide-react"

type StatusType = TransactionStatus | CardStatus

interface StatusBadgeProps {
  status: StatusType
  className?: string
  size?: "sm" | "md"
}

const statusConfig: Record<string, { color: string; icon: React.ReactNode; label: string }> = {
  completed: {
    color: "bg-success/10 text-success border-success/20",
    icon: <CheckCircle2 className="h-3.5 w-3.5" />,
    label: "Completed",
  },
  pending: {
    color: "bg-warning/10 text-warning border-warning/20",
    icon: <Clock className="h-3.5 w-3.5" />,
    label: "Pending",
  },
  failed: {
    color: "bg-error/10 text-error border-error/20",
    icon: <XCircle className="h-3.5 w-3.5" />,
    label: "Failed",
  },
  reversed: {
    color: "bg-primary/10 text-primary border-primary/20",
    icon: <ArrowLeftRight className="h-3.5 w-3.5" />,
    label: "Reversed",
  },
  active: {
    color: "bg-success/10 text-success border-success/20",
    icon: <CheckCircle2 className="h-3.5 w-3.5" />,
    label: "Active",
  },
  frozen: {
    color: "bg-blue-100 text-blue-600 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400",
    icon: <Snowflake className="h-3.5 w-3.5" />,
    label: "Frozen",
  },
  expired: {
    color: "bg-muted text-muted-foreground border-border",
    icon: <XCircle className="h-3.5 w-3.5" />,
    label: "Expired",
  },
  cancelled: {
    color: "bg-error/10 text-error border-error/20",
    icon: <XCircle className="h-3.5 w-3.5" />,
    label: "Cancelled",
  },
}

export function StatusBadge({ status, className, size = "sm" }: StatusBadgeProps) {
  const config = statusConfig[status]
  if (!config) return null

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border font-medium",
        size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs",
        config.color,
        className
      )}
    >
      {config.icon}
      {config.label}
    </span>
  )
}
