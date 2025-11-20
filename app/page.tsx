"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { DashboardOverview } from "@/components/pages/dashboard-overview"
import { RealtimeMonitoring } from "@/components/pages/realtime-monitoring"
import { ReportsPage } from "@/components/pages/reports"
import { SettingsPage } from "@/components/pages/settings"
import { RealtimeCryptoPage } from "@/components/pages/realtime-crypto"
import { MobileNav } from "@/components/mobile-nav"
import { PortfolioPage } from "@/components/pages/portfolio"
import { VolatilityPage } from "@/components/pages/volatility"
import { Suspense } from "react"

function PageContent({
  activeTab,
}: {
  activeTab: string
}) {
  return (
    <>
      {activeTab === "overview" && <DashboardOverview />}
      {activeTab === "crypto" && <RealtimeCryptoPage />}
      {activeTab === "portfolio" && <PortfolioPage />}
      {activeTab === "volatility" && <VolatilityPage />}
      {activeTab === "realtime" && <RealtimeMonitoring />}
      {activeTab === "reports" && <ReportsPage />}
      {activeTab === "settings" && <SettingsPage />}
    </>
  )
}

export default function DashboardPage() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const getActiveTab = () => {
    const tab = searchParams?.get("tab")
    if (tab?.includes("crypto")) return "crypto"
    if (tab?.includes("portfolio")) return "portfolio"
    if (tab?.includes("volatility")) return "volatility"
    if (tab?.includes("realtime")) return "realtime"
    if (tab?.includes("reports")) return "reports"
    if (tab?.includes("settings")) return "settings"
    return "overview"
  }

  const activeTab = getActiveTab()

  const handleTabChange = (tab: string) => {
    if (tab === "overview") {
      router.push("/")
    } else {
      router.push(`/?tab=${tab}`)
    }
  }

  return (
    <div className="flex h-screen bg-background flex-col lg:flex-row">
      <Sidebar activeTab={activeTab} onTabChange={handleTabChange} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <MobileNav activeTab={activeTab} onTabChange={handleTabChange} />

        <main className="flex-1 overflow-auto transition-all duration-300">
          <div className="animate-fade-in">
            <Suspense fallback={<div className="p-6 text-center text-muted-foreground">Loading...</div>}>
              <PageContent activeTab={activeTab} />
            </Suspense>
          </div>
        </main>
      </div>
    </div>
  )
}
