"use client"

import * as React from "react"
import { Header } from "@/components/ui/header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { EmptyState } from "@/components/ui/empty-state"
import { cn, formatCurrency } from "@/lib/utils"
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend,
} from "recharts"
import { Download, TrendingUp, TrendingDown, PiggyBank } from "lucide-react"
import { useTheme } from "next-themes"
import { toast } from "sonner"

const pieData = [
  { name: "Food & Drinks", value: 85000, color: "#2563eb" },
  { name: "Transport", value: 42000, color: "#16a34a" },
  { name: "Shopping", value: 65000, color: "#ea580c" },
  { name: "Bills", value: 35000, color: "#8b5cf6" },
  { name: "Entertainment", value: 28000, color: "#ec4899" },
  { name: "Others", value: 15000, color: "#94a3b8" },
]

const monthlyData = [
  { month: "Aug", income: 450000, expense: 280000 },
  { month: "Sep", income: 450000, expense: 310000 },
  { month: "Oct", income: 450000, expense: 265000 },
  { month: "Nov", income: 500000, expense: 340000 },
  { month: "Dec", income: 550000, expense: 420000 },
  { month: "Jan", income: 480000, expense: 290000 },
]

const insights = [
  { label: "Total Income", value: 2880000, change: "+12%", positive: true },
  { label: "Total Expenses", value: 1905000, change: "+8%", positive: false },
  { label: "Avg Monthly Spend", value: 317500, change: "+5%", positive: false },
  { label: "Savings Rate", value: 33.8, change: "+4%", positive: true, isPercent: true },
]

export default function AnalyticsPage() {
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"
  const [isLoading, setIsLoading] = React.useState(true)

  React.useEffect(() => {
    const load = async () => {
      await new Promise((resolve) => setTimeout(resolve, 1200))
      setIsLoading(false)
    }
    load()
  }, [])

  const CustomPieTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const total = pieData.reduce((sum, d) => sum + d.value, 0)
      const percent = ((payload[0].value / total) * 100).toFixed(1)
      return (
        <div className="rounded-xl border border-border/50 bg-card px-3 py-2 shadow-lg">
          <p className="text-xs font-medium">{payload[0].name}</p>
          <p className="text-sm font-bold">{formatCurrency(payload[0].value)} ({percent}%)</p>
        </div>
      )
    }
    return null
  }

  const CustomBarTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-xl border border-border/50 bg-card px-3 py-2 shadow-lg">
          <p className="text-xs text-muted-foreground">{label}</p>
          {payload.map((p: any) => (
            <p key={p.name} className="text-sm font-bold" style={{ color: p.color }}>
              {p.name}: {formatCurrency(p.value)}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header title="Analytics" />
        <div className="px-4 pt-4 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-24 rounded-2xl" />
            ))}
          </div>
          <Skeleton className="h-64 rounded-2xl" />
          <Skeleton className="h-48 rounded-2xl" />
        </div>
      </div>
    )
  }

  const totalSpend = pieData.reduce((sum, d) => sum + d.value, 0)

  return (
    <div className="min-h-screen bg-background">
      <Header
        title="Analytics"
        showBack
        backFallbackRoute="/"
        rightAction={
          <button
            onClick={() => toast.success("Report downloaded")}
            className="touch-target flex items-center justify-center rounded-xl hover:bg-muted transition-colors"
          >
            <Download className="h-5 w-5" />
          </button>
        }
      />

      <div className="px-4 pt-4 space-y-5">
        {/* Insights Grid */}
        <div className="grid grid-cols-2 gap-3">
          {insights.map((item, i) => (
            <div
              key={item.label}
            >
              <Card className="p-4">
                <p className="text-xs text-muted-foreground mb-1">{item.label}</p>
                <p className="text-lg font-bold">
                  {item.isPercent ? `${item.value}%` : formatCurrency(item.value)}
                </p>
                <div className={cn(
                  "flex items-center gap-1 text-xs mt-1",
                  item.positive ? "text-success" : "text-error"
                )}>
                  {item.positive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {item.change} vs last month
                </div>
              </Card>
            </div>
          ))}
        </div>

        {/* Pie Chart */}
        <div
        >
          <Card>
            <h3 className="text-sm font-semibold mb-1">Spending Breakdown</h3>
            <p className="text-xs text-muted-foreground mb-4">
              Total: {formatCurrency(totalSpend)}
            </p>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                  animationDuration={800}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomPieTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-3">
              {pieData.map((item) => (
                <div key={item.name} className="flex items-center gap-2 text-xs">
                  <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-muted-foreground">{item.name}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Bar Chart */}
        <div
        >
          <Card>
            <h3 className="text-sm font-semibold mb-4">Monthly Trends</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={monthlyData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke={isDark ? "#334155" : "#e2e8f0"}
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: isDark ? "#94a3b8" : "#64748b" }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: isDark ? "#94a3b8" : "#64748b" }}
                  tickFormatter={(val) => `₦${(val / 1000).toFixed(0)}k`}
                />
                <Tooltip content={<CustomBarTooltip />} />
                <Legend
                  wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }}
                />
                <Bar
                  dataKey="income"
                  fill="#16a34a"
                  radius={[6, 6, 0, 0]}
                  name="Income"
                  animationDuration={800}
                />
                <Bar
                  dataKey="expense"
                  fill="#2563eb"
                  radius={[6, 6, 0, 0]}
                  name="Expenses"
                  animationDuration={800}
                />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Category Insights */}
        <div
          className="space-y-3 pb-4"
        >
          <h3 className="text-sm font-semibold">Category Insights</h3>
          {pieData.slice(0, 3).map((cat, i) => {
            const percent = ((cat.value / totalSpend) * 100).toFixed(1)
            return (
              <Card key={cat.name} className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: cat.color }} />
                    <span className="text-sm font-medium">{cat.name}</span>
                  </div>
                  <span className="text-sm font-bold">{formatCurrency(cat.value)}</span>
                </div>
                <div className="relative h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 rounded-full"
                    style={{ backgroundColor: cat.color }}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1">{percent}% of total spending</p>
              </Card>
            )
          })}
        </div>

        <div className="h-4" />
      </div>
    </div>
  )
}
