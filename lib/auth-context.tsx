"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export type UserRole = "admin" | "instructor" | "student"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  signup: (email: string, password: string, name: string, role: UserRole) => Promise<boolean>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock users database (including admin from spec)
const MOCK_USERS: Array<User & { password: string }> = [
  {
    id: "1",
    email: "muscabmusa@gmail.com",
    password: "MUSCAB1122",
    name: "Muscab Musa",
    role: "admin",
  },
  {
    id: "2",
    email: "instructor@learnhub.com",
    password: "instructor123",
    name: "John Instructor",
    role: "instructor",
  },
  {
    id: "3",
    email: "student@learnhub.com",
    password: "student123",
    name: "Jane Student",
    role: "student",
  },
]

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for stored user on mount
    const storedUser = localStorage.getItem("lms_user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    const foundUser = MOCK_USERS.find((u) => u.email === email && u.password === password)

    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser
      setUser(userWithoutPassword)
      localStorage.setItem("lms_user", JSON.stringify(userWithoutPassword))
      return true
    }

    return false
  }

  const signup = async (email: string, password: string, name: string, role: UserRole): Promise<boolean> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Check if user already exists
    if (MOCK_USERS.find((u) => u.email === email)) {
      return false
    }

    // Create new user
    const newUser: User = {
      id: String(MOCK_USERS.length + 1),
      email,
      name,
      role,
    }

    MOCK_USERS.push({ ...newUser, password })
    setUser(newUser)
    localStorage.setItem("lms_user", JSON.stringify(newUser))
    return true
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("lms_user")
  }

  return <AuthContext.Provider value={{ user, login, signup, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
