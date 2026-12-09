"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/auth-context"
import { LoginRequiredModal } from "@/components/login-required-modal"
import { useToast } from "@/hooks/use-toast"
import { createBooking } from "@/lib/data"
import { toDateKey } from "@/lib/booking-rules"

interface BookRoomButtonProps {
  roomId: string
  roomName: string
  date: Date
  timeSlot: string | null
  className?: string
  disabled?: boolean
  onBookingComplete?: () => void
  children: React.ReactNode
}

export function BookRoomButton({
  roomId,
  roomName,
  date,
  timeSlot,
  className,
  disabled = false,
  onBookingComplete,
  children,
}: BookRoomButtonProps) {
  const { isAuthenticated, user } = useAuth()
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [isBooking, setIsBooking] = useState(false)
  const { toast } = useToast()

  const handleBookRoom = async () => {
    if (!isAuthenticated || !user) {
      setShowLoginModal(true)
      return
    }
    if (!timeSlot) {
      toast({ title: "Choose a time slot", description: "Pick a time slot before booking.", variant: "destructive" })
      return
    }

    setIsBooking(true)
    try {
      // The data layer sets the room name and price from the room record
      await createBooking({
        userId: user.id,
        roomId,
        roomName,
        date: toDateKey(date),
        timeSlot,
        status: "confirmed",
        price: 0,
      })

      toast({
        title: "Booking Confirmed",
        description: `${roomName} is booked for ${timeSlot}.`,
      })
      onBookingComplete?.()
    } catch (error) {
      toast({
        title: "Booking Failed",
        description: error instanceof Error ? error.message : "Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsBooking(false)
    }
  }

  return (
    <>
      <Button className={className} onClick={handleBookRoom} disabled={disabled || isBooking}>
        {isBooking ? (
          <>
            <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></div>
            Booking...
          </>
        ) : (
          children
        )}
      </Button>

      {showLoginModal && (
        <LoginRequiredModal onClose={() => setShowLoginModal(false)} redirectPath={`/room/${roomId}`} />
      )}
    </>
  )
}
