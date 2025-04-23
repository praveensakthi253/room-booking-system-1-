"use client"

import { useState, useEffect } from "react"
import { ParticlesBackground } from "@/components/particles-background"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookingCard } from "@/components/booking-card"
import { useAuth } from "@/contexts/auth-context"
import { getUserBookings } from "@/lib/data"
import type { Booking } from "@/lib/types"
import { PageTitle } from "@/components/page-title"
import { Calendar, Clock } from "lucide-react"
import { LoginRequiredModal } from "@/components/login-required-modal"

export default function BookingsPage() {
  const { isAuthenticated, user } = useAuth()
  const [bookings, setBookings] = useState<Booking[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("upcoming")
  const [showLoginModal, setShowLoginModal] = useState(false)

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
          setBookings(userBookings)
        }
      } catch (error) {
        console.error("Error fetching bookings:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchBookings()
  }, [isAuthenticated, user])

  const currentDate = new Date()

  const upcomingBookings = bookings.filter((booking) => {
    const bookingDate = new Date(booking.date)
    return bookingDate >= currentDate
  })

  const pastBookings = bookings.filter((booking) => {
    const bookingDate = new Date(booking.date)
    return bookingDate < currentDate
  })

  if (showLoginModal) {
    return <LoginRequiredModal onClose={() => setShowLoginModal(false)} redirectPath="/bookings" />
  }

  return (
    <div className="relative min-h-screen">
      <ParticlesBackground />

      <main className="relative pt-24 pb-16">
        <div className="container mx-auto px-4">
          <PageTitle title="My Bookings" description="Manage your room bookings and reservations" />

          <Tabs defaultValue="upcoming" className="w-full" onValueChange={setActiveTab}>
            <TabsList className="bg-[#0d2240] w-full max-w-md mx-auto mb-8">
              <TabsTrigger value="upcoming" className="flex-1 data-[state=active]:bg-blue-600">
                <Calendar className="h-4 w-4 mr-2" />
                Upcoming Bookings
              </TabsTrigger>
              <TabsTrigger value="past" className="flex-1 data-[state=active]:bg-blue-600">
                <Clock className="h-4 w-4 mr-2" />
                Past Bookings
              </TabsTrigger>
            </TabsList>

            <TabsContent value="upcoming">
              {isLoading ? (
                <div className="text-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
                  <p className="text-white/70 mt-4">Loading your bookings...</p>
                </div>
              ) : upcomingBookings.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {upcomingBookings.map((booking) => (
                    <BookingCard key={booking.id} booking={booking} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-white/5 rounded-lg border border-white/10">
                  <h3 className="text-white text-xl font-semibold mb-2">No upcoming bookings</h3>
                  <p className="text-white/70 mb-6">You don't have any upcoming room bookings.</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="past">
              {isLoading ? (
                <div className="text-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
                  <p className="text-white/70 mt-4">Loading your bookings...</p>
                </div>
              ) : pastBookings.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {pastBookings.map((booking) => (
                    <BookingCard key={booking.id} booking={booking} isPast={true} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-white/5 rounded-lg border border-white/10">
                  <h3 className="text-white text-xl font-semibold mb-2">No past bookings</h3>
                  <p className="text-white/70 mb-6">You don't have any past room bookings.</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
