import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CourseDetailClient } from "@/components/course-detail-client"
import { MOCK_COURSES } from "@/lib/mock-data"

export default function CourseDetailPage({ params }: { params: { id: string } }) {
  const course = MOCK_COURSES.find((c) => c.id === params.id)

  if (!course) {
    notFound()
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <CourseDetailClient course={course} />
      <Footer />
    </div>
  )
}
