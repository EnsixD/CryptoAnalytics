"use client"

import { useCryptoAPI } from "@/hooks/use-crypto-api"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { Wallet, TrendingUp, TrendingDown } from "lucide-react"

export function PortfolioPage() {
  const { cryptoData } = useCryptoAPI()

  const portfolioData = [
    { name: "Bitcoin", value: 45000, change: 5.2 },
    { name: "Ethereum", value: 25000, change: -2.1 },
    { name: "Solana", value: 15000, change: 12.3 },
    { name: "Cardano", value: 15000, change: 3.5 },
  ]

  const totalValue = portfolioData.reduce((sum, item) => sum + item.value, 0)
  const colors = ["#9f7aea", "#48bb78", "#4299e1", "#ed8936"]

  const allocationData = portfolioData.map((item) => ({
    name: item.name,
    value: Math.round((item.value / totalValue) * 100),
  }))

  return (
    <div className="space-y-6 p-4 md:p-6 animate-fade-in">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2">
          <Wallet className="w-8 h-8" />
          My Portfolio
        </h1>
        <p className="text-muted-foreground mt-1">Track your crypto assets and performance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-card border-border animate-slide-up">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-card-foreground">${totalValue.toLocaleString()}</div>
            <p className="text-xs text-green-500 mt-2 flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              +$2,450 (5.2%)
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Unrealized P&L</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-500">+$4,280</div>
            <p className="text-xs text-muted-foreground mt-2">Based on current prices</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border animate-slide-up" style={{ animationDelay: "0.2s" }}>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Assets</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-card-foreground">4</div>
            <p className="text-xs text-muted-foreground mt-2">In your portfolio</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card border-border animate-slide-up" style={{ animationDelay: "0.3s" }}>
          <CardHeader>
            <CardTitle>Portfolio Allocation</CardTitle>
            <CardDescription>Asset distribution by percentage</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={allocationData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {colors.map((color, index) => (
                    <Cell key={`cell-${index}`} fill={color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-card border-border animate-slide-up" style={{ animationDelay: "0.4s" }}>
          <CardHeader>
            <CardTitle>Holdings Performance</CardTitle>
            <CardDescription>24h change percentage</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={portfolioData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="name" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip
                  contentStyle={{ backgroundColor: "var(--color-card)", border: "1px solid var(--color-border)" }}
                />
                <Bar dataKey="change" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card border-border animate-slide-up" style={{ animationDelay: "0.5s" }}>
        <CardHeader>
          <CardTitle>Holdings</CardTitle>
          <CardDescription>Your crypto assets</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {portfolioData.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 bg-background/50 rounded-lg hover:bg-background transition-colors"
              >
                <div className="flex-1">
                  <p className="font-semibold text-foreground">{item.name}</p>
                  <p className="text-sm text-muted-foreground">${item.value.toLocaleString()}</p>
                </div>
                <div className={`text-right font-semibold ${item.change >= 0 ? "text-green-500" : "text-red-500"}`}>
                  {item.change >= 0 ? (
                    <TrendingUp className="w-4 h-4 inline mr-1" />
                  ) : (
                    <TrendingDown className="w-4 h-4 inline mr-1" />
                  )}
                  {item.change}%
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
