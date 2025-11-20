"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Activity } from "lucide-react"

export function VolatilityPage() {
  const volatilityData = [
    { time: "00:00", btc: 45, eth: 38, sol: 52, ada: 28 },
    { time: "04:00", btc: 48, eth: 41, sol: 55, ada: 30 },
    { time: "08:00", btc: 42, eth: 39, sol: 50, ada: 26 },
    { time: "12:00", btc: 50, eth: 45, sol: 58, ada: 32 },
    { time: "16:00", btc: 46, eth: 42, sol: 54, ada: 29 },
    { time: "20:00", btc: 52, eth: 48, sol: 61, ada: 35 },
    { time: "24:00", btc: 49, eth: 44, sol: 57, ada: 31 },
  ]

  const comparisonData = [
    { name: "Bitcoin", volatility: 45, volume: 28.5 },
    { name: "Ethereum", volatility: 44, volume: 18.2 },
    { name: "Solana", volatility: 56, volume: 5.8 },
    { name: "Cardano", volatility: 30, volume: 1.2 },
  ]

  return (
    <div className="space-y-6 p-4 md:p-6 animate-fade-in">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2">
          <Activity className="w-8 h-8" />
          Market Volatility Analysis
        </h1>
        <p className="text-muted-foreground mt-1">Compare crypto volatility and trading patterns</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "BTC Volatility", value: "49%", trend: "up" },
          { label: "ETH Volatility", value: "44%", trend: "down" },
          { label: "SOL Volatility", value: "56%", trend: "up" },
          { label: "ADA Volatility", value: "31%", trend: "stable" },
        ].map((item, idx) => (
          <Card
            key={idx}
            className="bg-card border-border animate-slide-up"
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-xs md:text-sm text-muted-foreground">{item.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl md:text-3xl font-bold text-card-foreground">{item.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-card border-border animate-slide-up" style={{ animationDelay: "0.4s" }}>
        <CardHeader>
          <CardTitle>Volatility Over Time</CardTitle>
          <CardDescription>24h volatility percentage by asset</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={volatilityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="time" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip
                contentStyle={{ backgroundColor: "var(--color-card)", border: "1px solid var(--color-border)" }}
              />
              <Legend />
              <Line type="monotone" dataKey="btc" stroke="#9f7aea" strokeWidth={2} dot={false} name="Bitcoin" />
              <Line type="monotone" dataKey="eth" stroke="#48bb78" strokeWidth={2} dot={false} name="Ethereum" />
              <Line type="monotone" dataKey="sol" stroke="#4299e1" strokeWidth={2} dot={false} name="Solana" />
              <Line type="monotone" dataKey="ada" stroke="#ed8936" strokeWidth={2} dot={false} name="Cardano" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="bg-card border-border animate-slide-up" style={{ animationDelay: "0.5s" }}>
        <CardHeader>
          <CardTitle>Volatility vs Volume</CardTitle>
          <CardDescription>Relationship between volatility and trading volume</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={comparisonData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="name" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip
                contentStyle={{ backgroundColor: "var(--color-card)", border: "1px solid var(--color-border)" }}
              />
              <Legend />
              <Area
                type="monotone"
                dataKey="volatility"
                stackId="1"
                stroke="#9f7aea"
                fill="#9f7aea"
                fillOpacity={0.6}
                name="Volatility %"
              />
              <Area
                type="monotone"
                dataKey="volume"
                stackId="1"
                stroke="#48bb78"
                fill="#48bb78"
                fillOpacity={0.6}
                name="Volume (B)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
