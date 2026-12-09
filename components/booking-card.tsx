"use client"

import { format, parseISO } from "date-fns"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Booking } from "@/lib/types"
import { Calendar, Clock, MapPin, CheckCircle, XCircle, AlertCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { cancelBooking } from "@/lib/data"
import { useAuth } from "@/contexts/auth-context"
import { useState } from "react"

interface BookingCardProps {
  booking: Booking
  isPast?: boolean
  compact?: boolean
}

export function BookingCard({ booking, isPast = false, compact = false }: BookingCardProps) {
  const { toast } = useToast()
  const { user } = useAuth()
  const [status, setStatus] = useState<Booking["status"]>(booking.status)

  const handleCancelBooking = async () => {
    if (!user) return
    if (confirm("Are you sure you want to cancel this booking?")) {
      try {
        await cancelBooking(booking.id, user)
        setStatus("cancelled")
        toast({
          title: "Booking Cancelled",
          description: "Your booking has been successfully cancelled.",
        })
      } catch (error) {
        toast({
          title: "Error",
          description: error instanceof Error ? error.message : "Failed to cancel booking. Please try again.",
          variant: "destructive",
        })
      }
    }
  }

  const getStatusIcon = () => {
    switch (status) {
      case "confirmed":
        return <CheckCircle className="h-4 w-4 text-green-400" />
      case "cancelled":
        return <XCircle className="h-4 w-4 text-red-400" />
      case "completed":
        return <CheckCircle className="h-4 w-4 text-blue-400" />
      default:
        return <AlertCircle className="h-4 w-4 text-yellow-400" />
    }
  }

  const getStatusColor = () => {
    switch (status) {
      case "confirmed":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "cancelled":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      case "completed":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30"
      default:
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
    }
  }

  if (compact) {
    return (
      <div className="p-4 border border-white/10 rounded-lg hover:bg-[#0a1629]/30 transition-colors">
        <div className="flex justify-between items-start">
          <div>
            <h4 className="font-semibold">{booking.roomName}</h4>
            <div className="flex items-center text-white/70 text-sm mt-1">
              <Calendar className="h-4 w-4 mr-1" />
              <span>{format(parseISO(booking.date), "MMMM d, yyyy")}</span>
            </div>
            <div className="flex items-center text-white/70 text-sm mt-1">
              <Clock className="h-4 w-4 mr-1" />
              <span>{booking.timeSlot}</span>
            </div>
          </div>
          <Badge className={getStatusColor()}>
            <span className="flex items-center">
              {getStatusIcon()}
              <span className="ml-1">{status.charAt(0).toUpperCase() + status.slice(1)}</span>
            </span>
          </Badge>
        </div>
      </div>
    )
  }

  return (
    <Card className="bg-[#0d2240]/70 border-white/10 text-white">
      <CardContent className="pt-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-lg font-semibold">{booking.roomName}</h3>
          <Badge className={getStatusColor()}>
            <span className="flex items-center">
              {getStatusIcon()}
              <span className="ml-1">{status.charAt(0).toUpperCase() + status.slice(1)}</span>
            </span>
          </Badge>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-white/70">
            <Calendar className="h-4 w-4 mr-2" />
            <span>{format(parseISO(booking.date), "MMMM d, yyyy")}</span>
          </div>
          <div className="flex items-center text-white/70">
            <Clock className="h-4 w-4 mr-2" />
            <span>{booking.timeSlot}</span>
          </div>
          <div className="flex items-center text-white/70">
            <MapPin className="h-4 w-4 mr-2" />
            <span>Room ID: {booking.roomId}</span>
          </div>
        </div>

        {booking.price > 0 && (
          <div className="bg-white/5 p-2 rounded-md text-center mb-4">
            <span className="text-sm text-white/70">Booking Fee:</span>
            <span className="text-white font-medium ml-2">${booking.price}</span>
          </div>
        )}
      </CardContent>
      <CardFooter>
        {!isPast && status === "confirmed" && (
          <Button
            variant="outline"
            className="w-full border-white/10 text-white hover:bg-white/10"
            onClick={handleCancelBooking}
          >
            <XCircle className="mr-2 h-4 w-4" /> Cancel Booking
          </Button>
        )}
        {isPast && status === "completed" && (
          <Button variant="outline" className="w-full border-white/10 text-white hover:bg-white/10">
            Book Again
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}
