"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MOCK_COURSES, MOCK_ENROLLMENTS } from "@/lib/mock-data"
import { BookOpen, Clock, Award, TrendingUp } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function DashboardPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  const userEnrollments = MOCK_ENROLLMENTS.filter((e) => e.userId === user.id)
  const enrolledCourses = userEnrollments
    .map((enrollment) => {
      const course = MOCK_COURSES.find((c) => c.id === enrollment.courseId)
      return { ...enrollment, course }
    })
    .filter((e) => e.course)

  const totalCourses = enrolledCourses.length
  const completedCourses = enrolledCourses.filter((e) => e.progress === 100).length
  const totalHours = enrolledCourses.reduce((acc, e) => {
    const hours = Number.parseInt(e.course!.duration)
    return acc + (isNaN(hours) ? 0 : hours)
  }, 0)
  const avgProgress =
    totalCourses > 0 ? Math.round(enrolledCourses.reduce((acc, e) => acc + e.progress, 0) / totalCourses) : 0

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Welcome back, {user.name}!</h1>
            <p className="text-muted-foreground">Continue your learning journey</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Enrolled Courses</p>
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
                    <p className="text-sm text-muted-foreground mb-1">Completed</p>
                    <p className="text-3xl font-bold">{completedCourses}</p>
                  </div>
                  <Award className="h-10 w-10 text-primary opacity-20" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Learning Hours</p>
                    <p className="text-3xl font-bold">{totalHours}</p>
                  </div>
                  <Clock className="h-10 w-10 text-primary opacity-20" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Avg Progress</p>
                    <p className="text-3xl font-bold">{avgProgress}%</p>
                  </div>
                  <TrendingUp className="h-10 w-10 text-primary opacity-20" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Enrolled Courses */}
          <Card>
            <CardHeader>
              <CardTitle>My Courses</CardTitle>
            </CardHeader>
            <CardContent>
              {enrolledCourses.length === 0 ? (
                <div className="text-center py-12">
                  <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No courses yet</h3>
                  <p className="text-muted-foreground mb-4">Start learning by enrolling in a course</p>
                  <Button asChild>
                    <Link href="/courses">Browse Courses</Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {enrolledCourses.map((enrollment) => {
                    const course = enrollment.course!
                    return (
                      <div
                        key={enrollment.id}
                        className="flex flex-col md:flex-row gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                      >
                        <div className="relative w-full md:w-48 aspect-video rounded-lg overflow-hidden flex-shrink-0">
                          <Image
                            src={course.image || "/placeholder.svg"}
                            alt={course.title}
                            fill
                            className="object-cover"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-4 mb-2">
                            <div>
                              <h3 className="font-semibold text-lg mb-1 line-clamp-1">{course.title}</h3>
                              <p className="text-sm text-muted-foreground">By {course.instructor}</p>
                            </div>
                            <Badge variant={enrollment.progress === 100 ? "default" : "secondary"}>
                              {enrollment.progress === 100 ? "Completed" : "In Progress"}
                            </Badge>
                          </div>

                          <div className="mb-3">
                            <div className="flex items-center justify-between text-sm mb-2">
                              <span className="text-muted-foreground">Progress</span>
                              <span className="font-medium">{enrollment.progress}%</span>
                            </div>
                            <Progress value={enrollment.progress} className="h-2" />
                          </div>

                          <div className="flex items-center gap-2">
                            <Button asChild size="sm">
                              <Link href={`/courses/${course.id}`}>
                                {enrollment.progress === 0 ? "Start Learning" : "Continue Learning"}
                              </Link>
                            </Button>
                            <Button asChild variant="outline" size="sm">
                              <Link href={`/courses/${course.id}`}>View Course</Link>
                            </Button>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recommended Courses */}
          {enrolledCourses.length > 0 && (
            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Recommended for You</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {MOCK_COURSES.filter((c) => !enrolledCourses.some((e) => e.course?.id === c.id))
                    .slice(0, 3)
                    .map((course) => (
                      <Link key={course.id} href={`/courses/${course.id}`} className="group">
                        <div className="relative aspect-video rounded-lg overflow-hidden mb-3">
                          <Image
                            src={course.image || "/placeholder.svg"}
                            alt={course.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform"
                          />
                        </div>
                        <h4 className="font-semibold mb-1 line-clamp-2 group-hover:text-primary transition-colors">
                          {course.title}
                        </h4>
                        <p className="text-sm text-muted-foreground mb-2">{course.instructor}</p>
                        <p className="text-lg font-bold">${course.price}</p>
                      </Link>
                    ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
