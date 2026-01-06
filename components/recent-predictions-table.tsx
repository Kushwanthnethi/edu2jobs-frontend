"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { History } from "lucide-react"
import type { Prediction } from "@/lib/types"
import { format } from "date-fns"
import { PredictionFeedbackModal } from "./prediction-feedback-modal"

interface RecentPredictionsTableProps {
  predictions: Prediction[]
  predictionHistoryId: number | null
}

export function RecentPredictionsTable({
  predictions,
  predictionHistoryId,
}: RecentPredictionsTableProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)

  const [openFeedback, setOpenFeedback] =
    useState<number | null>(null)

  const [hasShownFeedback, setHasShownFeedback] =
    useState(false)

  // 👀 Detect when user reaches Recent Predictions
  useEffect(() => {
    if (!containerRef.current || hasShownFeedback || !predictionHistoryId)
      return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOpenFeedback(predictionHistoryId)
          setHasShownFeedback(true)
        }
      },
      { threshold: 0.6 }
    )

    observer.observe(containerRef.current)

    return () => observer.disconnect()
  }, [predictionHistoryId, hasShownFeedback])

  if (!predictions.length) return null

  const getConfidenceBadge = (confidence: number) => {
    if (confidence >= 0.9) return "default"
    if (confidence >= 0.75) return "secondary"
    return "outline"
  }

  return (
    <>
      <div ref={containerRef}>
        <Card className="glass border-chart-3/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <History className="size-5 text-chart-3" />
              Recent Predictions
            </CardTitle>
            <CardDescription>
              Your latest career recommendations
            </CardDescription>
          </CardHeader>

          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Role</TableHead>
                  <TableHead>Confidence</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {predictions.slice(0, 5).map((prediction) => (
                  <TableRow key={prediction.id}>
                    <TableCell className="font-medium">
                      {prediction.role}
                    </TableCell>

                    <TableCell>
                      <Badge variant={getConfidenceBadge(prediction.confidence)}>
                        {Math.round(prediction.confidence * 100)}%
                      </Badge>
                    </TableCell>

                    <TableCell className="text-muted-foreground">
                      {format(
                        new Date(prediction.timestamp),
                        "MMM dd, yyyy"
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* 🔥 Feedback opens ONLY after reaching Recent Predictions */}
      {openFeedback && (
        <PredictionFeedbackModal
          predictionId={openFeedback}
          onClose={() => setOpenFeedback(null)}
        />
      )}
    </>
  )
}
