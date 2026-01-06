"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Clock, CheckCircle } from "lucide-react"
import type { PredictionItem } from "@/lib/types"
import { formatDistanceToNow } from "date-fns"

interface PredictionResultsProps {
  predictions: PredictionItem[]
  timestamp?: string
}

export function PredictionResults({
  predictions,
  timestamp,
}: PredictionResultsProps) {
  if (!predictions || predictions.length === 0) {
    return null
  }

  const sortedPredictions = [...predictions].sort(
    (a, b) => b.confidence - a.confidence
  )

  return (
    <Card className="glass border-accent/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="size-5 text-accent" />
          Career Predictions
        </CardTitle>

        <CardDescription className="flex items-center gap-2">
          {timestamp && (
            <>
              <Clock className="size-3" />
              Generated{" "}
              {formatDistanceToNow(new Date(timestamp), {
                addSuffix: true,
              })}
            </>
          )}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {sortedPredictions.map((prediction, index) => (
          <div
            key={prediction.id}
            className="space-y-3 rounded-lg border p-4 bg-background/60"
          >
            {/* Role + Rank + Confidence */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Badge
                  variant={index === 0 ? "default" : "secondary"}
                >
                  #{index + 1}
                </Badge>
                <span className="font-semibold">
                  {prediction.role}
                </span>
              </div>

              <span className="text-sm font-medium">
                {Math.round(prediction.confidence * 100)}%
              </span>
            </div>

            {/* Progress */}
            <Progress
              value={prediction.confidence * 100}
              className="h-2"
            />

            {/* 🔥 Explanation Section */}
            {prediction.explanation &&
              prediction.explanation.length > 0 && (
                <div className="pt-2">
                  <p className="text-sm font-medium text-muted-foreground mb-1">
                    Why this role?
                  </p>

                  <ul className="space-y-1">
                    {prediction.explanation.map((reason, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <CheckCircle className="size-4 text-green-500 mt-0.5" />
                        <span>{reason}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
