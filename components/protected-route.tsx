"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/store/auth-store"
import { Loader2 } from "lucide-react"

interface ProtectedRouteProps {
  children: React.ReactNode
  requireRole?: "ROLE_USER" | "ROLE_ADMIN"
}

export function ProtectedRoute({ children, requireRole }: ProtectedRouteProps) {
  const router = useRouter()
  const { isAuthenticated, user, hydrated } = useAuthStore()
  const [isChecking, setIsChecking] = useState(true)

  useEffect(() => {
    if (!hydrated) {
      useAuthStore.getState().setHydrated()
      return
    }

    // Not logged in → auth page
    if (!isAuthenticated) {
      router.push("/auth")
      return
    }

    // Role mismatch → redirect
    if (requireRole) {
  const role = user?.role as "ROLE_USER" | "ROLE_ADMIN" | undefined

  if (!role || role !== requireRole) {
    router.push(role === "ROLE_ADMIN" ? "/admin" : "/dashboard")
    return
  }
}


    setIsChecking(false)
  }, [isAuthenticated, user, requireRole, router, hydrated])

  if (isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="size-12 animate-spin" />
      </div>
    )
  }

  return <>{children}</>
}
