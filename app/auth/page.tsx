"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { toast } from "sonner"
import { GoogleLogin } from "@react-oauth/google"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Brain } from "lucide-react"

import { useAuthStore } from "@/store/auth-store"
import { authService } from "@/lib/services"

/* =====================
   TOKEN VALIDATION
===================== */

function hasValidToken(): boolean {
  if (typeof window === "undefined") return false

  const token = localStorage.getItem("accessToken")
  if (!token) return false

  try {
    const payload = JSON.parse(atob(token.split(".")[1]))
    const now = Math.floor(Date.now() / 1000)

    if (payload.exp < now) {
      localStorage.clear()
      return false
    }

    return true
  } catch {
    localStorage.clear()
    return false
  }
}

/* =====================
   VALIDATION SCHEMAS
===================== */

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
})

const signupSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Password must be at least 6 characters"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  })

type LoginFormData = z.infer<typeof loginSchema>
type SignupFormData = z.infer<typeof signupSchema>

/* =====================
   COMPONENT
===================== */

export default function AuthPage() {
  const router = useRouter()
  const { login } = useAuthStore()

  const [isLoading, setIsLoading] = useState(false)
  const [mode, setMode] = useState<"login" | "signup">("login")

  /* =====================
     SAFE AUTO REDIRECT
  ===================== */

  useEffect(() => {
    if (hasValidToken()) {
      router.replace("/dashboard")
    }
  }, [router])

  /* =====================
     FORMS
  ===================== */

  const {
    register: registerLogin,
    handleSubmit: handleLoginSubmit,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  const {
    register: registerSignup,
    handleSubmit: handleSignupSubmit,
    reset: resetSignup,
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  })

  /* =====================
     EMAIL LOGIN
  ===================== */

  const onLogin = async (data: LoginFormData) => {
    setIsLoading(true)
    try {
      const response = await authService.login(data)

      login(
        { id: response.userId, role: response.role },
        response.accessToken,
        response.refreshToken
      )

      toast.success("Login successful!")
      router.push("/dashboard")
    } catch {
      toast.error("Login failed. Please check your credentials.")
    } finally {
      setIsLoading(false)
    }
  }

  /* =====================
     EMAIL SIGNUP
  ===================== */

  const onSignup = async (data: SignupFormData) => {
    setIsLoading(true)
    try {
      const response = await authService.signup({
        name: data.name,
        email: data.email,
        password: data.password,
      })

      login(
        { id: response.userId, role: response.role },
        response.accessToken,
        response.refreshToken
      )

      toast.success("Account created successfully!")
      router.push("/dashboard")
    } catch {
      toast.error("Signup failed. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  /* =====================
     GOOGLE LOGIN
  ===================== */

  const onGoogleLoginSuccess = async (credentialResponse: any) => {
    try {
      if (!credentialResponse.credential) {
        throw new Error("Missing Google credential")
      }

      const response = await authService.googleAuth(
        credentialResponse.credential
      )

      login(
        { id: response.userId, role: response.role },
        response.accessToken,
        response.refreshToken
      )

      toast.success("Logged in with Google")
      router.push("/dashboard")
    } catch (err) {
      console.error(err)
      toast.error("Google login failed")
    }
  }

  const toggleMode = () => {
    setMode((prev) => (prev === "login" ? "signup" : "login"))
    resetSignup()
  }

  /* =====================
     UI
  ===================== */

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/10 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Link href="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="size-10 rounded-lg bg-primary flex items-center justify-center">
            <Brain className="size-6 text-primary-foreground" />
          </div>
          <span className="text-2xl font-bold">Edu2Jobs</span>
        </Link>

        <Card className="glass border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl font-bold">
              {mode === "login" ? "Welcome back" : "Create an account"}
            </CardTitle>
            <CardDescription>
              {mode === "login"
                ? "Sign in to your account to continue"
                : "Sign up to get started with Edu2Jobs"}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            {/* Google Login */}
            <div className="flex justify-center">
              <GoogleLogin
                onSuccess={onGoogleLoginSuccess}
                onError={() => toast.error("Google login failed")}
              />
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <Separator />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">
                  Or continue with email
                </span>
              </div>
            </div>

            {mode === "login" ? (
              <form onSubmit={handleLoginSubmit(onLogin)} className="space-y-4">
                <Input placeholder="Email" {...registerLogin("email")} />
                <Input
                  type="password"
                  placeholder="Password"
                  {...registerLogin("password")}
                />
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? "Signing in..." : "Sign in"}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleSignupSubmit(onSignup)} className="space-y-4">
                <Input placeholder="Full name" {...registerSignup("name")} />
                <Input placeholder="Email" {...registerSignup("email")} />
                <Input
                  type="password"
                  placeholder="Password"
                  {...registerSignup("password")}
                />
                <Input
                  type="password"
                  placeholder="Confirm password"
                  {...registerSignup("confirmPassword")}
                />
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? "Creating account..." : "Create account"}
                </Button>
              </form>
            )}

            <div className="text-center text-sm">
              <button
                type="button"
                onClick={toggleMode}
                className="text-primary hover:underline"
                disabled={isLoading}
              >
                {mode === "login"
                  ? "Don't have an account? Sign up"
                  : "Already have an account? Sign in"}
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
