"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { useToast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"

// Update the User type to include profilePicture
export type User = {
  id: string
  name: string
  email: string
  role: "student" | "staff"
  department?: string
  studentId?: string
  staffId?: string
  permissions?: string[]
  profilePicture?: string // Add this field
}

type AuthContextType = {
  user: User | null
  isAuthenticated: boolean
  isStaff: boolean
  isStudent: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  switchRole: () => void
  hasPermission: (permission: string) => boolean
  updateProfilePicture: (pictureUrl: string) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Define staff permissions
const STAFF_PERMISSIONS = [
  "view_all_bookings",
  "manage_rooms",
  "approve_bookings",
  "create_rooms",
  "edit_rooms",
  "delete_rooms",
  "generate_reports",
]

// Define student permissions
const STUDENT_PERMISSIONS = ["book_rooms", "view_own_bookings", "cancel_own_bookings", "view_resources"]

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const { toast } = useToast()
  const router = useRouter()

  // Check for existing user session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser)
        setUser(parsedUser)
        setIsAuthenticated(true)
      } catch (error) {
        console.error("Failed to parse stored user:", error)
        localStorage.removeItem("user")
      }
    }
  }, [])

  // In the AuthProvider component, update the login function to include a default profile picture
  const login = async (email: string, password: string): Promise<void> => {
    // For demo purposes, accept any email/password combination
    // In a real app, this would validate against a backend

    // Validate minimum password length
    if (password.length < 6) {
      throw new Error("Password must be at least 6 characters")
    }

    // Extract name from email (before the @ symbol)
    const name = email
      .split("@")[0]
      .split(".")
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ")

    // Determine role based on email
    const role = email.includes("staff") ? "staff" : "student"

    // Assign permissions based on role
    const permissions = role === "staff" ? STAFF_PERMISSIONS : STUDENT_PERMISSIONS

    // Create a user object with role-specific fields
    const newUser: User = {
      id: Math.random().toString(36).substring(2, 9),
      name,
      email,
      role,
      permissions,
      profilePicture: null, // Initialize with no profile picture
      ...(role === "student"
        ? {
            studentId: `S${Math.floor(10000000 + Math.random() * 90000000)}`,
            department: "Computer Science",
          }
        : {
            staffId: `E${Math.floor(10000 + Math.random() * 90000)}`,
            department: "Information Technology Services",
          }),
    }

    // Store user in localStorage
    localStorage.setItem("user", JSON.stringify(newUser))

    // Update state
    setUser(newUser)
    setIsAuthenticated(true)

    toast({
      title: "Login Successful",
      description: `Welcome, ${name}. You are logged in as ${role}.`,
    })
  }

  const logout = () => {
    localStorage.removeItem("user")
    setUser(null)
    setIsAuthenticated(false)
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    })
    router.push("/")
  }

  // Function to switch between staff and student roles for demo purposes
  const switchRole = () => {
    if (!user) return

    const newRole = user.role === "student" ? "staff" : "student"
    const newPermissions = newRole === "staff" ? STAFF_PERMISSIONS : STUDENT_PERMISSIONS

    const newUser: User = {
      ...user,
      role: newRole,
      permissions: newPermissions,
      ...(newRole === "student"
        ? {
            studentId: `S${Math.floor(10000000 + Math.random() * 90000000)}`,
            department: "Computer Science",
            staffId: undefined,
          }
        : {
            staffId: `E${Math.floor(10000 + Math.random() * 90000)}`,
            department: "Information Technology Services",
            studentId: undefined,
          }),
    }

    localStorage.setItem("user", JSON.stringify(newUser))
    setUser(newUser)

    toast({
      title: "Role Switched",
      description: `You are now logged in as ${newRole}.`,
    })

    // Redirect based on new role
    if (newRole === "staff") {
      router.push("/staff-dashboard")
    } else {
      router.push("/student-portal")
    }
  }

  // Check if user has a specific permission
  const hasPermission = (permission: string): boolean => {
    if (!user || !user.permissions) return false
    return user.permissions.includes(permission)
  }

  // Add a new function to update the profile picture
  const updateProfilePicture = (pictureUrl: string) => {
    if (!user) return

    const updatedUser = {
      ...user,
      profilePicture: pictureUrl,
    }

    // Update localStorage
    localStorage.setItem("user", JSON.stringify(updatedUser))

    // Update state
    setUser(updatedUser)

    toast({
      title: "Profile Picture Updated",
      description: "Your profile picture has been successfully updated.",
    })
  }

  // Update the AuthContext value to include the updateProfilePicture function
  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isStaff: isAuthenticated && user?.role === "staff",
        isStudent: isAuthenticated && user?.role === "student",
        login,
        logout,
        switchRole,
        hasPermission,
        updateProfilePicture, // Add this function
      }}
    >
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
