"use client";

import { cn } from "@/lib/utils";
import { getInitials } from "@/lib/utils";
import * as Icons from "lucide-react";

interface UserAvatarProps {
  name: string;
  avatar?: string;
  status?: "online" | "offline" | "away";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function UserAvatar({ name, avatar, status, size = "md", className }: UserAvatarProps) {
  const sizeClasses = {
    sm: "w-7 h-7 text-xs",
    md: "w-9 h-9 text-sm",
    lg: "w-12 h-12 text-base",
  };

  const statusSize = {
    sm: "w-2 h-2",
    md: "w-2.5 h-2.5",
    lg: "w-3 h-3",
  };

  const statusColor = {
    online: "bg-emerald-500",
    offline: "bg-slate-400",
    away: "bg-orange-500",
  };

  return (
    <div className={cn("relative shrink-0", className)}>
      {avatar ? (
        <img
          src={avatar}
          alt={name}
          className={cn("rounded-full object-cover", sizeClasses[size])}
        />
      ) : (
        <div
          className={cn(
            "rounded-full bg-primary/10 text-primary font-medium flex items-center justify-center",
            sizeClasses[size]
          )}
        >
          {getInitials(name)}
        </div>
      )}
      {status && (
        <span
          className={cn(
            "absolute -bottom-0.5 -right-0.5 rounded-full border-2 border-background",
            statusSize[size],
            statusColor[status]
          )}
        />
      )}
    </div>
  );
}
