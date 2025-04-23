"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { ParticlesBackground } from "@/components/particles-background"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface AuthGuardProps {
  children: React.ReactNode
  requiredRole?: "staff" | "student"
  requiredPermission?: string
  redirectTo?: string
}

export function AuthGuard({ children, requiredRole, requiredPermission, redirectTo = "/login" }: AuthGuardProps) {
  const { isAuthenticated, user, isStaff, isStudent, hasPermission } = useAuth()
  const router = useRouter()
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check if user is authenticated
    if (!isAuthenticated) {
      router.push(`${redirectTo}${redirectTo.includes("?") ? "&" : "?"}redirect=${window.location.pathname}`)
      return
    }

    // Check role requirements if specified
    if (requiredRole) {
      if ((requiredRole === "staff" && !isStaff) || (requiredRole === "student" && !isStudent)) {
        router.push("/unauthorized")
        return
      }
    }

    // Check permission requirements if specified
    if (requiredPermission && !hasPermission(requiredPermission)) {
      router.push("/unauthorized")
      return
    }

    // User is authorized
    setIsAuthorized(true)
    setIsLoading(false)
  }, [isAuthenticated, user, isStaff, isStudent, requiredRole, requiredPermission, router, redirectTo, hasPermission])

  if (isLoading) {
    return (
      <div className="relative min-h-screen flex items-center justify-center">
        <ParticlesBackground />
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
          <p className="text-white/70 mt-4">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthorized) {
    return (
      <div className="relative min-h-screen flex items-center justify-center">
        <ParticlesBackground />
        <div className="text-center bg-[#0d2240]/70 border border-white/10 p-8 rounded-lg max-w-md">
          <h2 className="text-2xl font-bold text-white mb-4">Access Denied</h2>
          <p className="text-white/70 mb-6">
            You don't have permission to access this page. Please log in with the appropriate account.
          </p>
          <div className="flex gap-3 justify-center">
            <Button asChild>
              <Link href="/login">Sign In</Link>
            </Button>
            <Button variant="outline" className="border-white/10 text-white hover:bg-white/10" asChild>
              <Link href="/">Go Home</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
