import { NextResponse } from "next/server";

export async function GET() {
  try {
    const response = await fetch("https://api.coingecko.com/api/v3/global");

    if (!response.ok) {
      throw new Error(`CoinGecko Global API error: ${response.status}`);
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("CoinGecko Global API error:", error);

    // Fallback данные
    return NextResponse.json({
      success: false,
      data: {
        data: {
          total_market_cap: { usd: 1700000000000 },
          total_volume: { usd: 85000000000 },
          market_cap_percentage: { btc: 52.5 },
        },
      },
    });
  }
}
