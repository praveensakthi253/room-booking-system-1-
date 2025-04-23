"use client"

import { useEffect, useState } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { ParticlesBackground } from "@/components/particles-background"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/contexts/auth-context"
import { getAllRooms } from "@/lib/data"
import type { Room } from "@/lib/types"
import { LayoutDashboard, Users, Building, Calendar, Clock, ArrowRight, Plus, Trash, Edit, Eye } from "lucide-react"
import Link from "next/link"

export default function StaffDashboardPage() {
  const { user } = useAuth()
  const [rooms, setRooms] = useState<Room[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchRooms = async () => {
      setIsLoading(true)
      try {
        const allRooms = await getAllRooms()
        setRooms(allRooms)
      } catch (error) {
        console.error("Error fetching rooms:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchRooms()
  }, [])

  // Mock statistics
  const stats = {
    totalRooms: rooms.length,
    activeBookings: 24,
    totalStudents: 1250,
    utilizationRate: "78%",
  }

  // Mock recent bookings
  const recentBookings = [
    {
      id: "b1",
      studentName: "Alex Johnson",
      roomName: "Collaborative Study Room 101",
      date: "2023-05-20",
      time: "10:00 AM - 12:00 PM",
    },
    {
      id: "b2",
      studentName: "Sarah Williams",
      roomName: "Media Lab 305",
      date: "2023-05-20",
      time: "2:00 PM - 4:00 PM",
    },
    {
      id: "b3",
      studentName: "Michael Brown",
      roomName: "Quiet Study Room 202",
      date: "2023-05-21",
      time: "9:00 AM - 10:00 AM",
    },
    {
      id: "b4",
      studentName: "Emily Davis",
      roomName: "Conference Room A",
      date: "2023-05-21",
      time: "1:00 PM - 3:00 PM",
    },
  ]

  return (
    <AuthGuard requiredRole="staff">
      <div className="relative min-h-screen">
        <ParticlesBackground />

        <main className="relative pt-24 pb-16">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold text-white">Staff Dashboard</h1>
                <p className="text-white/70 mt-1">Welcome back, {user?.name}</p>
              </div>
              <div className="mt-4 md:mt-0 flex gap-3">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white" asChild>
                  <Link href="/create-room">
                    <Plus className="mr-2 h-4 w-4" />
                    Create Room
                  </Link>
                </Button>
                <Button variant="outline" className="border-white/10 text-white hover:bg-white/10" asChild>
                  <Link href="/manage-rooms">
                    <Building className="mr-2 h-4 w-4" />
                    Manage Rooms
                  </Link>
                </Button>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card className="bg-[#0d2240]/70 border-white/10 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white/70 text-sm">Total Rooms</p>
                      <h3 className="text-3xl font-bold mt-1">{stats.totalRooms}</h3>
                    </div>
                    <div className="h-12 w-12 bg-blue-900/50 rounded-full flex items-center justify-center">
                      <Building className="h-6 w-6 text-blue-400" />
                    </div>
                  </div>
                  <div className="mt-4 text-sm text-white/70">
                    <span className="text-green-400">+2</span> since last month
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-[#0d2240]/70 border-white/10 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white/70 text-sm">Active Bookings</p>
                      <h3 className="text-3xl font-bold mt-1">{stats.activeBookings}</h3>
                    </div>
                    <div className="h-12 w-12 bg-blue-900/50 rounded-full flex items-center justify-center">
                      <Calendar className="h-6 w-6 text-blue-400" />
                    </div>
                  </div>
                  <div className="mt-4 text-sm text-white/70">
                    <span className="text-green-400">+8</span> since yesterday
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-[#0d2240]/70 border-white/10 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white/70 text-sm">Total Students</p>
                      <h3 className="text-3xl font-bold mt-1">{stats.totalStudents}</h3>
                    </div>
                    <div className="h-12 w-12 bg-blue-900/50 rounded-full flex items-center justify-center">
                      <Users className="h-6 w-6 text-blue-400" />
                    </div>
                  </div>
                  <div className="mt-4 text-sm text-white/70">
                    <span className="text-green-400">+45</span> since last month
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-[#0d2240]/70 border-white/10 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white/70 text-sm">Utilization Rate</p>
                      <h3 className="text-3xl font-bold mt-1">{stats.utilizationRate}</h3>
                    </div>
                    <div className="h-12 w-12 bg-blue-900/50 rounded-full flex items-center justify-center">
                      <Clock className="h-6 w-6 text-blue-400" />
                    </div>
                  </div>
                  <div className="mt-4 text-sm text-white/70">
                    <span className="text-green-400">+5%</span> since last week
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <Tabs defaultValue="rooms" className="w-full">
                  <TabsList className="bg-[#0d2240] w-full mb-6">
                    <TabsTrigger value="rooms" className="flex-1 data-[state=active]:bg-blue-600">
                      <Building className="h-4 w-4 mr-2" />
                      Rooms
                    </TabsTrigger>
                    <TabsTrigger value="bookings" className="flex-1 data-[state=active]:bg-blue-600">
                      <Calendar className="h-4 w-4 mr-2" />
                      Recent Bookings
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="rooms">
                    <Card className="bg-[#0d2240]/70 border-white/10 text-white">
                      <CardHeader>
                        <CardTitle>Room Management</CardTitle>
                        <CardDescription className="text-white/70">View and manage all available rooms</CardDescription>
                      </CardHeader>
                      <CardContent>
                        {isLoading ? (
                          <div className="text-center py-8">
                            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
                            <p className="text-white/70 mt-4">Loading rooms...</p>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            {rooms.slice(0, 5).map((room) => (
                              <div
                                key={room.id}
                                className="p-4 border border-white/10 rounded-lg hover:bg-[#0a1629]/30 transition-colors"
                              >
                                <div className="flex justify-between items-start">
                                  <div>
                                    <h4 className="font-semibold">{room.name}</h4>
                                    <p className="text-white/70 text-sm">{room.location}</p>
                                    <div className="flex items-center text-white/70 text-sm mt-1">
                                      <Users className="h-4 w-4 mr-1" />
                                      <span>Capacity: {room.capacity}</span>
                                    </div>
                                  </div>
                                  <div className="flex gap-2">
                                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-white/70">
                                      <Eye className="h-4 w-4" />
                                    </Button>
                                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-white/70">
                                      <Edit className="h-4 w-4" />
                                    </Button>
                                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-red-400">
                                      <Trash className="h-4 w-4" />
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            ))}

                            <div className="text-center mt-6">
                              <Button
                                variant="outline"
                                className="border-white/10 text-white hover:bg-white/10"
                                asChild
                              >
                                <Link href="/manage-rooms">
                                  View All Rooms <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                              </Button>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="bookings">
                    <Card className="bg-[#0d2240]/70 border-white/10 text-white">
                      <CardHeader>
                        <CardTitle>Recent Bookings</CardTitle>
                        <CardDescription className="text-white/70">View the most recent room bookings</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {recentBookings.map((booking) => (
                            <div
                              key={booking.id}
                              className="p-4 border border-white/10 rounded-lg hover:bg-[#0a1629]/30 transition-colors"
                            >
                              <div className="flex justify-between items-start">
                                <div>
                                  <h4 className="font-semibold">{booking.roomName}</h4>
                                  <p className="text-white/70 text-sm">Booked by: {booking.studentName}</p>
                                  <div className="flex items-center text-white/70 text-sm mt-1">
                                    <Calendar className="h-4 w-4 mr-1" />
                                    <span>{booking.date}</span>
                                    <Clock className="h-4 w-4 ml-3 mr-1" />
                                    <span>{booking.time}</span>
                                  </div>
                                </div>
                                <div className="flex gap-2">
                                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-white/70">
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          ))}

                          <div className="text-center mt-6">
                            <Button variant="outline" className="border-white/10 text-white hover:bg-white/10" asChild>
                              <Link href="/bookings-admin">
                                View All Bookings <ArrowRight className="ml-2 h-4 w-4" />
                              </Link>
                            </Button>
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
                        <Link href="/create-room">
                          <Plus className="mr-2 h-4 w-4" /> Create New Room
                        </Link>
                      </Button>
                      <Button className="w-full bg-[#0d2240] hover:bg-[#0a1629] text-white justify-start" asChild>
                        <Link href="/manage-rooms">
                          <Building className="mr-2 h-4 w-4" /> Manage Rooms
                        </Link>
                      </Button>
                      <Button className="w-full bg-[#0d2240] hover:bg-[#0a1629] text-white justify-start" asChild>
                        <Link href="/bookings-admin">
                          <Calendar className="mr-2 h-4 w-4" /> View Bookings
                        </Link>
                      </Button>
                      <Button className="w-full bg-[#0d2240] hover:bg-[#0a1629] text-white justify-start" asChild>
                        <Link href="/reports">
                          <LayoutDashboard className="mr-2 h-4 w-4" /> Generate Reports
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-[#0d2240]/70 border-white/10 text-white">
                  <CardHeader>
                    <CardTitle>System Status</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-white/70">System</span>
                        <span className="text-green-400 flex items-center">
                          <span className="h-2 w-2 bg-green-400 rounded-full mr-2"></span>
                          Operational
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-white/70">Booking Engine</span>
                        <span className="text-green-400 flex items-center">
                          <span className="h-2 w-2 bg-green-400 rounded-full mr-2"></span>
                          Operational
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-white/70">Database</span>
                        <span className="text-green-400 flex items-center">
                          <span className="h-2 w-2 bg-green-400 rounded-full mr-2"></span>
                          Operational
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-white/70">API</span>
                        <span className="text-yellow-400 flex items-center">
                          <span className="h-2 w-2 bg-yellow-400 rounded-full mr-2"></span>
                          Degraded
                        </span>
                      </div>
                      <div className="pt-2 text-xs text-white/50 border-t border-white/10 mt-2">
                        Last updated: {new Date().toLocaleString()}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </AuthGuard>
  )
}
