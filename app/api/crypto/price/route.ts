import { NextResponse } from "next/server";

export async function GET() {
  try {
    const response = await fetch(
      "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana,cardano&vs_currencies=usd&include_24hr_change=true",
      {
        headers: {
          Accept: "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error(`CoinGecko API error: ${response.status}`);
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("CoinGecko API error:", error);

    // Fallback данные
    return NextResponse.json({
      success: false,
      data: {
        bitcoin: { usd: 45000, usd_24h_change: 2.5 },
        ethereum: { usd: 2500, usd_24h_change: 1.8 },
        solana: { usd: 95, usd_24h_change: 5.2 },
        cardano: { usd: 0.48, usd_24h_change: -0.3 },
      },
    });
  }
}
