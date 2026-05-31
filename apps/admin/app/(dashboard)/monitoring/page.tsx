"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { StatusIndicator } from "@/components/ui/status-indicator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/layout/page-header";
import { formatDate } from "@/lib/utils";
import * as Icons from "lucide-react";
import { useState } from "react";

const logs = [
  { timestamp: "2026-05-22 10:32:15", level: "info", source: "api", message: "Request processed successfully (200)", duration: "45ms" },
  { timestamp: "2026-05-22 10:31:02", level: "warn", source: "payment-gateway", message: "Response time exceeded 2s threshold", duration: "2.3s" },
  { timestamp: "2026-05-22 10:30:00", level: "error", source: "database", message: "Connection pool exhausted, retrying...", duration: "-" },
  { timestamp: "2026-05-22 10:28:45", level: "info", source: "redis", message: "Cache hit ratio: 94.2%", duration: "2ms" },
  { timestamp: "2026-05-22 10:25:30", level: "info", source: "api", message: "Rate limit check passed", duration: "1ms" },
  { timestamp: "2026-05-22 10:22:10", level: "warn", source: "kyc-service", message: "OCR processing delay for document KYC-523", duration: "8.5s" },
  { timestamp: "2026-05-22 10:20:00", level: "info", source: "api", message: "Health check endpoint responded", duration: "12ms" },
];

const alerts = [
  { id: "1", severity: "critical", title: "Payment Gateway Latency Spike", message: "Response time exceeded 5s for 3 consecutive checks", time: "2 min ago", status: "active" },
  { id: "2", severity: "warning", title: "Database Connection Pool at 85%", message: "Connection pool nearing capacity threshold", time: "15 min ago", status: "active" },
  { id: "3", severity: "info", title: "Deployment Completed", message: "v2.4.1 deployed successfully to production", time: "1 hour ago", status: "resolved" },
  { id: "4", severity: "warning", title: "KYC Service Degraded", message: "Document processing queue backlogged", time: "2 hours ago", status: "resolved" },
  { id: "5", severity: "critical", title: "SSL Certificate Expiring", message: "Certificate for *.fintech.com expires in 7 days", time: "1 day ago", status: "active" },
];

export default function MonitoringPage() {
  const { data: health, isLoading } = useQuery({
    queryKey: ["systemHealth"],
    queryFn: api.getSystemHealth,
    refetchInterval: 30000,
  });

  const [logFilter, setLogFilter] = useState("all");

  const filteredLogs = logFilter === "all" ? logs : logs.filter((l) => l.level === logFilter);

  return (
    <div className="space-y-6">
      <PageHeader title="System Monitoring" subtitle="Real-time system health and performance metrics">
        <div className="flex items-center gap-2 text-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-muted-foreground">Last checked: {health?.lastChecked ? formatDate(health.lastChecked) : "..."}</span>
        </div>
      </PageHeader>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <Card>
          <CardContent className="p-6">
            <StatusIndicator
              status={health?.api || "healthy"}
              label="API Server"
              subtitle={health?.api}
            />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <StatusIndicator
              status={health?.database || "healthy"}
              label="Database"
              subtitle={health?.database}
            />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <StatusIndicator
              status={health?.paymentGateway || "healthy"}
              label="Payment Gateway"
              subtitle={health?.paymentGateway}
            />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <StatusIndicator
              status={health?.redis || "healthy"}
              label="Redis Cache"
              subtitle={health?.redis}
            />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base">System Logs</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">Recent system events</p>
              </div>
              <div className="flex gap-1">
                {["all", "info", "warn", "error"].map((level) => (
                  <button
                    key={level}
                    onClick={() => setLogFilter(level)}
                    className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                      logFilter === level
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-1 max-h-[400px] overflow-y-auto scrollbar-thin">
              {filteredLogs.map((log, i) => (
                <div key={i} className="flex items-start gap-3 p-2 rounded hover:bg-muted/30 text-xs font-mono">
                  <span className="text-muted-foreground shrink-0 w-20">{log.timestamp.split(" ")[1]}</span>
                  <span className={`shrink-0 w-12 ${
                    log.level === "error" ? "text-red-500" : log.level === "warn" ? "text-orange-500" : "text-emerald-500"
                  }`}>
                    {log.level.toUpperCase()}
                  </span>
                  <span className="text-muted-foreground shrink-0 w-28">{log.source}</span>
                  <span className="flex-1">{log.message}</span>
                  <span className="text-muted-foreground shrink-0">{log.duration}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <CardTitle className="text-base">Active Alerts</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">System alerts requiring attention</p>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {alerts.map((alert) => (
                <div key={alert.id} className="flex gap-3 p-3 rounded-lg border bg-card">
                  <div className={`p-1.5 rounded-lg shrink-0 ${
                    alert.severity === "critical" ? "bg-red-100 text-red-600" :
                    alert.severity === "warning" ? "bg-orange-100 text-orange-600" :
                    "bg-blue-100 text-blue-600"
                  }`}>
                    {alert.severity === "critical" ? <Icons.AlertTriangle className="w-4 h-4" /> :
                     alert.severity === "warning" ? <Icons.AlertCircle className="w-4 h-4" /> :
                     <Icons.Info className="w-4 h-4" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-medium">{alert.title}</p>
                      <Badge variant={alert.status === "active" ? "warning" : "success"}>
                        {alert.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{alert.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div>
            <CardTitle className="text-base">Uptime Metrics</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">Service availability over time</p>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: "API Server", uptime: "99.99%", status: "healthy" },
              { label: "Database", uptime: "99.97%", status: "healthy" },
              { label: "Payment Gateway", uptime: "99.82%", status: "degraded" },
              { label: "Redis Cache", uptime: "100%", status: "healthy" },
            ].map((svc) => (
              <div key={svc.label} className="p-4 rounded-lg bg-muted/30 text-center">
                <p className="text-sm text-muted-foreground">{svc.label}</p>
                <p className="text-2xl font-bold mt-1">{svc.uptime}</p>
                <span className={`inline-flex items-center gap-1 text-xs mt-1 ${
                  svc.status === "healthy" ? "text-emerald-600" : "text-orange-600"
                }`}>
                  <span className={`w-2 h-2 rounded-full ${
                    svc.status === "healthy" ? "bg-emerald-500" : "bg-orange-500"
                  }`} />
                  {svc.status}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
