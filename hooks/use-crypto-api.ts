"use client";

import { useState, useEffect, useRef } from "react";

export interface CryptoPrice {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  history: Array<{ time: string; price: number }>;
}

interface ApiResponse {
  success: boolean;
  data: any;
}

interface CoinGeckoData {
  bitcoin?: { usd: number; usd_24h_change: number };
  ethereum?: { usd: number; usd_24h_change: number };
  solana?: { usd: number; usd_24h_change: number };
  cardano?: { usd: number; usd_24h_change: number };
}

interface GlobalData {
  data?: {
    total_market_cap?: { usd?: number };
    total_volume?: { usd?: number };
    market_cap_percentage?: { btc?: number };
  };
}

const CACHE_KEY = "crypto-data-cache";
const CACHE_DURATION = 30000; // 30 seconds

interface CachedData {
  data: CryptoPrice[];
  timestamp: number;
}

const initialCryptoData: CryptoPrice[] = [
  {
    id: "bitcoin",
    symbol: "BTC",
    name: "Bitcoin",
    price: 45000,
    change24h: 2.5,
    history: [],
  },
  {
    id: "ethereum",
    symbol: "ETH",
    name: "Ethereum",
    price: 2500,
    change24h: 1.8,
    history: [],
  },
  {
    id: "solana",
    symbol: "SOL",
    name: "Solana",
    price: 95,
    change24h: 5.2,
    history: [],
  },
  {
    id: "cardano",
    symbol: "ADA",
    name: "Cardano",
    price: 0.48,
    change24h: -0.3,
    history: [],
  },
];

export function useCryptoAPIOptimized() {
  const [cryptoData, setCryptoData] =
    useState<CryptoPrice[]>(initialCryptoData);
  const [metrics, setMetrics] = useState({
    totalMarketCap: 1700000000000,
    volume24h: 85000000000,
    btcDominance: 52.5,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const getCachedData = (): CryptoPrice[] | null => {
    if (typeof window === "undefined") return null;
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (!cached) return null;
      const { data, timestamp }: CachedData = JSON.parse(cached);
      if (Date.now() - timestamp < CACHE_DURATION) {
        return data;
      }
      localStorage.removeItem(CACHE_KEY);
    } catch (e) {
      console.error("Cache error:", e);
    }
    return null;
  };

  const setCachedData = (data: CryptoPrice[]) => {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(
        CACHE_KEY,
        JSON.stringify({ data, timestamp: Date.now() })
      );
    } catch (e) {
      console.error("Cache save error:", e);
    }
  };

  // hooks/use-crypto-api.ts - обновите функцию fetchCryptoData
  const fetchCryptoData = async () => {
    try {
      setError(null);

      const cachedData = getCachedData();
      if (cachedData) {
        setCryptoData(cachedData);
        setIsLoading(false);
        return;
      }

      abortControllerRef.current = new AbortController();

      const response = await fetch(
        "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana,cardano&vs_currencies=usd&include_24hr_change=true",
        { signal: abortControllerRef.current.signal }
      );

      if (!response.ok) throw new Error("Failed to fetch crypto data");

      const data = (await response.json()) as CoinGeckoData;

      const updatedData = cryptoData.map((crypto) => {
        const coinData = data[crypto.id as keyof CoinGeckoData];
        if (!coinData) return crypto;

        const newPrice = coinData.usd;
        const change24h = coinData.usd_24h_change;

        // Исправляем формат истории - добавляем правильные временные метки
        const now = new Date();
        const newHistory = [
          ...crypto.history.slice(-19), // сохраняем последние 19 точек
          {
            time: now.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            }),
            price: newPrice,
            timestamp: now.getTime(), // добавляем timestamp для сортировки
          },
        ];

        return {
          ...crypto,
          price: Number(newPrice.toFixed(2)),
          change24h: Number(change24h.toFixed(2)),
          history: newHistory,
        };
      });

      setCryptoData(updatedData);
      setCachedData(updatedData);
      setIsLoading(false);
    } catch (err) {
      if (err instanceof Error && err.name !== "AbortError") {
        console.error("Crypto API error:", err);
        setError(err.message);
      }
      setIsLoading(false);
    }
  };
  const fetchMarketData = async () => {
    try {
      const response = await fetch("/api/crypto/global");

      if (!response.ok) throw new Error("Failed to fetch market data");

      const result: ApiResponse = await response.json();
      const data: GlobalData = result.data;

      setMetrics({
        totalMarketCap:
          data.data?.total_market_cap?.usd || metrics.totalMarketCap,
        volume24h: data.data?.total_volume?.usd || metrics.volume24h,
        btcDominance:
          data.data?.market_cap_percentage?.btc || metrics.btcDominance,
      });
    } catch (err) {
      console.error("Market data error:", err);
      // Сохраняем текущие значения при ошибке
    }
  };

  useEffect(() => {
    let mounted = true;

    const init = async () => {
      if (mounted) {
        setIsLoading(true);
        await Promise.all([fetchCryptoData(), fetchMarketData()]);
        if (mounted) {
          setIsLoading(false);
        }
      }
    };

    init();

    const interval = setInterval(() => {
      fetchCryptoData();
    }, 30000);

    const marketInterval = setInterval(() => {
      fetchMarketData();
    }, 60000);

    return () => {
      mounted = false;
      clearInterval(interval);
      clearInterval(marketInterval);
      abortControllerRef.current?.abort();
    };
  }, []);

  return { cryptoData, metrics, isLoading, error };
}

export function useCryptoAPI() {
  return useCryptoAPIOptimized();
}
