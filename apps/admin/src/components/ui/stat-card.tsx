"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Users: Icons.Users,
  Building2: Icons.Building2,
  ArrowLeftRight: Icons.ArrowLeftRight,
  TrendingUp: Icons.TrendingUp,
  DollarSign: Icons.DollarSign,
  CreditCard: Icons.CreditCard,
  Wallet: Icons.Wallet,
  Banknote: Icons.Banknote,
};

interface StatCardProps {
  title: string;
  value: string | number;
  change: number;
  changeLabel: string;
  icon: string;
  className?: string;
}

export function StatCard({ title, value, change, changeLabel, icon, className }: StatCardProps) {
  const Icon = iconMap[icon] || Icons.HelpCircle;
  const isPositive = change >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "rounded-xl border bg-card p-6 shadow-sm hover:shadow-md transition-shadow",
        className
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
          <Icon className="w-5 h-5" />
        </div>
        <span
          className={cn(
            "inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full",
            isPositive
              ? "bg-success-light text-success dark:bg-emerald-900/30 dark:text-emerald-400"
              : "bg-error-light text-error dark:bg-red-900/30 dark:text-red-400"
          )}
        >
          {isPositive ? (
            <Icons.TrendingUp className="w-3 h-3" />
          ) : (
            <Icons.TrendingDown className="w-3 h-3" />
          )}
          {Math.abs(change)}%
        </span>
      </div>
      <p className="text-sm text-muted-foreground mb-1">{title}</p>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-xs text-muted-foreground mt-1">{changeLabel}</p>
    </motion.div>
  );
}
