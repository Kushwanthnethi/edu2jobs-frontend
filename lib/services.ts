import type {
  LoginRequest,
  AuthResponse,
  AdminStats,
  UserTableItem,
  AdminLog,
  PredictionResponse,
} from "@/lib/types"
import { api } from "@/lib/api"

// =====================
// AUTH SERVICE
// =====================

interface SignupRequest {
  name: string
  email: string
  password: string
}

export const authService = {
  async login(data: LoginRequest): Promise<AuthResponse> {
    const res = await api.post<AuthResponse>("/api/auth/login", data)
    return res.data
  },

  async signup(data: SignupRequest): Promise<AuthResponse> {
    const res = await api.post<AuthResponse>("/api/auth/signup", data)
    return res.data
  },

  async googleAuth(idToken: string): Promise<AuthResponse> {
    const res = await api.post<AuthResponse>("/api/auth/google", {
      idToken, // MUST MATCH BACKEND DTO
    })
    return res.data
  },


  async logout(): Promise<void> {
    await api.post("/api/auth/logout")
    localStorage.clear()
  },
}

// =====================
// EDUCATION SERVICE
// =====================

export interface EducationCreateRequest {
  degree: string
  specialization: string
  university: string
  cgpa: number
  yearOfCompletion: number
}

export const educationService = {
  async createEducation(data: EducationCreateRequest): Promise<void> {
    await api.post("/api/education", data)
  },

  async getMyEducations() {
    const res = await api.get("/api/education")
    return res.data
  },

  async deleteEducation(id: number): Promise<void> {
    await api.delete(`/api/education/${id}`)
  },
}

// =====================
// ADMIN SERVICE
// =====================

export const adminService = {
  async getStats(): Promise<AdminStats> {
    const res = await api.get<AdminStats>("/api/admin/stats")
    return res.data
  },

  async getUsers(): Promise<UserTableItem[]> {
    const res = await api.get<UserTableItem[]>("/api/admin/users")
    return res.data
  },

  async getLogs(): Promise<AdminLog[]> {
    const res = await api.get<AdminLog[]>("/api/admin/logs")
    return res.data
  },

  async retrainModel(): Promise<void> {
    await api.post("/api/admin/retrain")
  },

  async uploadDataset(file: File): Promise<void> {
    const formData = new FormData()
    formData.append("file", file)

    await api.post("/api/admin/upload-dataset", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    })
  },
}

// =====================
// PREDICTION SERVICE (✅ FIXED)
// =====================

// 🔥 matches EducationFormDto in backend
export interface PredictionCreateRequest {
  degree: string
  specialization: string
  cgpa: number
  yearOfCompletion: number
  certifications: string[]
}

export const predictionService = {
  async createPrediction(
    data: PredictionCreateRequest
  ): Promise<PredictionResponse> {
    const res = await api.post<PredictionResponse>(
      "/api/predict",
      data
    )
    return res.data
  },
  
}

// =====================
// PREDICTION FEEDBACK SERVICE
// =====================

export interface PredictionFeedbackRequest {
  predictionId: number
  rating: number // 1–5
  relevant: boolean
  comment?: string
}

export const predictionFeedbackService = {
  async submitFeedback(data: PredictionFeedbackRequest): Promise<void> {
    await api.post("/api/predictions/feedback", data)
  },
}

