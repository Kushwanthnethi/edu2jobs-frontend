"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RefreshCw, Upload, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { adminService } from "@/lib/services"

interface AdminActionsProps {
  onRefresh: () => void
}

export function AdminActions({ onRefresh }: AdminActionsProps) {
  const [isRetraining, setIsRetraining] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  const handleRetrain = async () => {
    setIsRetraining(true)
    try {
      await adminService.retrainModel()
      toast.success("Model retraining started successfully")
      onRefresh() // 🔥 refresh admin data
    } catch {
      toast.error("Failed to start model retraining")
    } finally {
      setIsRetraining(false)
    }
  }

  const handleUpload = async () => {
    if (!selectedFile) {
      toast.error("Please select a file first")
      return
    }

    setIsUploading(true)
    try {
      await adminService.uploadDataset(selectedFile)
      toast.success("Dataset uploaded successfully")
      setSelectedFile(null)
      onRefresh() // 🔥 refresh admin data
    } catch {
      toast.error("Failed to upload dataset")
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <Card className="glass border-accent/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <RefreshCw className="size-5 text-accent" />
            Model Training
          </CardTitle>
          <CardDescription>Retrain the ML model with latest data</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={handleRetrain} disabled={isRetraining} className="w-full">
            {isRetraining ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                Retraining Model...
              </>
            ) : (
              <>
                <RefreshCw className="mr-2 size-4" />
                Retrain Model
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      <Card className="glass border-chart-4/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="size-5 text-chart-4" />
            Dataset Upload
          </CardTitle>
          <CardDescription>Upload new training dataset (CSV format)</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="dataset">Select Dataset</Label>
            <Input
              id="dataset"
              type="file"
              accept=".csv"
              onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
            />
          </div>
          <Button onClick={handleUpload} disabled={isUploading || !selectedFile} className="w-full">
            {isUploading ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Upload className="mr-2 size-4" />
                Upload Dataset
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
