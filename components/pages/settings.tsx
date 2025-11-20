"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bell, Database, Palette } from "lucide-react"
import { useState } from "react"

export function SettingsPage() {
  const [notifications, setNotifications] = useState(true)
  const [dataRetention, setDataRetention] = useState("30")
  const [refreshRate, setRefreshRate] = useState("2")

  return (
    <div className="p-6 lg:p-8 max-w-4xl">
      <div className="mb-8 animate-slide-down">
        <h2 className="text-2xl font-bold text-foreground">Settings & Configuration</h2>
        <p className="text-muted-foreground mt-1">Manage your dashboard preferences</p>
      </div>

      {/* Notification Settings */}
      <Card className="bg-card border-border mb-6 animate-slide-up">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Notifications
          </CardTitle>
          <CardDescription>Control how you receive alerts and updates</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg border border-border/50">
            <div>
              <p className="font-medium text-foreground">Real-time Alerts</p>
              <p className="text-sm text-muted-foreground">Get notified about critical events</p>
            </div>
            <button
              onClick={() => setNotifications(!notifications)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                notifications ? "bg-primary" : "bg-secondary"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-background transition-transform ${
                  notifications ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg border border-border/50">
            <div>
              <p className="font-medium text-foreground">Email Notifications</p>
              <p className="text-sm text-muted-foreground">Send email summaries daily</p>
            </div>
            <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary">
              <span className="inline-block h-4 w-4 transform rounded-full bg-background translate-x-6 transition-transform" />
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Display & Analytics */}
      <Card className="bg-card border-border mb-6 animate-slide-up" style={{ animationDelay: "100ms" }}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="w-5 h-5" />
            Display & Analytics
          </CardTitle>
          <CardDescription>Customize your dashboard display settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground">Data Refresh Rate</label>
            <select
              value={refreshRate}
              onChange={(e) => setRefreshRate(e.target.value)}
              className="w-full mt-2 px-3 py-2 bg-secondary/50 border border-border rounded-lg text-foreground transition-all hover:border-border/80 focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="1">1 second (Real-time)</option>
              <option value="2">2 seconds (Recommended)</option>
              <option value="5">5 seconds (Smooth)</option>
              <option value="10">10 seconds (Standard)</option>
            </select>
          </div>

          <div className="p-3 bg-secondary/30 rounded-lg border border-border/50 text-sm text-muted-foreground">
            Current refresh rate: <span className="text-foreground font-medium">{refreshRate}s</span>
          </div>
        </CardContent>
      </Card>

      {/* Data Management */}
      <Card className="bg-card border-border animate-slide-up" style={{ animationDelay: "200ms" }}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="w-5 h-5" />
            Data Management
          </CardTitle>
          <CardDescription>Control how your analytics data is retained</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground">Data Retention Period</label>
            <select
              value={dataRetention}
              onChange={(e) => setDataRetention(e.target.value)}
              className="w-full mt-2 px-3 py-2 bg-secondary/50 border border-border rounded-lg text-foreground transition-all hover:border-border/80 focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="7">7 days</option>
              <option value="30">30 days</option>
              <option value="90">90 days</option>
              <option value="365">1 year</option>
            </select>
          </div>

          <Button variant="destructive" className="w-full">
            Clear Analytics Data
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
