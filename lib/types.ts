// =====================
// AUTH TYPES
// =====================

// ✅ MUST match backend JWT + DB
export type Role = "ROLE_USER" | "ROLE_ADMIN"

export interface AuthResponse {
  userId: number
  accessToken: string
  refreshToken: string
  role: Role
}

export interface LoginRequest {
  email: string
  password: string
}

export interface GoogleAuthRequest {
  token: string
}

// =====================
// EDUCATION TYPES
// =====================

export interface EducationData {
  degree: string
  specialization: string
  university: string
  cgpa: number
  yearOfCompletion: number
  certifications: string[]
}

// =====================
// PREDICTION TYPES
// =====================

export interface PredictionItem {
  id: string
  role: string
  confidence: number
  explanation: string[]
  timestamp: string
  userId?: string
}

export interface PredictionResponse {
  predictions: PredictionItem[]
}

// =====================
// ADMIN TYPES
// =====================

export interface AdminStats {
  totalUsers: number
  totalPredictions: number
  activeUsers: number
  avgConfidence: number
}

export interface UserTableItem {
  id: number
  name: string
  email: string
  role: Role
  predictions: number
  lastActive: string | null
}

export interface AdminLog {
  id: number
  adminName: string
  actionType: string
  details: string
  createdAt: string
}

export interface Prediction {
  id: string
  role: string
  confidence: number
  timestamp: string

  // 🔥 NEW
  feedbackGiven?: boolean
}

export interface PredictionResponse {
  predictionHistoryId: number // ✅ DB ID
  predictions: PredictionItem[]
}
