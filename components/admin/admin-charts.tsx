"use client"

import type { AdminStats } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, TrendingUp } from "lucide-react"

interface AdminChartsProps {
  stats: AdminStats | null
}

export function AdminCharts({ stats }: AdminChartsProps) {
  if (!stats) return null

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {/* Total Predictions */}
      <Card className="glass border-chart-1/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="size-5 text-chart-1" />
            Prediction Volume
          </CardTitle>
          <CardDescription>Total predictions made</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-4xl font-bold">{stats.totalPredictions}</p>
          <p className="text-muted-foreground mt-1">Across all users</p>
        </CardContent>
      </Card>

      {/* Active Users */}
      <Card className="glass border-chart-2/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="size-5 text-chart-2" />
            Active Users
          </CardTitle>
          <CardDescription>Users active in last 7 days</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-4xl font-bold">{stats.activeUsers}</p>
          <p className="text-muted-foreground mt-1">Recent engagement</p>
        </CardContent>
      </Card>
    </div>
  )
}
