"use client"

import { useEffect, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"
import { MOCK_COURSES } from "@/lib/mock-data"
import Link from "next/link"

function SuccessContent() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const courseId = searchParams.get("courseId")
  const course = MOCK_COURSES.find((c) => c.id === courseId)

  useEffect(() => {
    if (!course) {
      router.push("/courses")
    }
  }, [course, router])

  if (!course) {
    return null
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-muted/30 flex items-center justify-center py-12">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-12 text-center">
              <div className="mb-6 flex justify-center">
                <div className="rounded-full bg-green-100 p-4">
                  <CheckCircle className="h-16 w-16 text-green-600" />
                </div>
              </div>

              <h1 className="text-3xl font-bold mb-4">Payment Successful!</h1>

              <p className="text-lg text-muted-foreground mb-8">
                You have successfully enrolled in <span className="font-semibold text-foreground">{course.title}</span>
              </p>

              <div className="space-y-3">
                <Button asChild size="lg" className="w-full">
                  <Link href="/dashboard">Go to My Courses</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full bg-transparent">
                  <Link href={`/courses/${course.id}`}>View Course Details</Link>
                </Button>
              </div>

              <p className="text-sm text-muted-foreground mt-6">
                A confirmation email has been sent to your email address.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default function SuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  )
}
