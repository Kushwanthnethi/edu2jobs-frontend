"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { Loader2, Sparkles, Plus } from "lucide-react"
import { toast } from "sonner"

import { predictionService, educationService} from "@/lib/services"
import type { PredictionResponse } from "@/lib/types"

/* ======================================================
   CONSTANTS
====================================================== */

const DEGREE_OPTIONS = [
  "B.Tech",
  "B.E",
  "B.Sc",
  "B.Com",
  "BBA",
  "MBA",
  "MCA",
  "M.Tech",
]

const SPECIALIZATION_OPTIONS = [
  "Computer Science",
  "Information Technology",
  "Data Science",
  "Artificial Intelligence",
  "Business Analytics",
  "Finance",
]

const SKILL_OPTIONS = [
  "Python",
  "Java",
  "Data Structures",
  "Algorithms",
  "Machine Learning",
  "Statistics",
  "Pandas",
  "NumPy",
  "SQL",
  "Power BI",
  "Excel",
  "Git",
  "OOP",
  "Visualization",
]

/* ======================================================
   SCHEMA
====================================================== */

const educationSchema = z.object({
  degree: z.string().min(1),
  specialization: z.string().min(1),
  cgpa: z.number().min(0).max(10),
  yearOfCompletion: z.number().min(1950).max(2035),
  skills: z.array(z.string()).min(1),
  certifications: z.array(z.string()).optional(),
})

type EducationFormData = z.infer<typeof educationSchema>

interface EducationFormProps {
  onPrediction: (data: PredictionResponse) => void
}

/* ======================================================
   COMPONENT
====================================================== */

export function EducationForm({ onPrediction }: EducationFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [certInput, setCertInput] = useState("")

  const {
    handleSubmit,
    setValue,
    watch,
    register,
  } = useForm<EducationFormData>({
    resolver: zodResolver(educationSchema),
    defaultValues: {
      skills: [],
      certifications: [],
    },
  })

  const skills = watch("skills") || []
  const certifications = watch("certifications") || []

  /* ======================
     HELPERS
  ====================== */

  const addSkill = (skill: string) => {
    if (!skills.includes(skill)) {
      setValue("skills", [...skills, skill])
    }
  }

  const removeSkill = (skill: string) => {
    setValue(
      "skills",
      skills.filter((s) => s !== skill)
    )
  }

  const addCertification = () => {
    if (certInput.trim()) {
      setValue("certifications", [...certifications, certInput.trim()])
      setCertInput("")
    }
  }

  /* ======================
     SUBMIT (🔥 FIXED)
  ====================== */

  const onSubmit = async (data: EducationFormData) => {
    setIsLoading(true)

    try {
      console.log("📘 Saving education")

      // 1️⃣ SAVE EDUCATION
      await educationService.createEducation({
        degree: data.degree,
        specialization: data.specialization,
        university: "SELF", // required by DB
        cgpa: data.cgpa,
        yearOfCompletion: data.yearOfCompletion,
      })

      console.log("✅ Education saved")

      // 2️⃣ PREDICT
      const response = await predictionService.createPrediction({
        degree: data.degree,
        specialization: data.specialization,
        cgpa: data.cgpa,
        yearOfCompletion: data.yearOfCompletion,
        certifications: [
          ...(data.certifications ?? []),
          ...data.skills.map((s) => `SKILL_${s}`),
        ],
      })

      onPrediction(response)
      toast.success("Career prediction generated")

    } catch (err) {
      console.error(err)
      toast.error("Something went wrong")
    } finally {
      setIsLoading(false)
    }
  }

  /* ======================================================
     UI
  ====================================================== */

  return (
    <Card className="glass border-primary/20 max-w-xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="size-5 text-primary" />
          Education Profile
        </CardTitle>
        <CardDescription>
          Dataset-aligned inputs for accurate predictions
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          {/* Degree */}
          <div>
            <Label>Degree</Label>
            <Select onValueChange={(v) => setValue("degree", v)}>
              <SelectTrigger>
                <SelectValue placeholder="Select degree" />
              </SelectTrigger>
              <SelectContent>
                {DEGREE_OPTIONS.map((d) => (
                  <SelectItem key={d} value={d}>{d}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Specialization */}
          <div>
            <Label>Specialization</Label>
            <Select onValueChange={(v) => setValue("specialization", v)}>
              <SelectTrigger>
                <SelectValue placeholder="Select specialization" />
              </SelectTrigger>
              <SelectContent>
                {SPECIALIZATION_OPTIONS.map((s) => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* CGPA */}
          <div>
            <Label>CGPA</Label>
            <Input type="number" step="0.01" {...register("cgpa", { valueAsNumber: true })} />
          </div>

          {/* Year */}
          <div>
            <Label>Year of Completion</Label>
            <Input type="number" {...register("yearOfCompletion", { valueAsNumber: true })} />
          </div>

          {/* Skills */}
          <div>
            <Label>Skills</Label>
            <div className="flex flex-wrap gap-2 mt-2">
              {SKILL_OPTIONS.map((skill) => (
                <Button
                  key={skill}
                  type="button"
                  size="sm"
                  variant={skills.includes(skill) ? "default" : "outline"}
                  onClick={() =>
                    skills.includes(skill)
                      ? removeSkill(skill)
                      : addSkill(skill)
                  }
                >
                  {skill}
                </Button>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <Label>Certifications</Label>
            <div className="flex gap-2">
              <Input
                value={certInput}
                onChange={(e) => setCertInput(e.target.value)}
              />
              <Button type="button" size="icon" onClick={addCertification}>
                <Plus className="size-4" />
              </Button>
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                Saving & Predicting...
              </>
            ) : (
              "Get Career Recommendations"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
