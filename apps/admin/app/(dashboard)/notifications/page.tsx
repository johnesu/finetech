"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { NotificationItem } from "@/components/ui/notification-item";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/layout/page-header";
import * as Icons from "lucide-react";
import type { Notification } from "@/types";

export default function NotificationsPage() {
  const { data: notifications, isLoading } = useQuery({
    queryKey: ["notifications"],
    queryFn: api.getNotifications,
  });
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const [typeFilter, setTypeFilter] = useState("");

  const filtered = notifications?.filter((n) => {
    if (filter === "unread" && n.isRead) return false;
    if (typeFilter && n.type !== typeFilter) return false;
    return true;
  });

  const unreadCount = notifications?.filter((n) => !n.isRead).length || 0;

  const typeCounts = {
    security: notifications?.filter((n) => n.type === "security").length || 0,
    suspicious: notifications?.filter((n) => n.type === "suspicious").length || 0,
    payment_failed: notifications?.filter((n) => n.type === "payment_failed").length || 0,
    system: notifications?.filter((n) => n.type === "system").length || 0,
    kyc: notifications?.filter((n) => n.type === "kyc").length || 0,
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Notifications & Alerts" subtitle="Security alerts, suspicious activity, and system notifications">
        <Button variant="outline" size="sm">
          <Icons.CheckCheck className="w-4 h-4 mr-2" />
          Mark All Read
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <div className="flex lg:flex-col gap-2">
            <button
              onClick={() => setFilter("all")}
              className={`flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                filter === "all" ? "bg-primary text-primary-foreground" : "hover:bg-muted"
              }`}
            >
              <span>All Notifications</span>
              <Badge variant={filter === "all" ? "default" : "secondary"}>{notifications?.length || 0}</Badge>
            </button>
            <button
              onClick={() => setFilter("unread")}
              className={`flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                filter === "unread" ? "bg-primary text-primary-foreground" : "hover:bg-muted"
              }`}
            >
              <span>Unread</span>
              <Badge variant={filter === "unread" ? "default" : "secondary"}>{unreadCount}</Badge>
            </button>
          </div>

          <div className="border-t pt-4">
            <p className="text-xs font-medium text-muted-foreground uppercase mb-3">Categories</p>
            <div className="space-y-1">
              {[
                { key: "", label: "All Types", icon: Icons.Bell },
                { key: "security", label: "Security", icon: Icons.Shield },
                { key: "suspicious", label: "Suspicious", icon: Icons.AlertTriangle },
                { key: "payment_failed", label: "Payment Failed", icon: Icons.XCircle },
                { key: "system", label: "System", icon: Icons.Settings },
                { key: "kyc", label: "KYC", icon: Icons.FileText },
              ].map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setTypeFilter(cat.key)}
                  className={`flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm transition-colors ${
                    typeFilter === cat.key ? "bg-muted font-medium" : "hover:bg-muted/50 text-muted-foreground"
                  }`}
                >
                  <cat.icon className="w-4 h-4" />
                  {cat.label}
                  {cat.key && (
                    <span className="ml-auto text-xs text-muted-foreground">
                      {typeCounts[cat.key as keyof typeof typeCounts]}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="space-y-2">
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-24 bg-muted rounded-lg animate-pulse" />
              ))
            ) : filtered?.length ? (
              filtered.map((notification) => (
                <NotificationItem key={notification.id} {...notification} />
              ))
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                <Icons.BellOff className="w-12 h-12 mb-4" />
                <p className="text-sm">No notifications found</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
