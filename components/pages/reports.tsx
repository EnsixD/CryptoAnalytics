"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer } from "@/components/chart-container"
import { Download, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ReportsPage() {
  const monthlyData = [
    { name: "Jan", value: 2400, target: 2400 },
    { name: "Feb", value: 1398, target: 2210 },
    { name: "Mar", value: 9800, target: 2290 },
    { name: "Apr", value: 3908, target: 2000 },
    { name: "May", value: 4800, target: 2181 },
    { name: "Jun", value: 3800, target: 2500 },
  ]

  const deviceData = [
    { name: "Desktop", value: 65 },
    { name: "Mobile", value: 25 },
    { name: "Tablet", value: 10 },
  ]

  const engagementData = [
    { name: "Week 1", value: 45 },
    { name: "Week 2", value: 52 },
    { name: "Week 3", value: 48 },
    { name: "Week 4", value: 61 },
    { name: "Week 5", value: 55 },
    { name: "Week 6", value: 67 },
  ]

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 animate-slide-down">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Reports & Analytics</h2>
          <p className="text-muted-foreground mt-1">Detailed insights and performance metrics</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
          <Button size="sm" className="gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Report Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card className="bg-card border-border animate-slide-up">
          <CardHeader>
            <CardTitle className="text-lg">Total Sessions</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">125,430</p>
            <p className="text-sm text-green-600 dark:text-green-500 mt-2">+23% from last month</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border animate-slide-up" style={{ animationDelay: "100ms" }}>
          <CardHeader>
            <CardTitle className="text-lg">Unique Visitors</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">45,892</p>
            <p className="text-sm text-green-600 dark:text-green-500 mt-2">+18% from last month</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border animate-slide-up" style={{ animationDelay: "200ms" }}>
          <CardHeader>
            <CardTitle className="text-lg">Bounce Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">32.5%</p>
            <p className="text-sm text-green-600 dark:text-green-500 mt-2">-5% from last month</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <ChartContainer
          title="Monthly Revenue vs Target"
          description="Performance against goals"
          data={monthlyData}
          type="bar"
          dataKey="value"
        />
        <ChartContainer
          title="Traffic by Device"
          description="User distribution"
          data={deviceData}
          type="line"
          dataKey="value"
        />
      </div>

      {/* Full Width Chart */}
      <div>
        <ChartContainer
          title="User Engagement Trend"
          description="Weekly engagement metrics"
          data={engagementData}
          type="area"
          dataKey="value"
        />
      </div>
    </div>
  )
}
