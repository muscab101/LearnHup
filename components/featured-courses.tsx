import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Users, Star } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const courses = [
  {
    id: 1,
    title: "Complete Web Development Bootcamp",
    instructor: "Sarah Johnson",
    category: "Development",
    price: "$89.99",
    rating: 4.8,
    students: 12453,
    duration: "42 hours",
    image: "/web-development-coding.png",
  },
  {
    id: 2,
    title: "Digital Marketing Masterclass",
    instructor: "Michael Chen",
    category: "Marketing",
    price: "$79.99",
    rating: 4.9,
    students: 8932,
    duration: "28 hours",
    image: "/digital-marketing-analytics.png",
  },
  {
    id: 3,
    title: "UI/UX Design Fundamentals",
    instructor: "Emma Williams",
    category: "Design",
    price: "$69.99",
    rating: 4.7,
    students: 6721,
    duration: "35 hours",
    image: "/ui-ux-design-interface.png",
  },
  {
    id: 4,
    title: "Data Science with Python",
    instructor: "David Martinez",
    category: "Data Science",
    price: "$99.99",
    rating: 4.9,
    students: 15234,
    duration: "56 hours",
    image: "/data-science-python-programming.jpg",
  },
]

export function FeaturedCourses() {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Featured Courses</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our most popular courses taught by industry experts
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course) => (
            <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardHeader className="p-0">
                <div className="relative aspect-video">
                  <Image src={course.image || "/placeholder.svg"} alt={course.title} fill className="object-cover" />
                  <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground">{course.category}</Badge>
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <h3 className="font-semibold text-lg mb-2 line-clamp-2">{course.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{course.instructor}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-accent text-accent" />
                    <span className="font-medium text-foreground">{course.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{course.students.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{course.duration}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="p-4 pt-0 flex items-center justify-between">
                <span className="text-xl font-bold text-primary">{course.price}</span>
                <Button size="sm" asChild>
                  <Link href={`/courses/${course.id}`}>Enroll Now</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" asChild>
            <Link href="/courses">View All Courses</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
