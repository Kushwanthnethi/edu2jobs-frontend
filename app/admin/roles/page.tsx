"use client"

import { useEffect, useState } from "react"
import { api } from "@/lib/api"
import { toast } from "react-hot-toast"

type Role = "ROLE_ADMIN" | "ROLE_USER"

interface AdminUser {
  userId: number
  name: string
  email: string
  role: Role
}

export default function AdminRolesPage() {
  const [users, setUsers] = useState<AdminUser[]>([])
  const [loading, setLoading] = useState(false)
  const [currentUserId, setCurrentUserId] = useState<number | null>(null)

  // ✅ reuse existing admin users API
  const loadUsers = async () => {
    const res = await api.get("/api/admin/users")
    setUsers(res.data)
  }

  // ✅ reuse existing auth context (no new auth logic)
  const loadMe = async () => {
    const res = await api.get("/api/auth/me")
    setCurrentUserId(res.data.userId)
  }

  useEffect(() => {
    loadUsers()
    loadMe()
  }, [])

  const changeRole = async (user: AdminUser) => {
    const nextRole: Role =
      user.role === "ROLE_ADMIN" ? "ROLE_USER" : "ROLE_ADMIN"

    if (!confirm(`Are you sure you want to set role to ${nextRole}?`)) return

    try {
      setLoading(true)

      await api.put(`/api/admin/users/${user.userId}/role`, {
        role: nextRole,
      })

      toast.success("Role updated successfully")
      await loadUsers()
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Role update failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Role Management</h1>

      <div className="rounded-lg border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Current Role</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => {
              const isSelf = u.userId === currentUserId

              return (
                <tr key={u.userId} className="border-t">
                  <td className="p-3">{u.name}</td>
                  <td className="p-3">{u.email}</td>
                  <td className="p-3 font-medium">{u.role}</td>
                  <td className="p-3">
                    <button
                      disabled={isSelf || loading}
                      onClick={() => changeRole(u)}
                      className={`px-3 py-1 rounded text-white ${
                        isSelf
                          ? "bg-gray-400 cursor-not-allowed"
                          : u.role === "ROLE_ADMIN"
                          ? "bg-red-600 hover:bg-red-700"
                          : "bg-green-600 hover:bg-green-700"
                      }`}
                    >
                      {u.role === "ROLE_ADMIN" ? "Demote" : "Promote"}
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
