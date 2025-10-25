"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Pencil, Trash2 } from "lucide-react"

// Mock users data
const MOCK_USERS = [
  {
    id: "1",
    name: "Muscab Musa",
    email: "muscabmusa@gmail.com",
    role: "admin",
    enrolledCourses: 0,
    joinedAt: "2024-01-01",
  },
  {
    id: "2",
    name: "John Instructor",
    email: "instructor@learnhub.com",
    role: "instructor",
    enrolledCourses: 0,
    joinedAt: "2024-01-15",
  },
  {
    id: "3",
    name: "Jane Student",
    email: "student@learnhub.com",
    role: "student",
    enrolledCourses: 2,
    joinedAt: "2024-02-01",
  },
]

export function AdminUsers() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>All Users</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {MOCK_USERS.map((user) => {
              const initials = user.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()

              return (
                <div key={user.id} className="flex items-center justify-between p-4 rounded-lg border">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className="bg-primary text-primary-foreground">{initials}</AvatarFallback>
                    </Avatar>

                    <div>
                      <p className="font-semibold">{user.name}</p>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge
                          variant={
                            user.role === "admin" ? "default" : user.role === "instructor" ? "secondary" : "outline"
                          }
                          className="capitalize"
                        >
                          {user.role}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{user.enrolledCourses} courses</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Select defaultValue={user.role}>
                      <SelectTrigger className="w-[140px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="student">Student</SelectItem>
                        <SelectItem value="instructor">Instructor</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button size="sm" variant="outline">
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
