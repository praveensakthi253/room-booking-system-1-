"use client"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ParticlesBackground } from "@/components/particles-background"
import { ArrowRight, GraduationCap, Users, Calendar, Search, BookOpen } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"

export default function HomePage() {
  const { isAuthenticated, user, isStaff } = useAuth()
  const router = useRouter()

  const handleRoleSelection = (role: "student" | "staff") => {
    // Instead of logging in directly, redirect to login page with role parameter
    router.push(`/login?role=${role}`)
  }

  return (
    <div className="relative min-h-screen">
      <ParticlesBackground />

      <div className="relative">
        {/* Hero Section */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div>
                  <div className="text-blue-400 mb-2 font-medium">Room Booking System</div>
                  <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
                    Book your perfect <span className="text-blue-500 block">study space</span>
                  </h1>
                  <p className="text-lg text-slate-600 dark:text-white/80 mb-8 max-w-xl">
                    Find and book rooms for individual study, group projects, or special events across the campus.
                  </p>
                </div>

                <div className="flex flex-wrap gap-4">
                  {isAuthenticated ? (
                    isStaff ? (
                      <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white" asChild>
                        <Link href="/staff-dashboard">
                          Staff Dashboard <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    ) : (
                      <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white" asChild>
                        <Link href="/book">
                          Book a Room <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    )
                  ) : (
                    <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white" asChild>
                      <Link href="/login">
                        Sign In <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-slate-300 dark:border-white/20 text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-white/10"
                    asChild
                  >
                    <Link href={isAuthenticated ? (isStaff ? "/bookings-admin" : "/bookings") : "/login"}>
                      {isStaff ? "View All Bookings" : "My Bookings"}
                    </Link>
                  </Button>
                </div>

                {/* Role Selection */}
                {!isAuthenticated && (
                  <div className="flex flex-col gap-3 mt-8 p-4 bg-white/5 dark:bg-white/5 backdrop-blur-sm rounded-lg border border-slate-200/20 dark:border-white/10">
                    <span className="text-slate-700 dark:text-white/70 text-sm">Choose your role to get started:</span>
                    <div className="flex gap-3">
                      <Button
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                        onClick={() => handleRoleSelection("student")}
                      >
                        <GraduationCap className="mr-2 h-4 w-4" />
                        Student Access
                      </Button>
                      <Button
                        className="flex-1 bg-[#1a365d] hover:bg-[#1a365d]/90 text-white"
                        onClick={() => handleRoleSelection("staff")}
                      >
                        <Users className="mr-2 h-4 w-4" />
                        Staff Access
                      </Button>
                    </div>
                    <p className="text-slate-500 dark:text-white/50 text-xs mt-1">
                      Staff access is restricted to authorized personnel only.
                    </p>
                  </div>
                )}
              </div>

              <div className="hidden lg:block">
                <div className="relative h-96 w-full rounded-xl overflow-hidden border border-slate-200/20 dark:border-white/10 shadow-xl">
                  <Image src="/images/uow-campus.jpg" alt="UOW Campus" fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 dark:from-[#0a1629]/80 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white font-medium flex items-center">
                    <Image src="/images/uow-logo-white.png" alt="" width={20} height={20} className="mr-2" />
                    Campus View
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-slate-100/80 dark:bg-[#0d2240]/50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white text-center mb-12">Key Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white dark:bg-white/5 p-6 rounded-lg border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 transition-all shadow-sm hover:shadow-md">
                <div className="h-12 w-12 bg-blue-100 dark:bg-blue-600/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Calendar className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white text-center">Easy Booking</h3>
                <p className="text-slate-600 dark:text-white/70 text-center">
                  Book rooms in just a few clicks with our intuitive interface.
                </p>
              </div>
              <div className="bg-white dark:bg-white/5 p-6 rounded-lg border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 transition-all shadow-sm hover:shadow-md">
                <div className="h-12 w-12 bg-blue-100 dark:bg-blue-600/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Search className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white text-center">
                  Advanced Search
                </h3>
                <p className="text-slate-600 dark:text-white/70 text-center">
                  Find the perfect room with powerful search and filter options.
                </p>
              </div>
              <div className="bg-white dark:bg-white/5 p-6 rounded-lg border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 transition-all shadow-sm hover:shadow-md">
                <div className="h-12 w-12 bg-blue-100 dark:bg-blue-600/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white text-center">Group Spaces</h3>
                <p className="text-slate-600 dark:text-white/70 text-center">
                  Find rooms for individual study or group collaboration.
                </p>
              </div>
              <div className="bg-white dark:bg-white/5 p-6 rounded-lg border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 transition-all shadow-sm hover:shadow-md">
                <div className="h-12 w-12 bg-blue-100 dark:bg-blue-600/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <BookOpen className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white text-center">
                  Resource Access
                </h3>
                <p className="text-slate-600 dark:text-white/70 text-center">
                  Access study materials and resources for your sessions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Campus Spaces Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white text-center mb-12">
              Explore Campus Spaces
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="relative h-64 rounded-lg overflow-hidden group shadow-md hover:shadow-xl transition-all duration-300">
                <Image
                  src="/images/room-1.jpg"
                  alt="Study Room"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                  <div className="p-4">
                    <h3 className="text-white font-semibold text-xl">Study Rooms</h3>
                    <p className="text-white/80 text-sm">Perfect for individual study sessions</p>
                  </div>
                </div>
              </div>
              <div className="relative h-64 rounded-lg overflow-hidden group shadow-md hover:shadow-xl transition-all duration-300">
                <Image
                  src="/images/room-2.jpg"
                  alt="Collaboration Space"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                  <div className="p-4">
                    <h3 className="text-white font-semibold text-xl">Collaboration Spaces</h3>
                    <p className="text-white/80 text-sm">Ideal for group projects and teamwork</p>
                  </div>
                </div>
              </div>
              <div className="relative h-64 rounded-lg overflow-hidden group shadow-md hover:shadow-xl transition-all duration-300">
                <Image
                  src="/images/uow-library.jpg"
                  alt="Library Spaces"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                  <div className="p-4">
                    <h3 className="text-white font-semibold text-xl">Library Spaces</h3>
                    <p className="text-white/80 text-sm">Quiet areas for focused research</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white dark:bg-[#0d2240]/70 rounded-xl p-8 text-center max-w-3xl mx-auto border border-slate-200 dark:border-white/10 shadow-lg">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                Ready to find your perfect study space?
              </h2>
              <p className="text-slate-600 dark:text-white/80 mb-8">
                Join thousands of UOW students who are already using our platform to book rooms.
              </p>
              {isAuthenticated ? (
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white" asChild>
                  <Link href={isStaff ? "/staff-dashboard" : "/book"}>
                    {isStaff ? "Go to Dashboard" : "Get Started"} <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              ) : (
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white" asChild>
                  <Link href="/login">
                    Get Started <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </section>
      </div>

      <footer className="bg-slate-100 dark:bg-[#051020] text-slate-600 dark:text-white/70 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-slate-900 dark:text-white font-semibold mb-4">UOW Room Booking</h3>
              <p className="text-sm">The official room booking system for the University of Wollongong.</p>
            </div>
            <div>
              <h4 className="text-slate-900 dark:text-white font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/book" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    Book a Room
                  </Link>
                </li>
                <li>
                  <Link href="/bookings" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    My Bookings
                  </Link>
                </li>
                <li>
                  <Link href="/resources" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    Resources
                  </Link>
                </li>
                <li>
                  <Link href="/help" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    Help & Support
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-slate-900 dark:text-white font-semibold mb-4">Information</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/about" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="/about-uow" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    About UOW
                  </Link>
                </li>
                <li>
                  <Link href="/campus-life" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    Campus Life
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-slate-900 dark:text-white font-semibold mb-4">Contact</h4>
              <address className="not-italic text-sm space-y-2">
                <p>University of Wollongong</p>
                <p>Northfields Ave, Wollongong</p>
                <p>NSW 2522, Australia</p>
                <p className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
                  support@uow.edu.au
                </p>
              </address>
            </div>
          </div>
          <div className="border-t border-slate-200 dark:border-white/10 mt-8 pt-8 text-center text-sm">
            <p>&copy; {new Date().getFullYear()} University of Wollongong. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
