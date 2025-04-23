"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/auth-context"
import { LoginRequiredModal } from "@/components/login-required-modal"
import { useToast } from "@/hooks/use-toast"
import { createBooking } from "@/lib/data"
import { useRouter } from "next/navigation"

interface BookRoomButtonProps {
  roomId: string
  className?: string
  children: React.ReactNode
}

export function BookRoomButton({ roomId, className, children }: BookRoomButtonProps) {
  const { isAuthenticated, user } = useAuth()
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [isBooking, setIsBooking] = useState(false)
  const { toast } = useToast()
  const router = useRouter()

  const handleBookRoom = async () => {
    if (!isAuthenticated) {
      setShowLoginModal(true)
      return
    }

    setIsBooking(true)
    try {
      // In a real app, we would collect more booking details
      // For demo, we'll create a booking with default values
      if (user) {
        await createBooking({
          userId: user.id,
          roomId: roomId,
          roomName: `Room ${roomId}`, // This would come from the room data
          date: new Date().toISOString().split("T")[0],
          timeSlot: "2:00 PM - 4:00 PM",
          status: "confirmed",
          price: 0,
        })

        toast({
          title: "Booking Confirmed",
          description: "Your room has been successfully booked.",
        })

        // Redirect to bookings page
        router.push("/bookings")
      }
    } catch (error) {
      toast({
        title: "Booking Failed",
        description: "There was an error booking the room. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsBooking(false)
    }
  }

  return (
    <>
      <Button className={className} onClick={handleBookRoom} disabled={isBooking}>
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
