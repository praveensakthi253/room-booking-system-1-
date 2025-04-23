"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { ParticlesBackground } from "@/components/particles-background"
import { SearchFilters } from "@/components/search-filters"
import { RoomGrid } from "@/components/room-grid"
import { CalendarView } from "@/components/calendar-view"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, Grid } from "lucide-react"
import { getAllRooms } from "@/lib/data"
import type { Room } from "@/lib/types"
import { PageTitle } from "@/components/page-title"

export default function BookPage() {
  const searchParams = useSearchParams()
  const [rooms, setRooms] = useState<Room[]>([])
  const [filteredRooms, setFilteredRooms] = useState<Room[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [viewMode, setViewMode] = useState<"grid" | "calendar">("grid")

  // Filter states
  const [searchQuery, setSearchQuery] = useState("")
  const [capacity, setCapacity] = useState<number | null>(null)
  const [roomType, setRoomType] = useState<string | null>(null)
  const [date, setDate] = useState<Date | null>(null)

  useEffect(() => {
    const fetchRooms = async () => {
      setIsLoading(true)
      try {
        const allRooms = await getAllRooms()
        setRooms(allRooms)
        setFilteredRooms(allRooms)
      } catch (error) {
        console.error("Error fetching rooms:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchRooms()

    // Check for query params
    const queryDate = searchParams.get("date")
    const queryCapacity = searchParams.get("capacity")
    const queryType = searchParams.get("type")

    if (queryDate) {
      setDate(new Date(queryDate))
    }

    if (queryCapacity) {
      setCapacity(Number.parseInt(queryCapacity))
    }

    if (queryType) {
      setRoomType(queryType)
    }
  }, [searchParams])

  // Apply filters when filter states change
  useEffect(() => {
    let results = [...rooms]

    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      results = results.filter(
        (room) =>
          room.name.toLowerCase().includes(query) ||
          room.location.toLowerCase().includes(query) ||
          room.description.toLowerCase().includes(query),
      )
    }

    if (capacity) {
      results = results.filter((room) => room.capacity >= capacity)
    }

    if (roomType) {
      results = results.filter((room) => room.type === roomType)
    }

    // Date filtering would require checking availability data
    // This is a simplified version

    setFilteredRooms(results)
  }, [rooms, searchQuery, capacity, roomType, date])

  return (
    <div className="relative min-h-screen">
      <ParticlesBackground />

      <main className="relative pt-24 pb-16">
        <div className="container mx-auto px-4">
          <PageTitle title="Book a Room" description="Find and book the perfect space for your needs" />

          <SearchFilters
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            capacity={capacity}
            setCapacity={setCapacity}
            roomType={roomType}
            setRoomType={setRoomType}
            date={date}
            setDate={setDate}
          />

          <div className="mt-8 mb-6 flex justify-between items-center">
            <p className="text-white/80">
              {filteredRooms.length} {filteredRooms.length === 1 ? "room" : "rooms"} found
            </p>

            <Tabs
              defaultValue="grid"
              className="w-auto"
              onValueChange={(value) => setViewMode(value as "grid" | "calendar")}
            >
              <TabsList className="bg-[#0d2240]">
                <TabsTrigger value="grid" className="data-[state=active]:bg-blue-600">
                  <Grid className="h-4 w-4 mr-2" />
                  Grid View
                </TabsTrigger>
                <TabsTrigger value="calendar" className="data-[state=active]:bg-blue-600">
                  <Calendar className="h-4 w-4 mr-2" />
                  Calendar View
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {viewMode === "grid" ? (
            <RoomGrid rooms={filteredRooms} isLoading={isLoading} />
          ) : (
            <CalendarView rooms={filteredRooms} selectedDate={date || new Date()} />
          )}
        </div>
      </main>
    </div>
  )
}
