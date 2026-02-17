"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  phone: string
  conference: string
  district?: string
  circuit?: string
  society?: string
  role?: string
  skills?: string[]
  bio?: string
  businessName?: string
  verified: boolean
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  signup: (data: SignupData) => Promise<void>
  logout: () => void
  updateProfile: (data: Partial<User>) => Promise<void>
  isLoading: boolean
}

interface SignupData {
  email: string
  password: string
  firstName: string
  lastName: string
  phone: string
  conference: string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for stored user on mount
    const storedUser = localStorage.getItem("umc_user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    // Mock login - in production this would call an API
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const mockUser: User = {
      id: "1",
      email,
      firstName: "Tendai",
      lastName: "Moyo",
      phone: "+263771234567",
      conference: "Harare Conference",
      district: "Harare Central District",
      role: "Software Engineer",
      skills: ["Web Development", "Mobile Apps", "Cloud Computing"],
      bio: "Passionate about using technology to empower the church community",
      verified: true,
    }

    setUser(mockUser)
    localStorage.setItem("umc_user", JSON.stringify(mockUser))
    setIsLoading(false)
  }

  const signup = async (data: SignupData) => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      phone: data.phone,
      conference: data.conference,
      verified: false,
    }

    setUser(newUser)
    localStorage.setItem("umc_user", JSON.stringify(newUser))
    setIsLoading(false)
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("umc_user")
  }

  const updateProfile = async (data: Partial<User>) => {
    if (!user) return

    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 500))

    const updatedUser = { ...user, ...data }
    setUser(updatedUser)
    localStorage.setItem("umc_user", JSON.stringify(updatedUser))
    setIsLoading(false)
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, updateProfile, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
