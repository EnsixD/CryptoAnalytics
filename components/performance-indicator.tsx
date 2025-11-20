"use client"

import { useState, useEffect } from "react"
import { Activity } from "lucide-react"

export function PerformanceIndicator() {
  const [fps, setFps] = useState(60)

  useEffect(() => {
    let lastTime = performance.now()
    let frameCount = 0

    const countFrame = () => {
      const currentTime = performance.now()
      frameCount++

      if (currentTime >= lastTime + 1000) {
        setFps(frameCount)
        frameCount = 0
        lastTime = currentTime
      }

      requestAnimationFrame(countFrame)
    }

    const animationId = requestAnimationFrame(countFrame)

    return () => cancelAnimationFrame(animationId)
  }, [])

  const getColor = () => {
    if (fps >= 50) return "text-green-500"
    if (fps >= 30) return "text-yellow-500"
    return "text-red-500"
  }

  return (
    <div className={`flex items-center gap-2 text-xs font-semibold ${getColor()}`}>
      <Activity className="w-3 h-3" />
      {fps} FPS
    </div>
  )
}
