"use client"

import { useState, useEffect } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { ParticlesBackground } from "@/components/particles-background"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Calendar, Clock, Search, Filter, User, Building, CheckCircle, XCircle, Eye } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function BookingsAdminPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("all")
  const [isLoading, setIsLoading] = useState(true)

  // Mock bookings data
  const [bookings, setBookings] = useState([
    {
      id: "b1",
      studentName: "Alex Johnson",
      studentId: "S12345678",
      roomName: "Collaborative Study Room 101",
      roomId: "room1",
      date: "2023-05-20",
      time: "10:00 AM - 12:00 PM",
      status: "confirmed",
    },
    {
      id: "b2",
      studentName: "Sarah Williams",
      studentId: "S23456789",
      roomName: "Media Lab 305",
      roomId: "room3",
      date: "2023-05-20",
      time: "2:00 PM - 4:00 PM",
      status: "confirmed",
    },
    {
      id: "b3",
      studentName: "Michael Brown",
      studentId: "S34567890",
      roomName: "Quiet Study Room 202",
      roomId: "room2",
      date: "2023-05-21",
      time: "9:00 AM - 10:00 AM",
      status: "completed",
    },
    {
      id: "b4",
      studentName: "Emily Davis",
      studentId: "S45678901",
      roomName: "Conference Room A",
      roomId: "room4",
      date: "2023-05-21",
      time: "1:00 PM - 3:00 PM",
      status: "cancelled",
    },
    {
      id: "b5",
      studentName: "David Wilson",
      studentId: "S56789012",
      roomName: "Group Study Pod 103",
      roomId: "room5",
      date: "2023-05-22",
      time: "11:00 AM - 1:00 PM",
      status: "confirmed",
    },
    {
      id: "b6",
      studentName: "Jessica Taylor",
      studentId: "S67890123",
      roomName: "Research Lab 401",
      roomId: "room6",
      date: "2023-05-22",
      time: "3:00 PM - 5:00 PM",
      status: "confirmed",
    },
  ])

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  // Filter bookings based on search query and active tab
  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.roomName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.studentId.toLowerCase().includes(searchQuery.toLowerCase())

    if (activeTab === "all") return matchesSearch
    return matchesSearch && booking.status === activeTab
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "confirmed":
        return (
          <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
            <CheckCircle className="h-3 w-3 mr-1" /> Confirmed
          </Badge>
        )
      case "cancelled":
        return (
          <Badge className="bg-red-500/20 text-red-400 border-red-500/30">
            <XCircle className="h-3 w-3 mr-1" /> Cancelled
          </Badge>
        )
      case "completed":
        return (
          <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
            <CheckCircle className="h-3 w-3 mr-1" /> Completed
          </Badge>
        )
      default:
        return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Pending</Badge>
    }
  }

  return (
    <AuthGuard requiredRole="staff" requiredPermission="view_all_bookings">
      <div className="relative min-h-screen">
        <ParticlesBackground />

        <main className="relative pt-24 pb-16">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold text-white">All Bookings</h1>
                <p className="text-white/70 mt-1">Manage and view all room bookings</p>
              </div>
              <div className="mt-4 md:mt-0">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">Export Data</Button>
              </div>
            </div>

            <Card className="bg-[#0d2240]/70 border-white/10 text-white mb-8">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" />
                    <Input
                      type="text"
                      placeholder="Search by student name, ID, or room..."
                      className="pl-10 bg-[#0a1629] border-white/10 text-white"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Button variant="outline" className="border-white/10 text-white hover:bg-white/10 md:w-auto">
                    <Filter className="mr-2 h-4 w-4" />
                    Advanced Filters
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Tabs defaultValue="all" className="w-full" onValueChange={setActiveTab}>
              <TabsList className="bg-[#0d2240] w-full max-w-md mx-auto mb-8">
                <TabsTrigger value="all" className="flex-1 data-[state=active]:bg-blue-600">
                  All Bookings
                </TabsTrigger>
                <TabsTrigger value="confirmed" className="flex-1 data-[state=active]:bg-blue-600">
                  Confirmed
                </TabsTrigger>
                <TabsTrigger value="cancelled" className="flex-1 data-[state=active]:bg-blue-600">
                  Cancelled
                </TabsTrigger>
                <TabsTrigger value="completed" className="flex-1 data-[state=active]:bg-blue-600">
                  Completed
                </TabsTrigger>
              </TabsList>

              {isLoading ? (
                <div className="text-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
                  <p className="text-white/70 mt-4">Loading bookings...</p>
                </div>
              ) : filteredBookings.length > 0 ? (
                <Card className="bg-[#0d2240]/70 border-white/10 text-white">
                  <CardHeader>
                    <CardTitle>Booking Records</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse">
                        <thead>
                          <tr className="border-b border-white/10">
                            <th className="text-left py-3 px-4">Booking ID</th>
                            <th className="text-left py-3 px-4">Student</th>
                            <th className="text-left py-3 px-4">Room</th>
                            <th className="text-left py-3 px-4">Date & Time</th>
                            <th className="text-left py-3 px-4">Status</th>
                            <th className="text-right py-3 px-4">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredBookings.map((booking) => (
                            <tr key={booking.id} className="border-b border-white/10 hover:bg-white/5">
                              <td className="py-3 px-4">{booking.id}</td>
                              <td className="py-3 px-4">
                                <div className="flex items-center">
                                  <div className="h-8 w-8 rounded-full bg-blue-900/50 flex items-center justify-center mr-2">
                                    <User className="h-4 w-4 text-blue-400" />
                                  </div>
                                  <div>
                                    <div className="font-medium">{booking.studentName}</div>
                                    <div className="text-white/70 text-xs">{booking.studentId}</div>
                                  </div>
                                </div>
                              </td>
                              <td className="py-3 px-4">
                                <div className="flex items-center">
                                  <div className="h-8 w-8 rounded-full bg-blue-900/50 flex items-center justify-center mr-2">
                                    <Building className="h-4 w-4 text-blue-400" />
                                  </div>
                                  <div>
                                    <div className="font-medium">{booking.roomName}</div>
                                    <div className="text-white/70 text-xs">ID: {booking.roomId}</div>
                                  </div>
                                </div>
                              </td>
                              <td className="py-3 px-4">
                                <div className="flex items-center">
                                  <Calendar className="h-4 w-4 text-white/70 mr-1" />
                                  <span className="mr-2">{booking.date}</span>
                                  <Clock className="h-4 w-4 text-white/70 mr-1" />
                                  <span>{booking.time}</span>
                                </div>
                              </td>
                              <td className="py-3 px-4">{getStatusBadge(booking.status)}</td>
                              <td className="py-3 px-4 text-right">
                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-white/70 mr-1">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                {booking.status === "confirmed" && (
                                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-red-400">
                                    <XCircle className="h-4 w-4" />
                                  </Button>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <div className="text-center py-12 bg-white/5 rounded-lg border border-white/10">
                  <h3 className="text-white text-xl font-semibold mb-2">No bookings found</h3>
                  <p className="text-white/70 mb-6">Try adjusting your search criteria.</p>
                </div>
              )}
            </Tabs>
          </div>
        </main>
      </div>
    </AuthGuard>
  )
}
