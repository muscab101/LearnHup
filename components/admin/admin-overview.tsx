"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MOCK_COURSES, MOCK_ENROLLMENTS } from "@/lib/mock-data"
import { Users, BookOpen, DollarSign, TrendingUp } from "lucide-react"

export function AdminOverview() {
  const totalCourses = MOCK_COURSES.length
  const totalEnrollments = MOCK_ENROLLMENTS.length
  const totalRevenue = MOCK_ENROLLMENTS.reduce((acc, enrollment) => {
    const course = MOCK_COURSES.find((c) => c.id === enrollment.courseId)
    return acc + (course?.price || 0)
  }, 0)
  const totalStudents = new Set(MOCK_ENROLLMENTS.map((e) => e.userId)).size

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Revenue</p>
                <p className="text-3xl font-bold">${totalRevenue.toFixed(2)}</p>
              </div>
              <DollarSign className="h-10 w-10 text-primary opacity-20" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Students</p>
                <p className="text-3xl font-bold">{totalStudents}</p>
              </div>
              <Users className="h-10 w-10 text-primary opacity-20" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Courses</p>
                <p className="text-3xl font-bold">{totalCourses}</p>
              </div>
              <BookOpen className="h-10 w-10 text-primary opacity-20" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Enrollments</p>
                <p className="text-3xl font-bold">{totalEnrollments}</p>
              </div>
              <TrendingUp className="h-10 w-10 text-primary opacity-20" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Courses */}
      <Card>
        <CardHeader>
          <CardTitle>Top Performing Courses</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {MOCK_COURSES.sort((a, b) => b.studentsEnrolled - a.studentsEnrolled)
              .slice(0, 5)
              .map((course) => (
                <div key={course.id} className="flex items-center justify-between p-4 rounded-lg border">
                  <div>
                    <p className="font-semibold">{course.title}</p>
                    <p className="text-sm text-muted-foreground">{course.instructor}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{course.studentsEnrolled.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">students</p>
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Enrollments */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Enrollments</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {MOCK_ENROLLMENTS.sort((a, b) => b.enrolledAt.getTime() - a.enrolledAt.getTime())
              .slice(0, 5)
              .map((enrollment) => {
                const course = MOCK_COURSES.find((c) => c.id === enrollment.courseId)
                return (
                  <div key={enrollment.id} className="flex items-center justify-between p-4 rounded-lg border">
                    <div>
                      <p className="font-semibold">{course?.title}</p>
                      <p className="text-sm text-muted-foreground">User ID: {enrollment.userId}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">{enrollment.enrolledAt.toLocaleDateString()}</p>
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
