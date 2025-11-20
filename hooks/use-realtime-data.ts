"use client"

import { useState, useEffect } from "react"

export interface CryptoPrice {
  id: string
  symbol: string
  name: string
  price: number
  change24h: number
  history: Array<{ time: string; price: number }>
}

export function useRealtimeData() {
  const [cryptoData, setCryptoData] = useState<CryptoPrice[]>([
    {
      id: "bitcoin",
      symbol: "BTC",
      name: "Bitcoin",
      price: 94250.5,
      change24h: 2.45,
      history: [],
    },
    {
      id: "ethereum",
      symbol: "ETH",
      name: "Ethereum",
      price: 3456.8,
      change24h: -1.23,
      history: [],
    },
    {
      id: "solana",
      symbol: "SOL",
      name: "Solana",
      price: 245.45,
      change24h: 3.12,
      history: [],
    },
    {
      id: "cardano",
      symbol: "ADA",
      name: "Cardano",
      price: 1.24,
      change24h: 1.5,
      history: [],
    },
  ])

  const [metrics, setMetrics] = useState({
    totalMarketCap: 2450000000000,
    volume24h: 95000000000,
    btcDominance: 52.3,
  })

  useEffect(() => {
    // Initialize history with realistic starting prices
    setCryptoData((prev) =>
      prev.map((crypto) => ({
        ...crypto,
        history: Array.from({ length: 20 }, (_, i) => ({
          time: `${i}m`,
          price: crypto.price * (0.98 + Math.random() * 0.04),
        })),
      })),
    )
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCryptoData((prev) =>
        prev.map((crypto) => {
          // Realistic price movement (±0.5%)
          const changePercent = (Math.random() - 0.5) * 0.01
          const newPrice = crypto.price * (1 + changePercent)
          const change24h = crypto.change24h + (Math.random() - 0.5) * 0.1

          // Add to history
          const newHistory = [...crypto.history.slice(-19), { time: new Date().toLocaleTimeString(), price: newPrice }]

          return {
            ...crypto,
            price: Number.parseFloat(newPrice.toFixed(2)),
            change24h: Number.parseFloat(change24h.toFixed(2)),
            history: newHistory,
          }
        }),
      )

      // Update metrics
      setMetrics((prev) => ({
        totalMarketCap: prev.totalMarketCap * (1 + (Math.random() - 0.5) * 0.002),
        volume24h: prev.volume24h * (1 + (Math.random() - 0.5) * 0.01),
        btcDominance: Math.max(40, Math.min(55, prev.btcDominance + (Math.random() - 0.5) * 0.2)),
      }))
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return { cryptoData, metrics }
}
