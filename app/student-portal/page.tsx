"use client"

import { useEffect, useState } from "react"
import { ParticlesBackground } from "@/components/particles-background"
import { PageTitle } from "@/components/page-title"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/auth-context"
import { LoginRequiredModal } from "@/components/login-required-modal"
import { getUserBookings } from "@/lib/data"
import type { Booking } from "@/lib/types"
import { BookingCard } from "@/components/booking-card"
import { Calendar, Clock, BookOpen, GraduationCap, Library, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function StudentPortalPage() {
  const { isAuthenticated, user } = useAuth()
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [recentBookings, setRecentBookings] = useState<Booking[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!isAuthenticated) {
      setShowLoginModal(true)
      return
    }

    const fetchBookings = async () => {
      setIsLoading(true)
      try {
        if (user?.id) {
          const userBookings = await getUserBookings(user.id)
          // Get only the 3 most recent bookings
          setRecentBookings(userBookings.slice(0, 3))
        }
      } catch (error) {
        console.error("Error fetching bookings:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchBookings()
  }, [isAuthenticated, user])

  if (showLoginModal) {
    return <LoginRequiredModal onClose={() => setShowLoginModal(false)} redirectPath="/student-portal" />
  }

  return (
    <div className="relative min-h-screen">
      <ParticlesBackground />

      <main className="relative pt-24 pb-16">
        <div className="container mx-auto px-4">
          <PageTitle
            title={`Welcome, ${user?.name || "Student"}`}
            description="Access your student portal and manage your bookings"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card className="bg-[#0d2240]/70 border-white/10 text-white mb-8">
                <CardHeader>
                  <CardTitle>Recent Bookings</CardTitle>
                  <CardDescription className="text-white/70">Your most recent room bookings</CardDescription>
                </CardHeader>
                <CardContent>
                  {isLoading ? (
                    <div className="text-center py-8">
                      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
                      <p className="text-white/70 mt-4">Loading your bookings...</p>
                    </div>
                  ) : recentBookings.length > 0 ? (
                    <div className="space-y-4">
                      {recentBookings.map((booking) => (
                        <BookingCard key={booking.id} booking={booking} compact />
                      ))}
                      <div className="text-center mt-6">
                        <Button variant="outline" className="border-white/10 text-white hover:bg-white/10" asChild>
                          <Link href="/bookings">
                            View All Bookings <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Calendar className="h-12 w-12 text-white/50 mx-auto mb-4" />
                      <h3 className="text-white text-xl font-semibold mb-2">No recent bookings</h3>
                      <p className="text-white/70 mb-6">You haven't made any room bookings recently.</p>
                      <Button className="bg-blue-600 hover:bg-blue-700 text-white" asChild>
                        <Link href="/book">Book a Room</Link>
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Tabs defaultValue="upcoming" className="w-full">
                <TabsList className="bg-[#0d2240] w-full mb-6">
                  <TabsTrigger value="upcoming" className="flex-1 data-[state=active]:bg-blue-600">
                    <Clock className="h-4 w-4 mr-2" />
                    Upcoming Events
                  </TabsTrigger>
                  <TabsTrigger value="resources" className="flex-1 data-[state=active]:bg-blue-600">
                    <BookOpen className="h-4 w-4 mr-2" />
                    Study Resources
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="upcoming">
                  <Card className="bg-[#0d2240]/70 border-white/10 text-white">
                    <CardHeader>
                      <CardTitle>Upcoming Campus Events</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="p-4 border border-white/10 rounded-lg hover:bg-[#0a1629]/30 transition-colors">
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-semibold">Library Workshop: Research Skills</h4>
                              <p className="text-white/70">Learn advanced research techniques and database searching</p>
                            </div>
                            <div className="text-right text-white/70">
                              <p>May 15, 2023</p>
                              <p>2:00 PM - 4:00 PM</p>
                            </div>
                          </div>
                        </div>
                        <div className="p-4 border border-white/10 rounded-lg hover:bg-[#0a1629]/30 transition-colors">
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-semibold">Study Group: Mathematics</h4>
                              <p className="text-white/70">Collaborative study session for advanced calculus</p>
                            </div>
                            <div className="text-right text-white/70">
                              <p>May 18, 2023</p>
                              <p>10:00 AM - 12:00 PM</p>
                            </div>
                          </div>
                        </div>
                        <div className="p-4 border border-white/10 rounded-lg hover:bg-[#0a1629]/30 transition-colors">
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-semibold">Career Fair: Technology</h4>
                              <p className="text-white/70">Meet employers and explore career opportunities in tech</p>
                            </div>
                            <div className="text-right text-white/70">
                              <p>May 22, 2023</p>
                              <p>11:00 AM - 3:00 PM</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="resources">
                  <Card className="bg-[#0d2240]/70 border-white/10 text-white">
                    <CardHeader>
                      <CardTitle>Study Resources</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 border border-white/10 rounded-lg hover:bg-[#0a1629]/30 transition-colors">
                          <div className="flex items-start gap-3">
                            <div className="bg-blue-900/50 p-2 rounded-full">
                              <Library className="h-5 w-5 text-blue-400" />
                            </div>
                            <div>
                              <h4 className="font-semibold">Library Databases</h4>
                              <p className="text-white/70">Access academic journals and research papers</p>
                              <Button variant="link" className="text-blue-400 p-0 h-auto mt-2" asChild>
                                <Link href="#">Access Now</Link>
                              </Button>
                            </div>
                          </div>
                        </div>
                        <div className="p-4 border border-white/10 rounded-lg hover:bg-[#0a1629]/30 transition-colors">
                          <div className="flex items-start gap-3">
                            <div className="bg-blue-900/50 p-2 rounded-full">
                              <BookOpen className="h-5 w-5 text-blue-400" />
                            </div>
                            <div>
                              <h4 className="font-semibold">E-Books Collection</h4>
                              <p className="text-white/70">Browse thousands of digital textbooks and references</p>
                              <Button variant="link" className="text-blue-400 p-0 h-auto mt-2" asChild>
                                <Link href="#">Browse Collection</Link>
                              </Button>
                            </div>
                          </div>
                        </div>
                        <div className="p-4 border border-white/10 rounded-lg hover:bg-[#0a1629]/30 transition-colors">
                          <div className="flex items-start gap-3">
                            <div className="bg-blue-900/50 p-2 rounded-full">
                              <GraduationCap className="h-5 w-5 text-blue-400" />
                            </div>
                            <div>
                              <h4 className="font-semibold">Study Skills Guides</h4>
                              <p className="text-white/70">Resources to improve your academic performance</p>
                              <Button variant="link" className="text-blue-400 p-0 h-auto mt-2" asChild>
                                <Link href="#">View Guides</Link>
                              </Button>
                            </div>
                          </div>
                        </div>
                        <div className="p-4 border border-white/10 rounded-lg hover:bg-[#0a1629]/30 transition-colors">
                          <div className="flex items-start gap-3">
                            <div className="bg-blue-900/50 p-2 rounded-full">
                              <Clock className="h-5 w-5 text-blue-400" />
                            </div>
                            <div>
                              <h4 className="font-semibold">Past Exams</h4>
                              <p className="text-white/70">Practice with previous years' examination papers</p>
                              <Button variant="link" className="text-blue-400 p-0 h-auto mt-2" asChild>
                                <Link href="#">Access Archive</Link>
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            <div>
              <Card className="bg-[#0d2240]/70 border-white/10 text-white mb-6">
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white justify-start" asChild>
                      <Link href="/book">
                        <Calendar className="mr-2 h-4 w-4" /> Book a Room
                      </Link>
                    </Button>
                    <Button className="w-full bg-[#0d2240] hover:bg-[#0a1629] text-white justify-start" asChild>
                      <Link href="/bookings">
                        <Clock className="mr-2 h-4 w-4" /> View My Bookings
                      </Link>
                    </Button>
                    <Button className="w-full bg-[#0d2240] hover:bg-[#0a1629] text-white justify-start" asChild>
                      <Link href="/resources">
                        <BookOpen className="mr-2 h-4 w-4" /> Access Resources
                      </Link>
                    </Button>
                    <Button className="w-full bg-[#0d2240] hover:bg-[#0a1629] text-white justify-start" asChild>
                      <Link href="/help">
                        <GraduationCap className="mr-2 h-4 w-4" /> Study Guides
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-[#0d2240]/70 border-white/10 text-white">
                <CardHeader>
                  <CardTitle>Your Profile</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-4">
                    <div className="h-20 w-20 bg-blue-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-white">
                        {user?.name?.charAt(0).toUpperCase() || "S"}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold">{user?.name || "Student"}</h3>
                    <p className="text-white/70">{user?.email || "student@uow.edu.au"}</p>
                    <p className="text-white/70 mt-1">Student ID: {user?.id || "12345678"}</p>
                  </div>
                  <div className="space-y-2 text-sm text-white/70">
                    <div className="flex justify-between">
                      <span>Faculty:</span>
                      <span className="text-white">Computer Science</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Year:</span>
                      <span className="text-white">3rd Year</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Status:</span>
                      <span className="text-white">Full-time</span>
                    </div>
                  </div>
                  <div className="mt-6">
                    <Button variant="outline" className="w-full border-white/10 text-white hover:bg-white/10">
                      Edit Profile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
