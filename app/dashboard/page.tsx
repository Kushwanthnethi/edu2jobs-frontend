"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { EducationForm } from "@/components/education-form"
import { PredictionResults } from "@/components/prediction-results"
import { RecentPredictionsTable } from "@/components/recent-predictions-table"
import { PredictionCharts } from "@/components/prediction-charts"
import type { PredictionResponse, Prediction } from "@/lib/types"

export default function DashboardPage() {
  const [currentPrediction, setCurrentPrediction] =
    useState<PredictionResponse | null>(null)

  const [allPredictions, setAllPredictions] =
    useState<PredictionResponse[]>([])

  // ✅ STORE DB prediction_history.prediction_id
  const [latestPredictionHistoryId, setLatestPredictionHistoryId] =
    useState<number | null>(null)

  const handlePrediction = (data: PredictionResponse) => {
    setCurrentPrediction(data)
    setAllPredictions((prev) => [data, ...prev])

    // 🔥 VERY IMPORTANT
    setLatestPredictionHistoryId(data.predictionHistoryId)
  }

  const allPredictionsList: Prediction[] =
    allPredictions.flatMap((p) =>
      p.predictions.map((item) => ({
        id: item.id, // UI-only
        role: item.role,
        confidence: item.confidence,
        timestamp: item.timestamp,
        feedbackGiven: false,
      }))
    )

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/10">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto space-y-8">

          <div>
            <h1 className="text-4xl font-bold mb-2">Your Dashboard</h1>
            <p className="text-muted-foreground text-lg">
              Enter your education profile and discover your ideal career path
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <EducationForm onPrediction={handlePrediction} />

            {currentPrediction && (
              <PredictionResults
                predictions={currentPrediction.predictions}
                timestamp={
                  currentPrediction.predictions[0]?.timestamp ?? ""
                }
              />
            )}
          </div>

          {allPredictionsList.length > 0 && (
            <PredictionCharts predictions={allPredictionsList} />
          )}

          {allPredictionsList.length > 0 && (
            <RecentPredictionsTable
              predictions={allPredictionsList}
              predictionHistoryId={latestPredictionHistoryId}
            />
          )}
        </div>
      </main>
    </div>
  )
}
