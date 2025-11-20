"use client"

import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import { NotificationCenter } from "@/components/notification-center"

export function Header() {
  const [isDark, setIsDark] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const html = document.documentElement
    setIsDark(html.classList.contains("dark"))
  }, [])

  const toggleTheme = () => {
    const html = document.documentElement
    const newIsDark = !isDark
    setIsDark(newIsDark)

    if (newIsDark) {
      html.classList.add("dark")
      localStorage.setItem("theme-preference", "dark")
    } else {
      html.classList.remove("dark")
      localStorage.setItem("theme-preference", "light")
    }
  }

  if (!mounted) return null

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border animate-slide-down">
      <div className="px-4 md:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center animate-pulse-glow">
            <span className="text-primary-foreground font-bold text-sm">AD</span>
          </div>
          <h1 className="text-lg md:text-xl font-bold text-foreground">Analytics</h1>
        </div>

        <div className="flex items-center gap-2">
          <NotificationCenter />
          <Button
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            className="rounded-lg bg-transparent transition-transform duration-300 hover:scale-110"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </Button>
        </div>
      </div>
    </header>
  )
}
