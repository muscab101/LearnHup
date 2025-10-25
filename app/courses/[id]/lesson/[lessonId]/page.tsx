import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { LessonViewer } from "@/components/lesson-viewer"
import { MOCK_COURSES } from "@/lib/mock-data"

export default function LessonPage({ params }: { params: { id: string; lessonId: string } }) {
  const course = MOCK_COURSES.find((c) => c.id === params.id)

  if (!course) {
    notFound()
  }

  const lesson = course.lessons.find((l) => l.id === params.lessonId)

  if (!lesson) {
    notFound()
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <LessonViewer course={course} lesson={lesson} />
      <Footer />
    </div>
  )
}
