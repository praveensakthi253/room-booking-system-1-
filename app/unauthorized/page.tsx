"use client"

import Link from "next/link"
import { ParticlesBackground } from "@/components/particles-background"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/auth-context"
import { Shield, Home, LogIn } from "lucide-react"

export default function UnauthorizedPage() {
  const { isAuthenticated, isStaff, isStudent } = useAuth()

  return (
    <div className="relative min-h-screen flex items-center justify-center">
      <ParticlesBackground />

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="max-w-md mx-auto text-center">
          <div className="bg-[#0d2240]/70 border border-white/10 p-8 rounded-lg">
            <div className="h-20 w-20 bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
              <Shield className="h-10 w-10 text-red-400" />
            </div>

            <h1 className="text-3xl font-bold text-white mb-4">Access Denied</h1>

            <p className="text-white/70 mb-6">
              {isAuthenticated ? (
                <>
                  You don't have permission to access this page. This area is restricted to
                  {isStaff ? " student " : " staff "}
                  accounts only.
                </>
              ) : (
                "You need to be logged in to access this page. Please sign in with the appropriate account."
              )}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              {isAuthenticated ? (
                <>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white" asChild>
                    <Link href={isStaff ? "/staff-dashboard" : "/student-portal"}>
                      <Home className="mr-2 h-4 w-4" />
                      Go to Dashboard
                    </Link>
                  </Button>
                  <Button variant="outline" className="border-white/10 text-white hover:bg-white/10" asChild>
                    <Link href="/">Go Home</Link>
                  </Button>
                </>
              ) : (
                <>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white" asChild>
                    <Link href="/login">
                      <LogIn className="mr-2 h-4 w-4" />
                      Sign In
                    </Link>
                  </Button>
                  <Button variant="outline" className="border-white/10 text-white hover:bg-white/10" asChild>
                    <Link href="/">Go Home</Link>
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
