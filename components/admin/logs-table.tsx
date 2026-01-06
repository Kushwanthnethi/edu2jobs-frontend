"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { FileText } from "lucide-react"
import type { AdminLog } from "@/lib/types"
import { format } from "date-fns"

interface LogsTableProps {
  logs: AdminLog[]
}

export function LogsTable({ logs }: LogsTableProps) {
  // ✅ SAFE BADGE
  const getActionBadge = (actionType?: string) => {
    if (!actionType) return "outline"
    if (actionType.includes("RETRAIN")) return "default"
    if (actionType.includes("UPLOAD")) return "secondary"
    return "outline"
  }

  // ✅ SAFE DATE FORMATTER (🔥 FIX)
  const formatDate = (value?: string) => {
    if (!value) return "—"

    const date = new Date(value)

    if (isNaN(date.getTime())) {
      return "Invalid date"
    }

    return format(date, "PPpp")
  }

  return (
    <Card className="glass border-chart-3/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="size-5 text-chart-3" />
          Admin Activity Logs
        </CardTitle>
        <CardDescription>
          Recent administrative actions and system events
        </CardDescription>
      </CardHeader>

      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Action</TableHead>
              <TableHead>Admin</TableHead>
              <TableHead>Timestamp</TableHead>
              <TableHead>Details</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {logs.map((log) => (
              <TableRow key={log.id}>
                <TableCell>
                  <Badge variant={getActionBadge(log.actionType)}>
                    {log.actionType}
                  </Badge>
                </TableCell>

                <TableCell className="font-medium">
                  {log.adminName}
                </TableCell>

                <TableCell className="text-muted-foreground">
                  {formatDate(log.createdAt)}
                </TableCell>

                <TableCell className="text-muted-foreground">
                  {log.details}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
