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
import { Users } from "lucide-react"
import type { UserTableItem } from "@/lib/types"
import { formatDistanceToNow } from "date-fns"

interface UsersTableProps {
  users: UserTableItem[]
}

export function UsersTable({ users }: UsersTableProps) {
  const getRoleBadge = (role: string) =>
    role === "ROLE_ADMIN" ? "default" : "secondary"

  const normalizeRole = (role: string) => role.replace("ROLE_", "")

  return (
    <Card className="glass border-chart-2/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="size-5 text-chart-2" />
          Users
        </CardTitle>
        <CardDescription>
          View registered users on the platform
        </CardDescription>
      </CardHeader>

      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Predictions</TableHead>
              <TableHead>Last Active</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell className="font-medium">
                  {user.name}
                </TableCell>

                <TableCell className="text-muted-foreground">
                  {user.email}
                </TableCell>

                <TableCell>
                  <Badge variant={getRoleBadge(user.role)}>
                    {normalizeRole(user.role)}
                  </Badge>
                </TableCell>

                <TableCell>{user.predictions}</TableCell>

                <TableCell className="text-muted-foreground">
                  {user.lastActive
                    ? formatDistanceToNow(
                        new Date(user.lastActive),
                        { addSuffix: true }
                      )
                    : "Never"}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
