"use client";

import { cn } from "@/lib/utils";
import { Button } from "./button";
import * as Icons from "lucide-react";

interface FilterOption {
  label: string;
  value: string;
}

interface FilterBarProps {
  statusOptions?: FilterOption[];
  typeOptions?: FilterOption[];
  status?: string;
  type?: string;
  onStatusChange?: (value: string) => void;
  onTypeChange?: (value: string) => void;
  onClear: () => void;
  className?: string;
}

export function FilterBar({
  statusOptions,
  typeOptions,
  status,
  type,
  onStatusChange,
  onTypeChange,
  onClear,
  className,
}: FilterBarProps) {
  const hasFilters = status || type;

  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      {statusOptions && (
        <select
          value={status || ""}
          onChange={(e) => onStatusChange?.(e.target.value)}
          className="h-9 rounded-lg border bg-background px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
        >
          <option value="">All Status</option>
          {statusOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      )}
      {typeOptions && (
        <select
          value={type || ""}
          onChange={(e) => onTypeChange?.(e.target.value)}
          className="h-9 rounded-lg border bg-background px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
        >
          <option value="">All Types</option>
          {typeOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      )}
      {hasFilters && (
        <Button variant="ghost" size="sm" onClick={onClear}>
          <Icons.X className="w-4 h-4 mr-1" />
          Clear
        </Button>
      )}
    </div>
  );
}
