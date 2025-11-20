"use client"

import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface ChartContainerProps {
  title: string
  description?: string
  data: any[]
  type: "line" | "area" | "bar"
  dataKey: string
}

export function ChartContainer({ title, description, data, type, dataKey }: ChartContainerProps) {
  const getComputedColor = () => {
    if (typeof window === "undefined") return "#ffffff"
    const computedStyle = getComputedStyle(document.documentElement)
    const isDark = document.documentElement.classList.contains("dark")
    return isDark ? "#e5e5e5" : "#1a1a1a"
  }

  const Chart = () => {
    const color = getComputedColor()

    switch (type) {
      case "line":
        return (
          <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={color} opacity={0.1} />
            <XAxis dataKey="name" stroke={color} style={{ fontSize: "12px" }} />
            <YAxis stroke={color} style={{ fontSize: "12px" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--color-card)",
                border: "1px solid var(--color-border)",
                borderRadius: "8px",
              }}
            />
            <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} dot={false} />
          </LineChart>
        )
      case "area":
        return (
          <AreaChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={color} opacity={0.1} />
            <XAxis dataKey="name" stroke={color} style={{ fontSize: "12px" }} />
            <YAxis stroke={color} style={{ fontSize: "12px" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--color-card)",
                border: "1px solid var(--color-border)",
                borderRadius: "8px",
              }}
            />
            <Area type="monotone" dataKey={dataKey} stroke={color} fill={color} fillOpacity={0.1} />
          </AreaChart>
        )
      case "bar":
        return (
          <BarChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={color} opacity={0.1} />
            <XAxis dataKey="name" stroke={color} style={{ fontSize: "12px" }} />
            <YAxis stroke={color} style={{ fontSize: "12px" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--color-card)",
                border: "1px solid var(--color-border)",
                borderRadius: "8px",
              }}
            />
            <Bar dataKey={dataKey} fill={color} radius={[8, 8, 0, 0]} />
          </BarChart>
        )
    }
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground">{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <Chart />
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
