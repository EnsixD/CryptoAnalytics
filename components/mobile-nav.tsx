"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { BarChart3, Activity, TrendingUp, FileText, Settings } from "lucide-react"

interface MobileNavProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

export function MobileNav({ activeTab, onTabChange }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false)

  const navigation = [
    { name: "Overview", icon: BarChart3, id: "overview" },
    { name: "Crypto", icon: TrendingUp, id: "crypto" },
    { name: "Real-time", icon: Activity, id: "realtime" },
    { name: "Reports", icon: FileText, id: "reports" },
    { name: "Settings", icon: Settings, id: "settings" },
  ]

  return (
    <div className="lg:hidden sticky top-16 z-40 bg-background border-b border-border">
      <div className="px-4 py-2 flex items-center justify-between">
        <span className="text-sm font-semibold text-foreground">Menu</span>
        <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)} className="h-8 w-8">
          {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </Button>
      </div>

      {isOpen && (
        <nav className="grid grid-cols-5 gap-1 p-2 bg-card/50 backdrop-blur-sm border-t border-border animate-slide-down">
          {navigation.map((item) => {
            const isActive = activeTab === item.id
            return (
              <button
                key={item.id}
                onClick={() => {
                  onTabChange(item.id)
                  setIsOpen(false)
                }}
                className={`flex flex-col items-center gap-1 py-3 px-2 rounded-lg transition-all duration-200 ${
                  isActive ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-xs font-medium">{item.name.split(" ")[0]}</span>
              </button>
            )
          })}
        </nav>
      )}
    </div>
  )
}
