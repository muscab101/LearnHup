import Link from "next/link"
import { BookOpen } from "lucide-react"
import { UserMenu } from "./user-menu"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-primary" />
          <span className="text-xl font-semibold">LearnHub</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="/courses"
            className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
          >
            Courses
          </Link>
          <Link
            href="/instructors"
            className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
          >
            Instructors
          </Link>
          <Link
            href="/about"
            className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
          >
            About
          </Link>
          <Link
            href="/pricing"
            className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
          >
            Pricing
          </Link>
        </nav>

        <UserMenu />
      </div>
    </header>
  )
}
