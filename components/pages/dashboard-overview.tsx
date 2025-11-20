"use client"

import { MetricCard } from "@/components/metric-card"
import { ChartContainer } from "@/components/chart-container"
import { useEffect, useState } from "react"

export function DashboardOverview() {
  const [metrics, setMetrics] = useState({
    revenue: 48394,
    users: 2841,
    conversion: 3.24,
    session: 222,
  })

  const [revenueData, setRevenueData] = useState([
    { name: "Mon", value: 4000 },
    { name: "Tue", value: 3000 },
    { name: "Wed", value: 2000 },
    { name: "Thu", value: 2780 },
    { name: "Fri", value: 1890 },
    { name: "Sat", value: 2390 },
    { name: "Sun", value: 3490 },
  ])

  const usersData = [
    { name: "Week 1", value: 2400 },
    { name: "Week 2", value: 1398 },
    { name: "Week 3", value: 9800 },
    { name: "Week 4", value: 3908 },
    { name: "Week 5", value: 4800 },
    { name: "Week 6", value: 3800 },
  ]

  const conversionData = [
    { name: "Jan", value: 65 },
    { name: "Feb", value: 59 },
    { name: "Mar", value: 80 },
    { name: "Apr", value: 81 },
    { name: "May", value: 56 },
    { name: "Jun", value: 55 },
    { name: "Jul", value: 40 },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => ({
        revenue: prev.revenue + Math.floor((Math.random() - 0.5) * 2000),
        users: prev.users + Math.floor((Math.random() - 0.5) * 50),
        conversion: Math.max(0.5, prev.conversion + (Math.random() - 0.5) * 0.5),
        session: prev.session + Math.floor((Math.random() - 0.5) * 20),
      }))

      setRevenueData((prev) => {
        const newData = [...prev.slice(1)]
        newData.push({
          name: `Day ${newData.length}`,
          value: Math.floor(2000 + Math.random() * 4000),
        })
        return newData
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="p-4 md:p-6 lg:p-8 animate-fade-in">
      {/* Metrics Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6 md:mb-8">
        <MetricCard
          label="Total Revenue"
          value={`$${metrics.revenue.toLocaleString()}`}
          change={12}
          trend="up"
          animated
        />
        <MetricCard label="Active Users" value={metrics.users.toLocaleString()} change={5} trend="up" animated />
        <MetricCard
          label="Conversion Rate"
          value={`${metrics.conversion.toFixed(2)}%`}
          change={-2}
          trend="down"
          animated
        />
        <MetricCard
          label="Avg. Session"
          value={`${Math.floor(metrics.session / 60)}m ${metrics.session % 60}s`}
          change={8}
          trend="up"
          animated
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
        <ChartContainer
          title="Revenue Trend"
          description="Weekly revenue performance"
          data={revenueData}
          type="area"
          dataKey="value"
        />
        <ChartContainer
          title="User Growth"
          description="Weekly active users"
          data={usersData}
          type="line"
          dataKey="value"
        />
      </div>

      {/* Full Width Chart */}
      <div className="grid grid-cols-1 gap-4 md:gap-6">
        <ChartContainer
          title="Conversion Rate by Month"
          description="Monthly conversion performance over time"
          data={conversionData}
          type="bar"
          dataKey="value"
        />
      </div>
    </div>
  )
}
