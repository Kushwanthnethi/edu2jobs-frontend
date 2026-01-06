"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Star } from "lucide-react"
import { predictionFeedbackService } from "@/lib/services"

interface PredictionFeedbackModalProps {
  predictionId: number // 🔑 DB prediction_history_id as string
  onClose: () => void
}

export function PredictionFeedbackModal({
  predictionId,
  onClose,
}: PredictionFeedbackModalProps) {
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState("")
  const [loading, setLoading] = useState(false)

  const submitFeedback = async () => {
    try {
      setLoading(true)

      await predictionFeedbackService.submitFeedback({
        predictionId,// ✅ CORRECT
        rating,
        relevant: rating >= 3,
        comment,
      })

      onClose()
    } catch (error) {
      console.error("Failed to submit feedback", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Feedback on Prediction</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`cursor-pointer ${
                  star <= rating
                    ? "text-yellow-500 fill-yellow-500"
                    : "text-muted-foreground"
                }`}
                onClick={() => setRating(star)}
              />
            ))}
          </div>

          <Textarea
            placeholder="Optional comments"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={onClose}>
              Skip
            </Button>
            <Button
              onClick={submitFeedback}
              disabled={rating === 0 || loading}
            >
              {loading ? "Submitting..." : "Submit"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
