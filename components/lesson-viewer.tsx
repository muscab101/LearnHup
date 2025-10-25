"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, ChevronRight, CheckCircle } from "lucide-react"
import type { Course, Lesson } from "@/lib/mock-data"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { MOCK_ENROLLMENTS } from "@/lib/mock-data"

interface LessonViewerProps {
  course: Course
  lesson: Lesson
}

export function LessonViewer({ course, lesson }: LessonViewerProps) {
  const router = useRouter()
  const { user } = useAuth()

  const isEnrolled = user ? MOCK_ENROLLMENTS.some((e) => e.userId === user.id && e.courseId === course.id) : false

  const currentLessonIndex = course.lessons.findIndex((l) => l.id === lesson.id)
  const previousLesson = currentLessonIndex > 0 ? course.lessons[currentLessonIndex - 1] : null
  const nextLesson = currentLessonIndex < course.lessons.length - 1 ? course.lessons[currentLessonIndex + 1] : null

  const handleNavigate = (lessonId: string) => {
    router.push(`/courses/${course.id}/lesson/${lessonId}`)
  }

  const handleBackToCourse = () => {
    router.push(`/courses/${course.id}`)
  }

  return (
    <main className="flex-1 bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Back Button */}
          <Button variant="ghost" onClick={handleBackToCourse} className="mb-4">
            <ChevronLeft className="h-4 w-4 mr-2" />
            Back to Course
          </Button>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Video Player */}
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-0">
                  {lesson.type === "video" && lesson.videoUrl ? (
                    <div className="aspect-video">
                      <iframe
                        src={lesson.videoUrl}
                        title={lesson.title}
                        className="w-full h-full rounded-t-lg"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  ) : (
                    <div className="aspect-video bg-muted flex items-center justify-center rounded-t-lg">
                      <p className="text-muted-foreground">Video not available</p>
                    </div>
                  )}

                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h1 className="text-2xl font-bold mb-2">{lesson.title}</h1>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{lesson.duration}</span>
                          <Badge variant="secondary">{lesson.type}</Badge>
                        </div>
                      </div>
                      {isEnrolled && (
                        <Button size="sm" variant="outline">
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Mark Complete
                        </Button>
                      )}
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex items-center justify-between pt-4 border-t">
                      {previousLesson ? (
                        <Button variant="outline" onClick={() => handleNavigate(previousLesson.id)}>
                          <ChevronLeft className="h-4 w-4 mr-2" />
                          Previous Lesson
                        </Button>
                      ) : (
                        <div />
                      )}

                      {nextLesson ? (
                        <Button onClick={() => handleNavigate(nextLesson.id)}>
                          Next Lesson
                          <ChevronRight className="h-4 w-4 ml-2" />
                        </Button>
                      ) : (
                        <Button onClick={handleBackToCourse}>Complete Course</Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Course Sidebar */}
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Course Content</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="max-h-[600px] overflow-y-auto">
                    {course.lessons.map((l, index) => (
                      <button
                        key={l.id}
                        onClick={() => handleNavigate(l.id)}
                        disabled={!l.isPreview && !isEnrolled}
                        className={`w-full text-left p-4 border-b hover:bg-muted/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                          l.id === lesson.id ? "bg-muted" : ""
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <span className="text-sm font-medium text-muted-foreground mt-1">{index + 1}</span>
                          <div className="flex-1">
                            <p className="font-medium text-sm mb-1">{l.title}</p>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <span>{l.duration}</span>
                              {l.isPreview && <Badge variant="secondary">Preview</Badge>}
                            </div>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
