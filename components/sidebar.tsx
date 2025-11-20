"use client"

import { BarChart3, Activity, TrendingUp, FileText, Settings, Wallet } from "lucide-react"
import { useSearchParams } from "next/navigation"

interface SidebarProps {
  activeTab?: string
  onTabChange?: (tab: string) => void
}

export function Sidebar({ activeTab = "overview", onTabChange }: SidebarProps) {
  const searchParams = useSearchParams()
  const tab = searchParams?.get("tab") || "overview"

  const navigation = [
    { name: "Overview", icon: BarChart3, id: "overview" },
    { name: "Crypto Markets", icon: TrendingUp, id: "crypto" },
    { name: "Portfolio", icon: Wallet, id: "portfolio" },
    { name: "Volatility", icon: Activity, id: "volatility" },
    { name: "Real-time", icon: Activity, id: "realtime" },
    { name: "Reports", icon: FileText, id: "reports" },
    { name: "Settings", icon: Settings, id: "settings" },
  ]

  return (
    <aside className="hidden lg:flex w-64 bg-sidebar border-r border-sidebar-border flex-col">
      <nav className="flex-1 space-y-1 p-4">
        {navigation.map((item) => {
          const isActive = tab === item.id
          return (
            <button
              key={item.name}
              onClick={() => onTabChange?.(item.id)}
              className={`w-full group flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50"
              }`}
            >
              <item.icon className={`w-5 h-5 transition-transform duration-300 ${isActive ? "scale-110" : ""}`} />
              <span className="text-sm font-medium">{item.name}</span>
            </button>
          )
        })}
      </nav>
    </aside>
  )
}
