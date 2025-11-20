"use client"

import { TrendingUp, TrendingDown } from "lucide-react"

interface MetricCardProps {
  label: string
  value: string | number
  change?: number
  trend?: "up" | "down"
  animated?: boolean
}

export function MetricCard({ label, value, change, trend, animated = true }: MetricCardProps) {
  return (
    <div
      className={`bg-card border border-border rounded-lg p-6 transition-all duration-300 hover:border-border/80 hover:shadow-lg ${
        animated ? "animate-slide-up" : ""
      }`}
    >
      <p className="text-sm font-medium text-muted-foreground mb-2">{label}</p>
      <div className="flex items-end justify-between gap-4">
        <h3 className="text-3xl font-bold text-card-foreground">{value}</h3>
        {change !== undefined && (
          <div
            className={`flex items-center gap-1 text-sm font-medium px-3 py-1.5 rounded-md transition-all duration-300 ${
              trend === "up"
                ? "bg-green-500/10 text-green-600 dark:text-green-500"
                : "bg-red-500/10 text-red-600 dark:text-red-500"
            }`}
          >
            {trend === "up" ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            {trend === "up" ? "+" : ""}
            {change}%
          </div>
        )}
      </div>
    </div>
  )
}
