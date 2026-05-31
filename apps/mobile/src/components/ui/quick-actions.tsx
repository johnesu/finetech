"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Send, ArrowDownFromLine, Plus, Receipt } from "lucide-react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

interface QuickAction {
  icon: React.ReactNode
  label: string
  action: string
  color: string
}

const actions: QuickAction[] = [
  {
    icon: <Send className="h-5 w-5" />,
    label: "Send",
    action: "/send",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: <ArrowDownFromLine className="h-5 w-5" />,
    label: "Receive",
    action: "receive",
    color: "bg-success/10 text-success",
  },
  {
    icon: <Plus className="h-5 w-5" />,
    label: "Top Up",
    action: "topup",
    color: "bg-warning/10 text-warning",
  },
  {
    icon: <Receipt className="h-5 w-5" />,
    label: "Pay Bills",
    action: "bills",
    color: "bg-purple-100 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400",
  },
]

interface QuickActionsProps {
  className?: string
}

export function QuickActions({ className }: QuickActionsProps) {
  const router = useRouter()

  const handleAction = (action: string) => {
    if (action.startsWith("/")) {
      router.push(action)
    } else {
      toast.info("Coming soon")
    }
  }

  return (
    <div className={cn("grid grid-cols-4 gap-3", className)}>
      {actions.map((item) => (
        <button
          key={item.label}
          onClick={() => handleAction(item.action)}
          className="flex flex-col items-center gap-2 py-3 px-2 rounded-xl hover:bg-muted/50 transition-colors touch-target"
        >
          <div className={cn("flex items-center justify-center h-12 w-12 rounded-xl", item.color)}>
            {item.icon}
          </div>
          <span className="text-xs font-medium text-muted-foreground">{item.label}</span>
        </button>
      ))}
    </div>
  )
}
