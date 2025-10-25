import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Users, Clock } from "lucide-react"
import type { Course } from "@/lib/mock-data"

interface CourseCardProps {
  course: Course
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Link href={`/courses/${course.id}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col">
        <div className="relative aspect-video">
          <Image src={course.image || "/placeholder.svg"} alt={course.title} fill className="object-cover" />
          <Badge className="absolute top-3 right-3 bg-background/90 text-foreground">{course.level}</Badge>
        </div>

        <CardContent className="flex-1 p-4">
          <div className="mb-2">
            <Badge variant="secondary" className="text-xs">
              {course.category}
            </Badge>
          </div>

          <h3 className="font-semibold text-lg mb-2 line-clamp-2 text-balance">{course.title}</h3>

          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{course.description}</p>

          <p className="text-sm text-muted-foreground mb-3">By {course.instructor}</p>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="font-medium">{course.rating}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span>{course.studentsEnrolled.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{course.duration}</span>
            </div>
          </div>
        </CardContent>

        <CardFooter className="p-4 pt-0">
          <div className="flex items-center justify-between w-full">
            {course.price === 0 ? (
              <span className="text-2xl font-bold text-green-600">Free</span>
            ) : (
              <span className="text-2xl font-bold">${course.price}</span>
            )}
          </div>
        </CardFooter>
      </Card>
    </Link>
  )
}
