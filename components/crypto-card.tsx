"use client"

import type { CryptoPrice } from "@/hooks/use-realtime-data"
import { TrendingUp, TrendingDown } from "lucide-react"
import { useEffect, useState } from "react"

interface CryptoCardProps {
  crypto: CryptoPrice
}

export function CryptoCard({ crypto }: CryptoCardProps) {
  const [prevPrice, setPrevPrice] = useState(crypto.price)
  const [isUpdating, setIsUpdating] = useState(false)

  useEffect(() => {
    if (prevPrice !== crypto.price) {
      setIsUpdating(true)
      const timer = setTimeout(() => setIsUpdating(false), 600)
      setPrevPrice(crypto.price)
      return () => clearTimeout(timer)
    }
  }, [crypto.price, prevPrice])

  const isPositive = crypto.change24h >= 0
  const priceChange = crypto.price - prevPrice

  return (
    <div className="bg-card border border-border rounded-lg p-4 hover:border-primary transition-all duration-300 hover:shadow-lg animate-slide-up">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-card-foreground">{crypto.name}</h3>
          <p className="text-sm text-muted-foreground">{crypto.symbol}</p>
        </div>
        <div className="live-indicator">
          <div className="live-dot" />
          <span className="text-xs text-muted-foreground">Live</span>
        </div>
      </div>

      <div
        className={`text-2xl font-bold mb-2 ${
          isUpdating ? (priceChange > 0 ? "animate-price-up" : "animate-price-down") : ""
        }`}
      >
        ${crypto.price.toLocaleString()}
      </div>

      <div className="flex items-center gap-2">
        <div
          className={`flex items-center gap-1 px-2 py-1 rounded text-sm font-medium ${
            isPositive ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
          }`}
        >
          {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          {isPositive ? "+" : ""}
          {crypto.change24h.toFixed(2)}%
        </div>
        <div className="text-xs text-muted-foreground">24h change</div>
      </div>

      {/* Mini sparkline visualization */}
      <div className="mt-4 h-12 bg-secondary/30 rounded flex items-end gap-0.5 p-1">
        {crypto.history.slice(-10).map((point, idx) => {
          const minPrice = Math.min(...crypto.history.map((p) => p.price))
          const maxPrice = Math.max(...crypto.history.map((p) => p.price))
          const range = maxPrice - minPrice || 1
          const height = ((point.price - minPrice) / range) * 100

          return (
            <div
              key={idx}
              className="flex-1 bg-primary/70 rounded-sm transition-all duration-300"
              style={{
                height: `${Math.max(10, height)}%`,
                opacity: 0.5 + (idx / crypto.history.length) * 0.5,
              }}
            />
          )
        })}
      </div>
    </div>
  )
}
