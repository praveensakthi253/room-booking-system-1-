"use client"

import { useState } from "react"
import { format, addDays, startOfWeek, isSameDay } from "date-fns"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import type { Room } from "@/lib/types"

interface CalendarViewProps {
  rooms: Room[]
  selectedDate: Date
}

export function CalendarView({ rooms, selectedDate }: CalendarViewProps) {
  const [currentWeekStart, setCurrentWeekStart] = useState(startOfWeek(selectedDate, { weekStartsOn: 1 }))

  const nextWeek = () => {
    setCurrentWeekStart(addDays(currentWeekStart, 7))
  }

  const prevWeek = () => {
    setCurrentWeekStart(addDays(currentWeekStart, -7))
  }

  // Generate array of 7 days starting from currentWeekStart
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(currentWeekStart, i))

  // Time slots
  const timeSlots = [
    "8:00 AM",
    "9:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "1:00 PM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
    "5:00 PM",
    "6:00 PM",
    "7:00 PM",
    "8:00 PM",
    "9:00 PM",
  ]

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <Button variant="outline" className="border-white/10 text-white hover:bg-white/10" onClick={prevWeek}>
          <ChevronLeft className="h-4 w-4 mr-2" /> Previous Week
        </Button>
        <h3 className="text-white font-medium">
          {format(currentWeekStart, "MMMM d")} - {format(addDays(currentWeekStart, 6), "MMMM d, yyyy")}
        </h3>
        <Button variant="outline" className="border-white/10 text-white hover:bg-white/10" onClick={nextWeek}>
          Next Week <ChevronRight className="h-4 w-4 ml-2" />
        </Button>
      </div>

      <Card className="bg-[#0d2240]/70 border-white/10 text-white overflow-hidden">
        <CardHeader>
          <CardTitle>Room Availability Calendar</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="p-3 border-b border-r border-white/10 bg-[#0a1629] min-w-[100px]">Time</th>
                  {weekDays.map((day) => (
                    <th
                      key={day.toString()}
                      className={`p-3 border-b border-r border-white/10 min-w-[120px] ${
                        isSameDay(day, selectedDate) ? "bg-blue-900/30" : "bg-[#0a1629]"
                      }`}
                    >
                      <div className="font-medium">{format(day, "EEE")}</div>
                      <div className="text-sm text-white/70">{format(day, "MMM d")}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {timeSlots.map((time, timeIndex) => (
                  <tr key={time} className={timeIndex % 2 === 0 ? "bg-white/5" : ""}>
                    <td className="p-3 border-r border-white/10 font-medium">{time}</td>
                    {weekDays.map((day) => (
                      <td key={day.toString()} className="p-3 border-r border-white/10 text-center">
                        {/* Randomly show some rooms as available or booked for demo purposes */}
                        {Math.random() > 0.7 ? (
                          <div className="text-green-400 text-sm">Available</div>
                        ) : (
                          <div className="text-red-400 text-sm">Booked</div>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
