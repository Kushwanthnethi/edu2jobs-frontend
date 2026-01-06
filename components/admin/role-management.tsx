"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { api } from "@/lib/api"
import { toast } from "sonner"
import { useState } from "react"

interface RoleUser {
  id: number
  email: string
  role: string
}

interface RoleManagementProps {
  users: RoleUser[]
  onSuccess: () => void
}

export function RoleManagement({ users, onSuccess }: RoleManagementProps) {
  const [loadingId, setLoadingId] = useState<number | null>(null)

  const updateRole = async (user: RoleUser) => {
    const newRole =
      user.role === "ROLE_ADMIN" ? "ROLE_USER" : "ROLE_ADMIN"

    const action =
      newRole === "ROLE_ADMIN" ? "Promote to Admin" : "Demote to User"

    if (!confirm(`${action} for ${user.email}?`)) return

    try {
      setLoadingId(user.id)

      await api.put(`/api/admin/users/${user.id}/role`, {
        role: newRole,
      })

      toast.success(`${action} successful`)
      onSuccess()
    } catch (err: any) {
      toast.error(
        err.response?.data?.message || "Role update failed"
      )
    } finally {
      setLoadingId(null)
    }
  }

  return (
    <Card className="border-primary/20">
      <CardHeader>
        <CardTitle>Admin Role Management</CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        {users.map((user) => (
          <div
            key={user.id}
            className="flex items-center justify-between border rounded-md p-3"
          >
            <div>
              <p className="font-medium">{user.email}</p>
              <p className="text-sm text-muted-foreground">
                Role: {user.role.replace("ROLE_", "")}
              </p>
            </div>

            <Button
              size="sm"
              variant={
                user.role === "ROLE_ADMIN"
                  ? "destructive"
                  : "default"
              }
              disabled={loadingId === user.id}
              onClick={() => updateRole(user)}
            >
              {user.role === "ROLE_ADMIN"
                ? "Demote"
                : "Make Admin"}
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
