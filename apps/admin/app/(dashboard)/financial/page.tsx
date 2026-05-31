"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { StatCard } from "@/components/ui/stat-card";
import { ChartCard } from "@/components/ui/chart-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/page-header";
import { formatCurrency } from "@/lib/utils";
import * as Icons from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";

const revenueBySource = [
  { name: "Transaction Fees", value: 1450000 },
  { name: "Subscription", value: 890000 },
  { name: "Withdrawal Fees", value: 560000 },
  { name: "API Access", value: 340000 },
  { name: "Other", value: 120000 },
];

const COLORS = ["#2563eb", "#16a34a", "#ea580c", "#8b5cf6", "#64748b"];

const monthlyRevenue = [
  { name: "Jan", revenue: 320000, expenses: 180000 },
  { name: "Feb", revenue: 410000, expenses: 210000 },
  { name: "Mar", revenue: 380000, expenses: 195000 },
  { name: "Apr", revenue: 520000, expenses: 240000 },
  { name: "May", revenue: 480000, expenses: 225000 },
  { name: "Jun", revenue: 610000, expenses: 280000 },
  { name: "Jul", revenue: 590000, expenses: 270000 },
  { name: "Aug", revenue: 720000, expenses: 310000 },
  { name: "Sep", revenue: 680000, expenses: 290000 },
  { name: "Oct", revenue: 810000, expenses: 350000 },
  { name: "Nov", revenue: 760000, expenses: 330000 },
  { name: "Dec", revenue: 940000, expenses: 400000 },
];

const pendingPayouts = [
  { id: "PO-001", merchant: "Acme Corp", amount: 45000, status: "pending", date: "2026-05-21" },
  { id: "PO-002", merchant: "TechStart Inc", amount: 28000, status: "processing", date: "2026-05-21" },
  { id: "PO-003", merchant: "GlobalTrade Ltd", amount: 62000, status: "pending", date: "2026-05-20" },
  { id: "PO-004", merchant: "QuickPay Services", amount: 15000, status: "processing", date: "2026-05-20" },
  { id: "PO-005", merchant: "DigitalWallets Co", amount: 89000, status: "pending", date: "2026-05-19" },
];

export default function FinancialPage() {
  const { data: metrics } = useQuery({
    queryKey: ["financialMetrics"],
    queryFn: api.getFinancialMetrics,
  });

  return (
    <div className="space-y-6">
      <PageHeader title="Financial Management" subtitle="Revenue, payouts, and settlement tracking">
        <Button variant="outline" size="sm">
          <Icons.Download className="w-4 h-4 mr-2" />
          Generate Report
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <StatCard
          title="Total Revenue"
          value={formatCurrency(metrics?.totalRevenue || 0)}
          change={metrics?.revenueGrowth || 0}
          changeLabel="vs last month"
          icon="TrendingUp"
        />
        <StatCard
          title="Total Payouts"
          value={formatCurrency(metrics?.totalPayouts || 0)}
          change={metrics?.payoutGrowth || 0}
          changeLabel="vs last month"
          icon="Banknote"
        />
        <StatCard
          title="Total Fees"
          value={formatCurrency(metrics?.totalFees || 0)}
          change={8.5}
          changeLabel="vs last month"
          icon="Wallet"
        />
        <StatCard
          title="Pending Settlements"
          value={formatCurrency(metrics?.pendingSettlements || 0)}
          change={-3.2}
          changeLabel="vs last month"
          icon="CreditCard"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Revenue vs Expenses" subtitle="Monthly comparison">
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyRevenue}>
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
                <Bar dataKey="revenue" fill="#2563eb" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" fill="#ea580c" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Revenue by Source" subtitle="Breakdown of revenue streams">
          <div className="h-[300px] flex items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={revenueBySource}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {revenueBySource.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2">
              {revenueBySource.map((item, i) => (
                <div key={item.name} className="flex items-center gap-2 text-sm">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-muted-foreground">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-base">Pending Payouts</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">Settlements awaiting processing</p>
          </div>
          <Button variant="outline" size="sm">Process All</Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="p-3 text-left font-medium text-muted-foreground">Payout ID</th>
                  <th className="p-3 text-left font-medium text-muted-foreground">Merchant</th>
                  <th className="p-3 text-left font-medium text-muted-foreground">Amount</th>
                  <th className="p-3 text-left font-medium text-muted-foreground">Status</th>
                  <th className="p-3 text-left font-medium text-muted-foreground">Date</th>
                  <th className="p-3 text-right font-medium text-muted-foreground">Action</th>
                </tr>
              </thead>
              <tbody>
                {pendingPayouts.map((payout) => (
                  <tr key={payout.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="p-3 font-medium">{payout.id}</td>
                    <td className="p-3">{payout.merchant}</td>
                    <td className="p-3 font-medium">{formatCurrency(payout.amount)}</td>
                    <td className="p-3">
                      <Badge variant={payout.status === "pending" ? "warning" : "info"}>
                        {payout.status}
                      </Badge>
                    </td>
                    <td className="p-3 text-muted-foreground">{payout.date}</td>
                    <td className="p-3 text-right">
                      <Button variant="ghost" size="sm">Release</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
