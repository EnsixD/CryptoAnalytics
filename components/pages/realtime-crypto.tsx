"use client";

import { useCryptoAPIOptimized } from "@/hooks/use-crypto-api";
import { CryptoCard } from "@/components/crypto-card";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { TrendingUp, AlertCircle, Loader } from "lucide-react";

export function RealtimeCryptoPage() {
  const { cryptoData, metrics, isLoading, error } = useCryptoAPIOptimized();

  const getComputedColor = () => {
    if (typeof window === "undefined") return "#ffffff";
    const isDark = document.documentElement.classList.contains("dark");
    return isDark ? "#e5e5e5" : "#1a1a1a";
  };

  return (
    <div className="space-y-4 md:space-y-6 p-4 md:p-6 animate-fade-in">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2">
          <TrendingUp className="w-6 md:w-8 h-6 md:h-8" />
          Real-Time Crypto Market
        </h1>
        <p className="text-sm md:text-base text-muted-foreground mt-1">
          Live cryptocurrency prices and market data from CoinGecko
        </p>
      </div>

      {error && (
        <Card className="bg-red-500/10 border-red-500/20 animate-slide-up">
          <CardContent className="pt-6 flex items-center gap-2 text-red-500">
            <AlertCircle className="w-4 md:w-5 h-4 md:h-5" />
            <p className="text-sm">{error}</p>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
        <Card
          className="bg-card border-border animate-slide-up"
          style={{ animationDelay: "0.1s" }}
        >
          <CardHeader className="pb-2 md:pb-3">
            <CardTitle className="text-xs md:text-sm font-medium text-muted-foreground">
              Market Cap
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl md:text-2xl font-bold text-card-foreground">
              ${(metrics.totalMarketCap / 1000000000000).toFixed(2)}T
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Total market capitalization
            </p>
          </CardContent>
        </Card>

        <Card
          className="bg-card border-border animate-slide-up"
          style={{ animationDelay: "0.2s" }}
        >
          <CardHeader className="pb-2 md:pb-3">
            <CardTitle className="text-xs md:text-sm font-medium text-muted-foreground">
              24h Volume
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl md:text-2xl font-bold text-card-foreground">
              ${(metrics.volume24h / 1000000000).toFixed(2)}B
            </div>
            <p className="text-xs text-muted-foreground mt-1">Trading volume</p>
          </CardContent>
        </Card>

        <Card
          className="bg-card border-border animate-slide-up"
          style={{ animationDelay: "0.3s" }}
        >
          <CardHeader className="pb-2 md:pb-3">
            <CardTitle className="text-xs md:text-sm font-medium text-muted-foreground">
              BTC Dominance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl md:text-2xl font-bold text-card-foreground">
              {metrics.btcDominance.toFixed(2)}%
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Market dominance
            </p>
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="text-lg md:text-xl font-semibold text-foreground mb-3 md:mb-4">
          Top Cryptocurrencies
        </h2>
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader className="w-6 h-6 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {cryptoData.map((crypto, idx) => (
              <div key={crypto.id} style={{ animationDelay: `${idx * 0.1}s` }}>
                <CryptoCard crypto={crypto} />
              </div>
            ))}
          </div>
        )}
      </div>

      <Card
        className="bg-card border-border animate-slide-up overflow-x-auto"
        style={{ animationDelay: "0.5s" }}
      >
        <CardHeader>
          <CardTitle className="text-lg md:text-xl">
            Bitcoin Price History
          </CardTitle>
          <CardDescription className="text-xs md:text-sm">
            Last 20 data points (updates every 30 seconds)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={cryptoData[0]?.history || []}>
              <defs>
                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor={getComputedColor()}
                    stopOpacity={0.3}
                  />
                  <stop
                    offset="95%"
                    stopColor={getComputedColor()}
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke={getComputedColor()}
                opacity={0.1}
              />
              <XAxis
                dataKey="time"
                stroke={getComputedColor()}
                style={{ fontSize: "11px" }}
              />
              <YAxis stroke={getComputedColor()} style={{ fontSize: "11px" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <Area
                type="monotone"
                dataKey="price"
                stroke={getComputedColor()}
                fillOpacity={1}
                fill="url(#colorPrice)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
