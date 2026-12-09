"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { format } from "date-fns"
import { CalendarIcon, Search, Filter } from "lucide-react"

interface SearchFiltersProps {
  searchQuery: string
  setSearchQuery: (query: string) => void
  capacity: number | null
  setCapacity: (capacity: number | null) => void
  roomType: string | null
  setRoomType: (type: string | null) => void
  date: Date | null
  setDate: (date: Date | null) => void
}

export function SearchFilters({
  searchQuery,
  setSearchQuery,
  capacity,
  setCapacity,
  roomType,
  setRoomType,
  date,
  setDate,
}: SearchFiltersProps) {
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)

  const handleReset = () => {
    setSearchQuery("")
    setCapacity(null)
    setRoomType(null)
    setDate(null)
  }

  return (
    <div className="bg-[#0d2240]/70 rounded-lg border border-white/10 p-4">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" />
          <Input
            type="text"
            placeholder="Search rooms by name, location, or features..."
            className="pl-10 bg-[#0a1629] border-white/10 text-white"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button
          variant="outline"
          className="border-white/10 text-white hover:bg-white/10 md:w-auto"
          onClick={() => setIsFiltersOpen(!isFiltersOpen)}
        >
          <Filter className="mr-2 h-4 w-4" />
          Filters
        </Button>
      </div>

      {isFiltersOpen && (
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="capacity" className="text-white">
              Capacity
            </Label>
            <Select
              value={capacity?.toString() || ""}
              onValueChange={(value) => setCapacity(value ? Number(value) : null)}
            >
              <SelectTrigger className="bg-[#0a1629] border-white/10 text-white">
                <SelectValue placeholder="Any capacity" />
              </SelectTrigger>
              <SelectContent className="bg-[#0a1629] border-white/10 text-white">
                <SelectItem value="any">Any capacity</SelectItem>
                <SelectItem value="1">1 person</SelectItem>
                <SelectItem value="2">2+ people</SelectItem>
                <SelectItem value="4">4+ people</SelectItem>
                <SelectItem value="8">8+ people</SelectItem>
                <SelectItem value="12">12+ people</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="type" className="text-white">
              Room Type
            </Label>
            <Select value={roomType || ""} onValueChange={(value) => setRoomType(value || null)}>
              <SelectTrigger className="bg-[#0a1629] border-white/10 text-white">
                <SelectValue placeholder="Any type" />
              </SelectTrigger>
              <SelectContent className="bg-[#0a1629] border-white/10 text-white">
                <SelectItem value="any">Any type</SelectItem>
                <SelectItem value="individual">Individual</SelectItem>
                <SelectItem value="group">Group</SelectItem>
                <SelectItem value="conference">Conference</SelectItem>
                <SelectItem value="specialized">Specialized</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="date" className="text-white">
              Date
            </Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left font-normal bg-[#0a1629] border-white/10 text-white hover:bg-white/10"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 bg-[#0a1629] border-white/10">
                <Calendar
                  mode="single"
                  selected={date || undefined}
                  onSelect={(d) => setDate(d ?? null)}
                  autoFocus
                  className="bg-[#0a1629]"
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="md:col-span-3 flex justify-end">
            <Button
              variant="outline"
              className="border-white/10 text-white hover:bg-white/10 mr-2"
              onClick={handleReset}
            >
              Reset
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">Apply Filters</Button>
          </div>
        </div>
      )}
    </div>
  )
}
