"use client"

import { useEffect, useState } from "react"
import { Navbar } from "@/components/navbar"
import { StatsCards } from "@/components/admin/stats-cards"
import { AdminCharts } from "@/components/admin/admin-charts"
import { UsersTable } from "@/components/admin/users-table"
import { LogsTable } from "@/components/admin/logs-table"
import { AdminActions } from "@/components/admin/admin-actions"
import { RoleManagement } from "@/components/admin/role-management"
import { adminService } from "@/lib/services"
import type { AdminStats, UserTableItem, AdminLog } from "@/lib/types"
import { Skeleton } from "@/components/ui/skeleton"
import { toast } from "sonner"

export default function AdminPage() {
  const [stats, setStats] = useState<AdminStats | null>(null)
  const [users, setUsers] = useState<UserTableItem[]>([])
  const [logs, setLogs] = useState<AdminLog[]>([])
  const [loading, setLoading] = useState(true)

  const fetchAdminData = async () => {
    try {
      setLoading(true)

      const [statsData, usersData, logsData] = await Promise.all([
        adminService.getStats(),
        adminService.getUsers(),
        adminService.getLogs(),
      ])

      setStats(statsData)
      setUsers(usersData)
      setLogs(logsData)
    } catch (err) {
      console.error(err)
      toast.error("Failed to load admin dashboard data")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAdminData()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/10">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto space-y-8">

          {/* =====================
              HEADER
          ===================== */}
          <div>
            <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground text-lg">
              Manage users, monitor predictions, and system activity
            </p>
          </div>

          {/* =====================
              STATS
          ===================== */}
          {loading ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="h-32" />
              ))}
            </div>
          ) : (
            stats && <StatsCards stats={stats} />
          )}

          {/* =====================
              CHARTS
          ===================== */}
          {stats && <AdminCharts stats={stats} />}

          {/* =====================
              ACTIONS (existing)
          ===================== */}
          <AdminActions onRefresh={fetchAdminData} />

          {/* =====================
              🔵 ADMIN ROLE MANAGEMENT (NEW FEATURE)
          ===================== */}
          {!loading && (
            <section className="bg-primary/10 rounded-xl p-6">
              <RoleManagement
                users={users.map(u => ({
                  id: u.id,
                  email: u.email,
                  role: u.role,
                }))}
                onSuccess={fetchAdminData}
              />
            </section>
          )}

          {/* =====================
              USERS TABLE (existing)
          ===================== */}
          {loading ? (
            <Skeleton className="h-96" />
          ) : (
            <UsersTable users={users} />
          )}

          {/* =====================
              ADMIN LOGS (existing)
          ===================== */}
          {loading ? (
            <Skeleton className="h-96" />
          ) : (
            <LogsTable logs={logs} />
          )}

        </div>
      </main>
    </div>
  )
}
