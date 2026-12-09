"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { useToast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"
import { findAccountById, permissionsFor, verifyCredentials, type DemoAccount } from "@/lib/demo-accounts"

export type User = {
  id: string
  name: string
  email: string
  role: "student" | "staff"
  department?: string
  studentId?: string
  staffId?: string
  permissions: string[]
  profilePicture?: string
}

type AuthContextType = {
  user: User | null
  isAuthenticated: boolean
  isStaff: boolean
  isStudent: boolean
  /** Signs in and returns the signed-in user. Throws on invalid credentials. */
  login: (email: string, password: string) => Promise<User>
  logout: () => void
  hasPermission: (permission: string) => boolean
  updateProfilePicture: (pictureUrl: string) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const SESSION_KEY = "uow-booking-session"

// Only the account id and the profile picture are kept in the browser.
// Role and permissions are always rebuilt from the account record, so editing
// localStorage cannot turn a student session into a staff one.
type StoredSession = { accountId: string; profilePicture?: string }

function toUser(account: DemoAccount, profilePicture?: string): User {
  return {
    id: account.id,
    name: account.name,
    email: account.email,
    role: account.role,
    department: account.department,
    studentId: account.studentId,
    staffId: account.staffId,
    permissions: permissionsFor(account.role),
    profilePicture,
  }
}

function saveSession(session: StoredSession) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const { toast } = useToast()
  const router = useRouter()

  // Restore a saved session on mount
  useEffect(() => {
    localStorage.removeItem("user") // session format of earlier versions, which stored the role itself
    const raw = localStorage.getItem(SESSION_KEY)
    if (!raw) return
    try {
      const session = JSON.parse(raw) as StoredSession
      const account = typeof session.accountId === "string" ? findAccountById(session.accountId) : undefined
      if (account) {
        setUser(toUser(account, session.profilePicture))
      } else {
        localStorage.removeItem(SESSION_KEY)
      }
    } catch {
      localStorage.removeItem(SESSION_KEY)
    }
  }, [])

  const login = async (email: string, password: string): Promise<User> => {
    const account = await verifyCredentials(email, password)
    if (!account) {
      throw new Error("Invalid email or password")
    }

    const signedIn = toUser(account)
    saveSession({ accountId: account.id })
    setUser(signedIn)

    toast({
      title: "Login Successful",
      description: `Welcome, ${account.name}. You are logged in as ${account.role}.`,
    })
    return signedIn
  }

  const logout = () => {
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    })
    router.push("/")
  }

  const hasPermission = (permission: string): boolean => {
    return user ? user.permissions.includes(permission) : false
  }

  const updateProfilePicture = (pictureUrl: string) => {
    if (!user) return
    saveSession({ accountId: user.id, profilePicture: pictureUrl })
    setUser({ ...user, profilePicture: pictureUrl })
    toast({
      title: "Profile Picture Updated",
      description: "Your profile picture has been successfully updated.",
    })
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: user !== null,
        isStaff: user?.role === "staff",
        isStudent: user?.role === "student",
        login,
        logout,
        hasPermission,
        updateProfilePicture,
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
