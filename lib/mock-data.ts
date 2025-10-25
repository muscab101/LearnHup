export interface Course {
  id: string
  title: string
  description: string
  instructor: string
  instructorId: string
  price: number
  duration: string
  level: "Beginner" | "Intermediate" | "Advanced"
  category: string
  image: string
  rating: number
  studentsEnrolled: number
  lessons: Lesson[]
}

export interface Lesson {
  id: string
  title: string
  duration: string
  type: "video" | "article" | "quiz"
  isPreview: boolean
  videoUrl?: string
}

export const MOCK_COURSES: Course[] = [
  {
    id: "1",
    title: "Complete Web Development Bootcamp",
    description:
      "Master web development from scratch. Learn HTML, CSS, JavaScript, React, Node.js, and more. Build real-world projects and launch your career as a full-stack developer.",
    instructor: "John Instructor",
    instructorId: "2",
    price: 89.99,
    duration: "40 hours",
    level: "Beginner",
    category: "Web Development",
    image: "/web-development-coding.png",
    rating: 4.8,
    studentsEnrolled: 12543,
    lessons: [
      {
        id: "1-1",
        title: "Introduction to Web Development",
        duration: "15 min",
        type: "video",
        isPreview: true,
        videoUrl: "https://www.youtube.com/embed/UB1O30fR-EE",
      },
      {
        id: "1-2",
        title: "HTML Fundamentals",
        duration: "45 min",
        type: "video",
        isPreview: true,
        videoUrl: "https://www.youtube.com/embed/qz0aGYrrlhU",
      },
      {
        id: "1-3",
        title: "CSS Styling Basics",
        duration: "50 min",
        type: "video",
        isPreview: false,
        videoUrl: "https://www.youtube.com/embed/1Rs2ND1ryYc",
      },
      {
        id: "1-4",
        title: "JavaScript Essentials",
        duration: "1 hour",
        type: "video",
        isPreview: false,
        videoUrl: "https://www.youtube.com/embed/W6NZfCO5SIk",
      },
      { id: "1-5", title: "Building Your First Website", duration: "30 min", type: "article", isPreview: false },
    ],
  },
  {
    id: "2",
    title: "Data Science with Python",
    description:
      "Learn data analysis, visualization, and machine learning with Python. Master pandas, NumPy, matplotlib, and scikit-learn through hands-on projects.",
    instructor: "John Instructor",
    instructorId: "2",
    price: 99.99,
    duration: "35 hours",
    level: "Intermediate",
    category: "Data Science",
    image: "/data-science-analytics.jpg",
    rating: 4.9,
    studentsEnrolled: 8932,
    lessons: [
      {
        id: "2-1",
        title: "Python for Data Science",
        duration: "20 min",
        type: "video",
        isPreview: true,
        videoUrl: "https://www.youtube.com/embed/LHBE6Q9XlzI",
      },
      {
        id: "2-2",
        title: "NumPy and Pandas",
        duration: "1 hour",
        type: "video",
        isPreview: false,
        videoUrl: "https://www.youtube.com/embed/ZyhVh-qRZPA",
      },
      {
        id: "2-3",
        title: "Data Visualization",
        duration: "45 min",
        type: "video",
        isPreview: false,
        videoUrl: "https://www.youtube.com/embed/0P7QnIQDBJY",
      },
      {
        id: "2-4",
        title: "Machine Learning Basics",
        duration: "1.5 hours",
        type: "video",
        isPreview: false,
        videoUrl: "https://www.youtube.com/embed/ukzFI9rgwfU",
      },
    ],
  },
  {
    id: "3",
    title: "UI/UX Design Masterclass",
    description:
      "Create beautiful, user-friendly designs. Learn design principles, Figma, prototyping, and user research. Build a professional portfolio.",
    instructor: "John Instructor",
    instructorId: "2",
    price: 79.99,
    duration: "25 hours",
    level: "Beginner",
    category: "Design",
    image: "/ui-ux-design.jpg",
    rating: 4.7,
    studentsEnrolled: 6721,
    lessons: [
      { id: "3-1", title: "Design Fundamentals", duration: "30 min", type: "video", isPreview: true },
      { id: "3-2", title: "Introduction to Figma", duration: "40 min", type: "video", isPreview: false },
      { id: "3-3", title: "User Research Methods", duration: "35 min", type: "article", isPreview: false },
    ],
  },
  {
    id: "4",
    title: "Digital Marketing Strategy",
    description:
      "Master digital marketing from SEO to social media. Learn to create effective campaigns, analyze data, and grow your online presence.",
    instructor: "John Instructor",
    instructorId: "2",
    price: 69.99,
    duration: "20 hours",
    level: "Beginner",
    category: "Marketing",
    image: "/digital-marketing.jpg",
    rating: 4.6,
    studentsEnrolled: 5432,
    lessons: [
      { id: "4-1", title: "Digital Marketing Overview", duration: "25 min", type: "video", isPreview: true },
      { id: "4-2", title: "SEO Fundamentals", duration: "50 min", type: "video", isPreview: false },
      { id: "4-3", title: "Social Media Marketing", duration: "45 min", type: "video", isPreview: false },
    ],
  },
  {
    id: "5",
    title: "Mobile App Development with React Native",
    description:
      "Build cross-platform mobile apps with React Native. Learn to create iOS and Android apps from a single codebase.",
    instructor: "John Instructor",
    instructorId: "2",
    price: 94.99,
    duration: "30 hours",
    level: "Intermediate",
    category: "Mobile Development",
    image: "/mobile-app-development.jpg",
    rating: 4.8,
    studentsEnrolled: 4521,
    lessons: [
      { id: "5-1", title: "React Native Basics", duration: "30 min", type: "video", isPreview: true },
      { id: "5-2", title: "Building UI Components", duration: "1 hour", type: "video", isPreview: false },
      { id: "5-3", title: "Navigation and Routing", duration: "45 min", type: "video", isPreview: false },
    ],
  },
  {
    id: "6",
    title: "Cloud Computing with AWS",
    description:
      "Master Amazon Web Services. Learn to deploy, manage, and scale applications in the cloud. Prepare for AWS certification.",
    instructor: "John Instructor",
    instructorId: "2",
    price: 109.99,
    duration: "45 hours",
    level: "Advanced",
    category: "Cloud Computing",
    image: "/cloud-computing.jpg",
    rating: 4.9,
    studentsEnrolled: 3876,
    lessons: [
      { id: "6-1", title: "Introduction to AWS", duration: "20 min", type: "video", isPreview: true },
      { id: "6-2", title: "EC2 and Compute Services", duration: "1 hour", type: "video", isPreview: false },
      { id: "6-3", title: "Storage Solutions", duration: "50 min", type: "video", isPreview: false },
    ],
  },
  {
    id: "7",
    title: "Introduction to Programming",
    description:
      "Start your coding journey with this free introductory course. Learn programming fundamentals and basic problem-solving skills.",
    instructor: "John Instructor",
    instructorId: "2",
    price: 0,
    duration: "10 hours",
    level: "Beginner",
    category: "Programming",
    image: "/programming-basics.png",
    rating: 4.5,
    studentsEnrolled: 15234,
    lessons: [
      { id: "7-1", title: "What is Programming?", duration: "15 min", type: "video", isPreview: true },
      { id: "7-2", title: "Variables and Data Types", duration: "30 min", type: "video", isPreview: true },
      { id: "7-3", title: "Control Flow", duration: "25 min", type: "video", isPreview: false },
      { id: "7-4", title: "Functions Basics", duration: "20 min", type: "video", isPreview: false },
    ],
  },
  {
    id: "8",
    title: "HTML & CSS Fundamentals",
    description:
      "Learn the basics of web design with HTML and CSS. This free course covers everything you need to build your first webpage.",
    instructor: "John Instructor",
    instructorId: "2",
    price: 0,
    duration: "8 hours",
    level: "Beginner",
    category: "Web Development",
    image: "/html-css-basics.png",
    rating: 4.6,
    studentsEnrolled: 18765,
    lessons: [
      { id: "8-1", title: "HTML Structure", duration: "20 min", type: "video", isPreview: true },
      { id: "8-2", title: "CSS Styling", duration: "25 min", type: "video", isPreview: true },
      { id: "8-3", title: "Layouts with Flexbox", duration: "30 min", type: "video", isPreview: false },
    ],
  },
]

export interface Enrollment {
  id: string
  userId: string
  courseId: string
  enrolledAt: Date
  progress: number
  completedLessons: string[]
}

export const MOCK_ENROLLMENTS: Enrollment[] = [
  {
    id: "e1",
    userId: "3",
    courseId: "1",
    enrolledAt: new Date("2024-01-15"),
    progress: 60,
    completedLessons: ["1-1", "1-2", "1-3"],
  },
  {
    id: "e2",
    userId: "3",
    courseId: "3",
    enrolledAt: new Date("2024-02-01"),
    progress: 30,
    completedLessons: ["3-1"],
  },
]
