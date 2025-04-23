"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ParticlesBackground } from "@/components/particles-background"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/contexts/auth-context"
import { useToast } from "@/hooks/use-toast"
import { Eye, EyeOff, Lock, Mail, GraduationCap, Users } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirectPath = searchParams.get("redirect") || "/"
  const selectedRole = searchParams.get("role") || ""

  const { login } = useAuth()
  const { toast } = useToast()

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: selectedRole as "student" | "staff" | "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  // Set the role from URL parameter if available
  useEffect(() => {
    if (selectedRole) {
      setFormData((prev) => ({ ...prev, role: selectedRole as "student" | "staff" }))
    }
  }, [selectedRole])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setError("") // Clear error when user types
  }

  const handleRoleSelect = (role: "student" | "staff") => {
    setFormData((prev) => ({ ...prev, role }))
    setError("") // Clear error when role changes
  }

  const validateForm = () => {
    if (!formData.email) {
      setError("Email is required")
      return false
    }
    if (!formData.password) {
      setError("Password is required")
      return false
    }
    if (!formData.role) {
      setError("Please select a role")
      return false
    }
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsLoading(true)
    setError("")

    try {
      // Construct email based on role if not already set
      let email = formData.email
      if (!email.includes("@")) {
        email = `${email}@${formData.role === "staff" ? "staff" : "student"}.uow.edu.au`
      }

      await login(email, formData.password)

      toast({
        title: "Login Successful",
        description: `You have been successfully logged in as ${formData.role}.`,
      })

      // Redirect based on role
      if (formData.role === "staff") {
        router.push("/staff-dashboard")
      } else {
        router.push(redirectPath !== "/" ? redirectPath : "/student-portal")
      }
    } catch (error) {
      setError("Invalid credentials. Please try again.")
      toast({
        title: "Login Failed",
        description: "Invalid email or password. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center">
      <ParticlesBackground />

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="max-w-md mx-auto">
          <Card className="bg-[#0d2240]/70 border-white/10 text-white">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <div className="relative h-16 w-16 overflow-hidden rounded-full bg-white/10">
                  <Image src="/images/uow-logo-white.png" alt="UOW" fill className="object-contain p-2" />
                </div>
              </div>
              <CardTitle className="text-2xl">Sign In</CardTitle>
              <CardDescription className="text-white/70">Enter your credentials to access your account</CardDescription>
            </CardHeader>
            <CardContent>
              {error && (
                <Alert variant="destructive" className="mb-4 bg-red-900/20 border-red-900/30 text-red-300">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Role Selection */}
                <div className="space-y-2">
                  <Label className="text-white">Select Role</Label>
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      type="button"
                      variant={formData.role === "student" ? "default" : "outline"}
                      className={`flex items-center justify-center ${
                        formData.role === "student"
                          ? "bg-blue-600 hover:bg-blue-700 text-white"
                          : "border-white/10 text-white hover:bg-white/10"
                      }`}
                      onClick={() => handleRoleSelect("student")}
                    >
                      <GraduationCap className="mr-2 h-4 w-4" />
                      Student
                    </Button>
                    <Button
                      type="button"
                      variant={formData.role === "staff" ? "default" : "outline"}
                      className={`flex items-center justify-center ${
                        formData.role === "staff"
                          ? "bg-blue-600 hover:bg-blue-700 text-white"
                          : "border-white/10 text-white hover:bg-white/10"
                      }`}
                      onClick={() => handleRoleSelect("staff")}
                    >
                      <Users className="mr-2 h-4 w-4" />
                      Staff
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-white">
                    Email
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50 h-4 w-4" />
                    <Input
                      id="email"
                      name="email"
                      type="text" // Changed from email to text to allow usernames
                      placeholder={formData.role === "staff" ? "staff.email@uow.edu.au" : "student.email@uow.edu.au"}
                      className="pl-10 bg-[#0a1629] border-white/10 text-white"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                  <p className="text-xs text-white/50">
                    {formData.role && `You can enter just your username without @${formData.role}.uow.edu.au`}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label htmlFor="password" className="text-white">
                      Password
                    </Label>
                    <Link href="/forgot-password" className="text-sm text-blue-400 hover:text-blue-300">
                      Forgot password?
                    </Link>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50 h-4 w-4" />
                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="pl-10 bg-[#0a1629] border-white/10 text-white"
                      value={formData.password}
                      onChange={handleChange}
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/50 hover:text-white"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></div>
                      Signing in...
                    </>
                  ) : (
                    "Sign In"
                  )}
                </Button>
              </form>
            </CardContent>
            <CardFooter className="flex flex-col space-y-4">
              <div className="text-center text-white/70 text-sm">
                <p>For demo purposes, you can use:</p>
                <div className="mt-1 space-y-1">
                  <p>
                    <span className="text-white font-medium">Student:</span>{" "}
                    <span className="text-white">student@uow.edu.au / demo123</span>
                  </p>
                  <p>
                    <span className="text-white font-medium">Staff:</span>{" "}
                    <span className="text-white">staff@uow.edu.au / demo123</span>
                  </p>
                </div>
              </div>
              <div className="text-center text-white/70 text-sm">
                Don't have an account?{" "}
                <Link href="/register" className="text-blue-400 hover:text-blue-300">
                  Register
                </Link>
              </div>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}
