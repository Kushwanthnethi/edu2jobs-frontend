"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts"
import { BarChart3, PieChartIcon, TrendingUp } from "lucide-react"
import type { Prediction } from "@/lib/types"

interface PredictionChartsProps {
  predictions: Prediction[]
}

export function PredictionCharts({ predictions }: PredictionChartsProps) {
  if (!predictions || predictions.length === 0) {
    return null
  }

  // Aggregate role distribution
  const roleDistribution = predictions.reduce(
    (acc, pred) => {
      acc[pred.role] = (acc[pred.role] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  const roleData = Object.entries(roleDistribution).map(([role, count]) => ({
    role,
    count,
  }))

  // Confidence data for bar chart
  const confidenceData = predictions
    .slice(0, 5)
    .map((pred) => ({
      role: pred.role.length > 15 ? pred.role.substring(0, 12) + "..." : pred.role,
      confidence: Math.round(pred.confidence * 100),
    }))
    .sort((a, b) => b.confidence - a.confidence)

  // Trend data for line chart (mock time series)
  const trendData = predictions.slice(0, 6).map((pred, idx) => ({
    time: `T${idx + 1}`,
    confidence: Math.round(pred.confidence * 100),
  }))

  const COLORS = [
    "hsl(var(--chart-1))",
    "hsl(var(--chart-2))",
    "hsl(var(--chart-3))",
    "hsl(var(--chart-4))",
    "hsl(var(--chart-5))",
  ]

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Role Distribution Pie Chart */}
      <Card className="glass border-chart-1/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PieChartIcon className="size-5 text-chart-1" />
            Role Distribution
          </CardTitle>
          <CardDescription>Breakdown of predicted job roles</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              count: {
                label: "Count",
                color: "hsl(var(--chart-1))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={roleData} dataKey="count" nameKey="role" cx="50%" cy="50%" outerRadius={100} label>
                  {roleData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <ChartTooltip content={<ChartTooltipContent />} />
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Confidence Bar Chart */}
      <Card className="glass border-chart-2/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="size-5 text-chart-2" />
            Confidence Scores
          </CardTitle>
          <CardDescription>Top predictions by confidence level</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              confidence: {
                label: "Confidence",
                color: "hsl(var(--chart-2))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={confidenceData} margin={{ top: 20, right: 10, left: 10, bottom: 40 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                <XAxis dataKey="role" angle={-45} textAnchor="end" height={80} />
                <YAxis domain={[0, 100]} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="confidence" fill="hsl(var(--chart-2))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Confidence Trend Line Chart */}
      <Card className="glass border-chart-3/20 lg:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="size-5 text-chart-3" />
            Confidence Trend
          </CardTitle>
          <CardDescription>Prediction confidence over time</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              confidence: {
                label: "Confidence",
                color: "hsl(var(--chart-3))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                <XAxis dataKey="time" />
                <YAxis domain={[0, 100]} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line
                  type="monotone"
                  dataKey="confidence"
                  stroke="hsl(var(--chart-3))"
                  strokeWidth={3}
                  dot={{ fill: "hsl(var(--chart-3))", r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}
