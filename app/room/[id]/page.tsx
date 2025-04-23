"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import Image from "next/image"
import { ParticlesBackground } from "@/components/particles-background"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar } from "@/components/ui/calendar"
import { BookRoomButton } from "@/components/book-room-button"
import { WaitlistButton } from "@/components/waitlist-button"
import { GroupBookingDialog } from "@/components/group-booking-dialog"
import { getRoomById } from "@/lib/data"
import type { Room } from "@/lib/types"
import { ArrowLeft, Users, Tv, Wifi, Coffee, Clock, CalendarIcon, MapPin, Star, AlertCircle } from "lucide-react"
import Link from "next/link"

export default function RoomDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [room, setRoom] = useState<Room | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null)

  useEffect(() => {
    const fetchRoom = async () => {
      setIsLoading(true)
      try {
        if (params.id) {
          const roomData = await getRoomById(params.id as string)
          setRoom(roomData)
        }
      } catch (error) {
        console.error("Error fetching room:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchRoom()
  }, [params.id])

  const handleBookingComplete = () => {
    // Refresh room data or redirect to bookings page
    router.push("/bookings")
  }

  // Time slots for the selected date
  const timeSlots = [
    "9:00 AM - 11:00 AM",
    "11:00 AM - 1:00 PM",
    "1:00 PM - 3:00 PM",
    "3:00 PM - 5:00 PM",
    "5:00 PM - 7:00 PM",
    "7:00 PM - 9:00 PM",
  ]

  if (isLoading) {
    return (
      <div className="relative min-h-screen flex items-center justify-center">
        <ParticlesBackground />
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
          <p className="text-white/70 dark:text-white/70 mt-4">Loading room details...</p>
        </div>
      </div>
    )
  }

  if (!room) {
    return (
      <div className="relative min-h-screen">
        <ParticlesBackground />
        <div className="pt-8 pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center py-12 bg-white/5 dark:bg-white/5 rounded-lg border border-white/10 max-w-2xl mx-auto">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Room Not Found</h2>
              <p className="text-slate-600 dark:text-white/70 mb-8">
                The room you're looking for doesn't exist or has been removed.
              </p>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white" asChild>
                <Link href="/book">Browse Available Rooms</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative min-h-screen">
      <ParticlesBackground />

      <div className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Button
            variant="outline"
            className="mb-6 border-slate-300 dark:border-white/10 text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-white/10"
            onClick={() => router.back()}
          >
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Results
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="relative h-[400px] rounded-lg overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl">
                <Image src={room.image || "/images/room-1.jpg"} alt={room.name} fill className="object-cover" />
              </div>

              <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{room.name}</h1>

                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <div className="flex items-center text-slate-600 dark:text-white/70">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span>{room.location}</span>
                  </div>
                  <div className="flex items-center text-slate-600 dark:text-white/70">
                    <Users className="h-4 w-4 mr-1" />
                    <span>Capacity: {room.capacity}</span>
                  </div>
                  <div className="flex items-center text-yellow-500 dark:text-yellow-400">
                    <Star className="h-4 w-4 mr-1 fill-current" />
                    <span>{room.rating || 4.5}</span>
                  </div>
                </div>

                {!room.available && (
                  <div className="mb-6 bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800/50 rounded-md p-4 flex items-start">
                    <AlertCircle className="h-5 w-5 text-amber-500 dark:text-amber-400 mt-0.5 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium text-amber-800 dark:text-amber-300">Room Currently Unavailable</h4>
                      <p className="text-sm text-amber-700 dark:text-amber-200 mt-1">
                        This room is currently unavailable for booking. You can join the waitlist to be notified when it
                        becomes available.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <Tabs defaultValue="details" className="w-full">
                <TabsList className="bg-slate-100 dark:bg-[#0d2240] w-full mb-6">
                  <TabsTrigger
                    value="details"
                    className="flex-1 data-[state=active]:bg-white dark:data-[state=active]:bg-blue-600"
                  >
                    Details
                  </TabsTrigger>
                  <TabsTrigger
                    value="amenities"
                    className="flex-1 data-[state=active]:bg-white dark:data-[state=active]:bg-blue-600"
                  >
                    Amenities
                  </TabsTrigger>
                  <TabsTrigger
                    value="policies"
                    className="flex-1 data-[state=active]:bg-white dark:data-[state=active]:bg-blue-600"
                  >
                    Policies
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="details">
                  <Card className="bg-white dark:bg-[#0d2240]/70 border-slate-200 dark:border-white/10 text-slate-900 dark:text-white">
                    <CardContent className="pt-6">
                      <h3 className="text-xl font-semibold mb-4">Room Description</h3>
                      <p className="text-slate-600 dark:text-white/80 mb-6">{room.description}</p>

                      <h3 className="text-xl font-semibold mb-4">Room Features</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex items-center gap-4">
                          <div className="bg-slate-100 dark:bg-blue-900/50 p-3 rounded-full">
                            <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div>
                            <h4 className="font-medium">Capacity</h4>
                            <p className="text-slate-600 dark:text-white/70">{room.capacity} people</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="bg-slate-100 dark:bg-blue-900/50 p-3 rounded-full">
                            <Clock className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div>
                            <h4 className="font-medium">Availability</h4>
                            <p className="text-slate-600 dark:text-white/70">8:00 AM - 10:00 PM</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="bg-slate-100 dark:bg-blue-900/50 p-3 rounded-full">
                            <MapPin className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div>
                            <h4 className="font-medium">Location</h4>
                            <p className="text-slate-600 dark:text-white/70">{room.location}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="bg-slate-100 dark:bg-blue-900/50 p-3 rounded-full">
                            <CalendarIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div>
                            <h4 className="font-medium">Booking Duration</h4>
                            <p className="text-slate-600 dark:text-white/70">Up to 4 hours per session</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="amenities">
                  <Card className="bg-white dark:bg-[#0d2240]/70 border-slate-200 dark:border-white/10 text-slate-900 dark:text-white">
                    <CardContent className="pt-6">
                      <h3 className="text-xl font-semibold mb-4">Available Amenities</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex items-center gap-4">
                          <div className="bg-slate-100 dark:bg-blue-900/50 p-3 rounded-full">
                            <Tv className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div>
                            <h4 className="font-medium">Display Screen</h4>
                            <p className="text-slate-600 dark:text-white/70">Large display for presentations</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="bg-slate-100 dark:bg-blue-900/50 p-3 rounded-full">
                            <Wifi className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div>
                            <h4 className="font-medium">High-Speed Wi-Fi</h4>
                            <p className="text-slate-600 dark:text-white/70">Fast and reliable internet connection</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="bg-slate-100 dark:bg-blue-900/50 p-3 rounded-full">
                            <Coffee className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div>
                            <h4 className="font-medium">Refreshment Area</h4>
                            <p className="text-slate-600 dark:text-white/70">Water and coffee facilities nearby</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="bg-slate-100 dark:bg-blue-900/50 p-3 rounded-full">
                            <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div>
                            <h4 className="font-medium">Collaborative Setup</h4>
                            <p className="text-slate-600 dark:text-white/70">Flexible furniture arrangement</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="policies">
                  <Card className="bg-white dark:bg-[#0d2240]/70 border-slate-200 dark:border-white/10 text-slate-900 dark:text-white">
                    <CardContent className="pt-6">
                      <h3 className="text-xl font-semibold mb-4">Room Policies</h3>
                      <div className="space-y-5">
                        <div>
                          <h4 className="font-medium">Booking Duration</h4>
                          <p className="text-slate-600 dark:text-white/70">
                            Maximum booking duration is 4 hours per session. Students can book up to 10 hours per week.
                          </p>
                        </div>
                        <div>
                          <h4 className="font-medium">Cancellation Policy</h4>
                          <p className="text-slate-600 dark:text-white/70">
                            Bookings can be cancelled up to 2 hours before the scheduled time without penalty.
                          </p>
                        </div>
                        <div>
                          <h4 className="font-medium">Food and Drinks</h4>
                          <p className="text-slate-600 dark:text-white/70">
                            Covered drinks are allowed. Food is not permitted except in designated areas.
                          </p>
                        </div>
                        <div>
                          <h4 className="font-medium">Noise Level</h4>
                          <p className="text-slate-600 dark:text-white/70">
                            Please maintain a reasonable noise level to respect other users in nearby rooms.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            <div>
              <Card className="bg-white dark:bg-[#0d2240]/70 border-slate-200 dark:border-white/10 text-slate-900 dark:text-white sticky top-24">
                <CardContent className="pt-6">
                  <h3 className="text-xl font-semibold mb-4">Book This Room</h3>

                  <div className="mb-6">
                    <h4 className="font-medium mb-3">Select Date</h4>
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={(date) => date && setSelectedDate(date)}
                      className="bg-white dark:bg-[#0a1629] rounded-md p-3 border border-slate-200 dark:border-white/10"
                      classNames={{
                        day_selected: "bg-blue-600 text-white",
                        day_today: "bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white",
                      }}
                    />
                  </div>

                  <div className="mb-6">
                    <h4 className="font-medium mb-3">Available Time Slots</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {timeSlots.map((slot) => (
                        <Button
                          key={slot}
                          variant="outline"
                          className={`border-slate-200 dark:border-white/10 text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-all duration-200 ${
                            selectedTimeSlot === slot
                              ? "bg-blue-50 dark:bg-blue-900/30 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300"
                              : ""
                          }`}
                          onClick={() => setSelectedTimeSlot(slot)}
                        >
                          {slot}
                        </Button>
                      ))}
                    </div>
                  </div>

                  {room.available ? (
                    <div className="space-y-3">
                      <BookRoomButton
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                        roomId={room.id}
                        disabled={!selectedTimeSlot}
                        onBookingComplete={handleBookingComplete}
                      >
                        Book Now
                      </BookRoomButton>

                      <GroupBookingDialog
                        roomId={room.id}
                        roomName={room.name}
                        date={selectedDate}
                        timeSlot={selectedTimeSlot || ""}
                        onBookingComplete={handleBookingComplete}
                      />
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <WaitlistButton
                        roomId={room.id}
                        roomName={room.name}
                        date={selectedDate}
                        timeSlot={selectedTimeSlot || ""}
                        className="w-full"
                      />
                      <p className="text-sm text-slate-500 dark:text-slate-400 text-center">
                        You'll be notified when this room becomes available.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
