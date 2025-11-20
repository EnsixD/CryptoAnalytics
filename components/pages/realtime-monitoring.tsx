"use client"

import { useState, useEffect } from "react"
import { MetricCard } from "@/components/metric-card"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity } from "lucide-react"

interface LiveMetric {
  label: string
  value: number
  change: number
  trend: "up" | "down"
}

export function RealtimeMonitoring() {
  const [liveMetrics, setLiveMetrics] = useState<LiveMetric[]>([
    { label: "Current Users", value: 342, change: 15, trend: "up" },
    { label: "Requests/sec", value: 1240, change: 8, trend: "up" },
    { label: "Avg Response", value: 127, change: -5, trend: "down" },
    { label: "Error Rate", value: 0.12, change: -2, trend: "down" },
  ])

  const [events, setEvents] = useState<Array<{ id: number; text: string; time: string }>>([
    { id: 1, text: "User session started", time: "just now" },
    { id: 2, text: "API call completed", time: "5s ago" },
    { id: 3, text: "Cache invalidated", time: "12s ago" },
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveMetrics((prev) =>
        prev.map((metric) => ({
          ...metric,
          value: metric.value + (Math.random() * 20 - 10),
          change: Math.floor(Math.random() * 20 - 10),
          trend: Math.random() > 0.5 ? "up" : "down",
        })),
      )

      // Add new event
      setEvents((prev) => [
        {
          id: Math.max(...prev.map((e) => e.id), 0) + 1,
          text: ["User session started", "API call completed", "Cache invalidated"][Math.floor(Math.random() * 3)],
          time: "just now",
        },
        ...prev.slice(0, 4),
      ])
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
          Real-time Monitoring
        </h2>
        <p className="text-muted-foreground mt-1">Live system metrics updated every 2 seconds</p>
      </div>

      {/* Live Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {liveMetrics.map((metric, idx) => (
          <MetricCard
            key={idx}
            label={metric.label}
            value={metric.value.toFixed(0)}
            change={metric.change}
            trend={metric.trend}
            animated
          />
        ))}
      </div>

      {/* Live Events Feed */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Live Events
          </CardTitle>
          <CardDescription>System activity in real-time</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {events.map((event, idx) => (
              <div
                key={event.id}
                className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg border border-border/50 animate-slide-left"
                style={{
                  animationDelay: `${idx * 100}ms`,
                }}
              >
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{event.text}</p>
                  <p className="text-xs text-muted-foreground">{event.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
