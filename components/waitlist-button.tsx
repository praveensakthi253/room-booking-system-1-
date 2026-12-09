"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/contexts/auth-context"
import { joinWaitlist } from "@/lib/data"
import { toDateKey } from "@/lib/booking-rules"
import { AlertCircle, Clock } from "lucide-react"

interface WaitlistButtonProps {
  roomId: string
  roomName: string
  date: Date
  timeSlot: string
  className?: string
}

export function WaitlistButton({ roomId, roomName, date, timeSlot, className }: WaitlistButtonProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()
  const { user, isAuthenticated } = useAuth()

  const handleJoinWaitlist = async () => {
    if (!isAuthenticated || !user) {
      toast({
        title: "Login Required",
        description: "Please log in to join the waitlist.",
        variant: "destructive",
      })
      return
    }

    setIsDialogOpen(true)
  }

  const handleConfirmWaitlist = async () => {
    if (!user) return

    setIsSubmitting(true)
    try {
      await joinWaitlist(roomId, {
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        date: toDateKey(date),
        timeSlot,
      })

      toast({
        title: "Added to Waitlist",
        description: `You've been added to the waitlist for ${roomName}. We'll notify you when it becomes available.`,
      })
      setIsDialogOpen(false)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to join waitlist. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <Button
        variant="outline"
        className={`border-white/10 text-white hover:bg-white/10 transition-all duration-200 ${className}`}
        onClick={handleJoinWaitlist}
      >
        <Clock className="mr-2 h-4 w-4" /> Join Waitlist
      </Button>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px] bg-white dark:bg-[#0d2240] text-slate-900 dark:text-white border-slate-200 dark:border-slate-700">
          <DialogHeader>
            <DialogTitle className="text-xl">Join Waitlist</DialogTitle>
            <DialogDescription className="text-slate-500 dark:text-slate-400">
              You'll be notified when this room becomes available.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="bg-blue-50 dark:bg-blue-900/30 p-3 rounded-md flex items-start">
              <AlertCircle className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 mr-2 flex-shrink-0" />
              <div>
                <h4 className="font-medium text-blue-800 dark:text-blue-300">Waitlist Information</h4>
                <p className="text-sm text-blue-700 dark:text-blue-200 mt-1">
                  You're joining the waitlist for <strong>{roomName}</strong> on{" "}
                  <strong>{date.toLocaleDateString()}</strong> during <strong>{timeSlot}</strong>.
                </p>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsDialogOpen(false)}
              className="border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirmWaitlist}
              className="bg-blue-600 hover:bg-blue-700 text-white"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Processing..." : "Join Waitlist"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
