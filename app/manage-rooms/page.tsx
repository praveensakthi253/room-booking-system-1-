"use client"

import { useState, useEffect } from "react"
import { AuthGuard } from "@/components/auth-guard"
import Image from "next/image"
import { ParticlesBackground } from "@/components/particles-background"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { getAllRooms } from "@/lib/data"
import type { Room } from "@/lib/types"
import { Search, Filter, Plus, Edit, Trash, Eye, Users, MapPin, Star } from "lucide-react"
import Link from "next/link"

export default function ManageRoomsPage() {
  const [rooms, setRooms] = useState<Room[]>([])
  const [searchQuery, setSearchQuery] = useState("")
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

  // Filter rooms based on search query
  const filteredRooms = rooms.filter(
    (room) =>
      room.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      room.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      room.type.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <AuthGuard requiredRole="staff" requiredPermission="manage_rooms">
      <div className="relative min-h-screen">
        <ParticlesBackground />

        <main className="relative pt-24 pb-16">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold text-white">Manage Rooms</h1>
                <p className="text-white/70 mt-1">Create, edit, and manage all rooms</p>
              </div>
              <div className="mt-4 md:mt-0">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white" asChild>
                  <Link href="/create-room">
                    <Plus className="mr-2 h-4 w-4" />
                    Create Room
                  </Link>
                </Button>
              </div>
            </div>

            <Card className="bg-[#0d2240]/70 border-white/10 text-white mb-8">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" />
                    <Input
                      type="text"
                      placeholder="Search rooms by name, location, or type..."
                      className="pl-10 bg-[#0a1629] border-white/10 text-white"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Button variant="outline" className="border-white/10 text-white hover:bg-white/10 md:w-auto">
                    <Filter className="mr-2 h-4 w-4" />
                    Filters
                  </Button>
                </div>
              </CardContent>
            </Card>

            {isLoading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
                <p className="text-white/70 mt-4">Loading rooms...</p>
              </div>
            ) : filteredRooms.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredRooms.map((room) => (
                  <Card key={room.id} className="bg-[#0d2240]/70 border-white/10 text-white overflow-hidden">
                    <div className="relative h-48 w-full">
                      <Image src={room.image || "/images/room-1.jpg"} alt={room.name} fill className="object-cover" />
                      {room.price > 0 && (
                        <div className="absolute top-2 right-2 bg-blue-600 text-white px-2 py-1 rounded-md text-sm font-medium">
                          ${room.price}/hr
                        </div>
                      )}
                      <div className="absolute top-2 left-2 flex gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 bg-black/50 text-white hover:bg-black/70"
                          asChild
                        >
                          <Link href={`/room/${room.id}`}>
                            <Eye className="h-4 w-4" />
                          </Link>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 bg-black/50 text-white hover:bg-black/70"
                          asChild
                        >
                          <Link href={`/edit-room/${room.id}`}>
                            <Edit className="h-4 w-4" />
                          </Link>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 bg-black/50 text-red-400 hover:bg-black/70"
                        >
                          <Trash className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <CardContent className="pt-6">
                      <h3 className="text-lg font-semibold mb-2">{room.name}</h3>
                      <div className="flex items-center gap-4 mb-2 text-sm text-white/70">
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          <span>{room.location}</span>
                        </div>
                        <div className="flex items-center">
                          <Users className="h-4 w-4 mr-1" />
                          <span>{room.capacity}</span>
                        </div>
                        {room.rating && (
                          <div className="flex items-center text-yellow-400">
                            <Star className="h-4 w-4 mr-1 fill-current" />
                            <span>{room.rating}</span>
                          </div>
                        )}
                      </div>
                      <div className="flex justify-between items-center mt-4">
                        <div className="text-sm text-white/70">
                          <span className="capitalize">{room.type}</span> Room
                        </div>
                        <div className="flex items-center">
                          <span
                            className={`h-2 w-2 rounded-full ${room.available ? "bg-green-400" : "bg-red-400"} mr-2`}
                          ></span>
                          <span className="text-sm">{room.available ? "Available" : "Unavailable"}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-white/5 rounded-lg border border-white/10">
                <h3 className="text-white text-xl font-semibold mb-2">No rooms found</h3>
                <p className="text-white/70 mb-6">Try adjusting your search criteria or create a new room.</p>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white" asChild>
                  <Link href="/create-room">
                    <Plus className="mr-2 h-4 w-4" />
                    Create Room
                  </Link>
                </Button>
              </div>
            )}
          </div>
        </main>
      </div>
    </AuthGuard>
  )
}
