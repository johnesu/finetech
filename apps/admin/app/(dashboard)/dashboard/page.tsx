"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { StatCard } from "@/components/ui/stat-card";
import { ChartCard } from "@/components/ui/chart-card";
import { ActivityItem } from "@/components/ui/activity-item";
import { PageHeader } from "@/components/layout/page-header";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function DashboardPage() {
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["stats"],
    queryFn: api.getStats,
  });
  const { data: revenueData } = useQuery({
    queryKey: ["revenueChart"],
    queryFn: api.getRevenueChart,
  });
  const { data: activity } = useQuery({
    queryKey: ["activity"],
    queryFn: api.getActivityFeed,
  });

  return (
    <div className="space-y-6">
      <PageHeader title="Dashboard" subtitle="Overview of your fintech platform" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {statsLoading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="rounded-xl border bg-card p-6 animate-pulse">
                <div className="h-10 w-10 rounded-lg bg-muted mb-4" />
                <div className="h-4 w-24 bg-muted rounded mb-2" />
                <div className="h-7 w-32 bg-muted rounded mb-2" />
                <div className="h-3 w-20 bg-muted rounded" />
              </div>
            ))
          : stats?.map((stat, i) => <StatCard key={i} {...stat} />)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ChartCard
          title="Revenue Growth"
          subtitle="Monthly revenue vs last year"
          className="lg:col-span-2"
        >
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorSecondary" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#16a34a" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#16a34a" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#2563eb"
                  fill="url(#colorValue)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="secondary"
                  stroke="#16a34a"
                  fill="url(#colorSecondary)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Real-time Activity" subtitle="Latest platform events">
          <div className="space-y-1 max-h-[350px] overflow-y-auto scrollbar-thin -mx-2">
            {activity?.map((event) => (
              <ActivityItem key={event.id} {...event} />
            ))}
          </div>
        </ChartCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Volume Overview" subtitle="Transaction volume trends">
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#2563eb"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="secondary"
                  stroke="#16a34a"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <h3 className="font-semibold text-base mb-1">Quick Metrics</h3>
          <p className="text-sm text-muted-foreground mb-6">Key performance indicators</p>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Avg. Transaction", value: "$2,450", change: "+8.2%" },
              { label: "Active Users", value: "142,890", change: "+5.7%" },
              { label: "Success Rate", value: "98.3%", change: "+0.5%" },
              { label: "Pending KYC", value: "1,234", change: "-12.3%" },
              { label: "Chargebacks", value: "0.12%", change: "-0.03%" },
              { label: "Response Time", value: "142ms", change: "-8ms" },
            ].map((metric) => (
              <div key={metric.label} className="p-3 rounded-lg bg-muted/50">
                <p className="text-xs text-muted-foreground">{metric.label}</p>
                <p className="text-lg font-bold mt-1">{metric.value}</p>
                <p className="text-xs text-emerald-600 dark:text-emerald-400">{metric.change}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
