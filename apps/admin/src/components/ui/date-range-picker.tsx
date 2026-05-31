"use client";

import { cn } from "@/lib/utils";
import * as Icons from "lucide-react";
import { useState } from "react";

interface DateRangePickerProps {
  dateFrom?: string;
  dateTo?: string;
  onFromChange: (date: string) => void;
  onToChange: (date: string) => void;
  className?: string;
}

export function DateRangePicker({ dateFrom, dateTo, onFromChange, onToChange, className }: DateRangePickerProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="relative">
        <Icons.Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="date"
          value={dateFrom || ""}
          onChange={(e) => onFromChange(e.target.value)}
          className="h-9 pl-9 pr-3 rounded-lg border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-ring"
        />
      </div>
      <span className="text-muted-foreground text-sm">to</span>
      <div className="relative">
        <Icons.Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="date"
          value={dateTo || ""}
          onChange={(e) => onToChange(e.target.value)}
          className="h-9 pl-9 pr-3 rounded-lg border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-ring"
        />
      </div>
    </div>
  );
}
