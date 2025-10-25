"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Star, Users, Clock, PlayCircle, FileText, CheckCircle, Lock } from "lucide-react"
import type { Course } from "@/lib/mock-data"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { MOCK_ENROLLMENTS } from "@/lib/mock-data"
import { useState } from "react"

interface CourseDetailClientProps {
  course: Course
}

export function CourseDetailClient({ course }: CourseDetailClientProps) {
  const { user } = useAuth()
  const router = useRouter()
  const [isEnrolling, setIsEnrolling] = useState(false)

  const isEnrolled = user ? MOCK_ENROLLMENTS.some((e) => e.userId === user.id && e.courseId === course.id) : false

  const handleEnroll = () => {
    if (!user) {
      router.push("/login")
      return
    }

    if (course.price === 0) {
      handleFreeEnrollment()
    } else {
      router.push(`/checkout?courseId=${course.id}`)
    }
  }

  const handleFreeEnrollment = async () => {
    setIsEnrolling(true)

    await new Promise((resolve) => setTimeout(resolve, 1000))

    MOCK_ENROLLMENTS.push({
      id: `e${MOCK_ENROLLMENTS.length + 1}`,
      userId: user!.id,
      courseId: course.id,
      enrolledAt: new Date(),
      progress: 0,
      completedLessons: [],
    })

    setIsEnrolling(false)

    router.push("/dashboard")
  }

  const handleLessonClick = (lessonId: string, isPreview: boolean) => {
    if (isPreview || isEnrolled) {
      router.push(`/courses/${course.id}/lesson/${lessonId}`)
    } else {
      router.push("/login")
    }
  }

  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/10 to-background py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Badge className="mb-4">{course.category}</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">{course.title}</h1>
              <p className="text-lg text-muted-foreground mb-6 text-pretty">{course.description}</p>

              <div className="flex flex-wrap items-center gap-6 text-sm mb-6">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{course.rating}</span>
                  <span className="text-muted-foreground">rating</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  <span className="font-semibold">{course.studentsEnrolled.toLocaleString()}</span>
                  <span className="text-muted-foreground">students</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  <span className="font-semibold">{course.duration}</span>
                  <span className="text-muted-foreground">total</span>
                </div>
              </div>

              <p className="text-muted-foreground">
                Created by <span className="font-medium text-foreground">{course.instructor}</span>
              </p>
            </div>

            <div className="lg:col-span-1">
              <Card className="sticky top-20">
                <div className="relative aspect-video">
                  <Image
                    src={course.image || "/placeholder.svg"}
                    alt={course.title}
                    fill
                    className="object-cover rounded-t-lg"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="text-3xl font-bold mb-4">
                    {course.price === 0 ? <span className="text-green-600">Free</span> : `$${course.price}`}
                  </div>

                  {isEnrolled ? (
                    <Button className="w-full" size="lg" asChild>
                      <a href="/dashboard">Go to Course</a>
                    </Button>
                  ) : (
                    <Button className="w-full" size="lg" onClick={handleEnroll} disabled={isEnrolling}>
                      {isEnrolling ? "Enrolling..." : course.price === 0 ? "Enroll for Free" : "Enroll Now"}
                    </Button>
                  )}

                  <Separator className="my-4" />

                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{course.duration} on-demand video</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      <span>{course.lessons.length} lessons</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-muted-foreground" />
                      <span>Certificate of completion</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Course Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <Card>
              <CardHeader>
                <CardTitle>Course Content</CardTitle>
                <p className="text-sm text-muted-foreground">
                  {course.lessons.length} lessons • {course.duration}
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {course.lessons.map((lesson, index) => (
                    <div
                      key={lesson.id}
                      onClick={() => handleLessonClick(lesson.id, lesson.isPreview)}
                      className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        {lesson.type === "video" ? (
                          <PlayCircle className="h-5 w-5 text-primary" />
                        ) : (
                          <FileText className="h-5 w-5 text-primary" />
                        )}
                        <div>
                          <p className="font-medium">
                            {index + 1}. {lesson.title}
                          </p>
                          <p className="text-sm text-muted-foreground">{lesson.duration}</p>
                        </div>
                      </div>
                      {lesson.isPreview ? (
                        <Badge variant="secondary">Preview</Badge>
                      ) : (
                        <Lock className="h-4 w-4 text-muted-foreground" />
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  )
}
