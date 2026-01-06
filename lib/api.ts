import axios from "axios"
import type {
  AuthResponse,
  LoginRequest,
  PredictionResponse,
  AdminStats,
  UserTableItem,
  AdminLog,
} from "./types"

// =====================
// AXIOS INSTANCE
// =====================
export const api = axios.create({
  baseURL: "http://localhost:8080",
  headers: {
    "Content-Type": "application/json",
  },
})

// =====================
// REQUEST INTERCEPTOR
// =====================
api.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("accessToken")
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
        console.log("🔐 JWT attached:", config.url)
      }
    }
    return config
  },
  (error) => Promise.reject(error)
)

// =====================
// RESPONSE INTERCEPTOR
// =====================
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (
      error.response?.status === 401 &&
      typeof window !== "undefined" &&
      !error.config?.url?.includes("/api/auth/login") &&
      !error.config?.url?.includes("/api/auth/refresh")
    ) {
      localStorage.clear()
      window.location.href = "/auth"
    }
    return Promise.reject(error)
  }
)

// =====================
// API CLIENT
// =====================
export const apiClient = {
  // ================= AUTH =================
  auth: {
    login: (data: LoginRequest) =>
      api.post<AuthResponse>("/api/auth/login", data),

    refreshToken: (refreshToken: string) =>
      api.post<AuthResponse>(
        `/api/auth/refresh?refreshToken=${refreshToken}`
      ),
  },

  // ================= EDUCATION =================
  education: {
    create: (data: {
      degree: string
      specialization: string
      university: string
      cgpa: number
      yearOfCompletion: number
    }) => api.post("/api/education", data),
  },

  // ================= PREDICTION =================
  predictions: {
    create: (data: {
      degree: string
      specialization: string
      cgpa: number
      yearOfCompletion: number
      certifications: string[]
    }) =>
      api.post<PredictionResponse>("/api/predict", data),
  },

  // ================= ADMIN =================
  admin: {
    getStats: () => api.get<AdminStats>("/api/admin/stats"),
    getUsers: () => api.get<UserTableItem[]>("/api/admin/users"),
    getLogs: () => api.get<AdminLog[]>("/api/admin/logs"),
  },
}
