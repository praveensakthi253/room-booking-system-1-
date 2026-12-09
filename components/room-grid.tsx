import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Room } from "@/lib/types"
import { Users, MapPin, Star } from "lucide-react"

interface RoomGridProps {
  rooms: Room[]
  isLoading: boolean
}

export function RoomGrid({ rooms, isLoading }: RoomGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, index) => (
          <Card key={index} className="bg-[#0d2240]/70 border-white/10 animate-pulse">
            <div className="h-48 bg-white/5 rounded-t-lg"></div>
            <CardContent className="pt-6">
              <div className="h-6 bg-white/5 rounded mb-2 w-3/4"></div>
              <div className="h-4 bg-white/5 rounded mb-4 w-1/2"></div>
              <div className="h-4 bg-white/5 rounded mb-2 w-full"></div>
              <div className="h-4 bg-white/5 rounded mb-2 w-full"></div>
              <div className="h-4 bg-white/5 rounded w-3/4"></div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <div className="h-10 bg-white/5 rounded w-1/3"></div>
              <div className="h-10 bg-white/5 rounded w-1/3"></div>
            </CardFooter>
          </Card>
        ))}
      </div>
    )
  }

  if (rooms.length === 0) {
    return (
      <div className="text-center py-12 bg-white/5 rounded-lg border border-white/10">
        <h3 className="text-white text-xl font-semibold mb-2">No rooms found</h3>
        <p className="text-white/70 mb-6">Try adjusting your search or filter criteria.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {rooms.map((room) => (
        <Card key={room.id} className="bg-[#0d2240]/70 border-white/10 text-white overflow-hidden">
          <div className="relative h-48 w-full">
            <Image src={room.image || "/images/room-1.jpg"} alt={room.name} fill className="object-cover" />
            {room.price > 0 && (
              <div className="absolute top-2 right-2 bg-blue-600 text-white px-2 py-1 rounded-md text-sm font-medium">
                ${room.price}/hr
              </div>
            )}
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
            <p className="text-white/70 text-sm line-clamp-3">{room.description}</p>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="outline" className="border-white/10 text-white hover:bg-white/10" asChild>
              <Link href={`/room/${room.id}`}>View Details</Link>
            </Button>
            {/* Booking needs a date and time slot, which are chosen on the room page */}
            <Button className="bg-blue-600 hover:bg-blue-700 text-white" asChild>
              <Link href={`/room/${room.id}`}>{room.available ? "Book Now" : "Join Waitlist"}</Link>
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
