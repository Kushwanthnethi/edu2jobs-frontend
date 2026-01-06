"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/store/auth-store"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export function Navbar() {
  const router = useRouter()
  const { user, logout } = useAuthStore()

  // ✅ SAFE ROLE NORMALIZATION
  const role =
    user && user.role === "ROLE_ADMIN"
      ? "Admin"
      : "User"

  // ✅ SAFE INITIALS
  const getInitials = (label: string) =>
    label
      .split(" ")
      .map((w) => w[0])
      .join("")
      .toUpperCase()

  const handleLogout = () => {
    logout()
    router.push("/auth")
  }

  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b bg-background">
      {/* LEFT */}
      <Link href="/" className="text-xl font-bold">
        Edu2Jobs
      </Link>

      {/* RIGHT */}
      <div className="flex items-center gap-4">
        <span className="text-sm text-muted-foreground">
          {role}
        </span>

        <Avatar>
          <AvatarFallback>
            {getInitials(role)}
          </AvatarFallback>
        </Avatar>

        <Button
          variant="outline"
          size="sm"
          onClick={handleLogout}
        >
          Logout
        </Button>
      </div>
    </nav>
  )
}
