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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/contexts/auth-context"
import { createGroupBooking } from "@/lib/data"
import { toDateKey } from "@/lib/booking-rules"
import { Users, Plus, X, Mail } from "lucide-react"
import type { Participant } from "@/lib/types"

interface GroupBookingDialogProps {
  roomId: string
  roomName: string
  date: Date
  timeSlot: string
  onBookingComplete: () => void
}

export function GroupBookingDialog({ roomId, roomName, date, timeSlot, onBookingComplete }: GroupBookingDialogProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [participants, setParticipants] = useState<{ email: string; name: string }[]>([{ email: "", name: "" }])
  const { toast } = useToast()
  const { user } = useAuth()

  const handleAddParticipant = () => {
    setParticipants([...participants, { email: "", name: "" }])
  }

  const handleRemoveParticipant = (index: number) => {
    const newParticipants = [...participants]
    newParticipants.splice(index, 1)
    setParticipants(newParticipants)
  }

  const handleParticipantChange = (index: number, field: "email" | "name", value: string) => {
    const newParticipants = [...participants]
    newParticipants[index][field] = value
    setParticipants(newParticipants)
  }

  const handleCreateGroupBooking = async () => {
    if (!user) return

    // Validate participants
    const validParticipants = participants.filter((p) => p.email && p.name)
    if (validParticipants.length === 0) {
      toast({
        title: "No Valid Participants",
        description: "Please add at least one participant with name and email.",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)
    try {
      // Convert to Participant type
      const participantsList: Omit<Participant, "id" | "addedAt">[] = validParticipants.map((p) => ({
        userId: "", // This would be looked up in a real app
        name: p.name,
        email: p.email,
        status: "pending",
      }))

      await createGroupBooking(
        {
          userId: user.id,
          roomId,
          roomName,
          date: toDateKey(date),
          timeSlot,
          status: "confirmed",
          price: 0, // This would be calculated in a real app
          hostName: user.name,
          isGroupBooking: true,
        },
        participantsList,
      )

      toast({
        title: "Group Booking Created",
        description: `Your group booking for ${roomName} has been created and invitations sent.`,
      })
      setIsOpen(false)
      onBookingComplete()
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to create group booking. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white transition-all duration-200"
      >
        <Users className="mr-2 h-4 w-4" /> Group Booking
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[550px] bg-white dark:bg-[#0d2240] text-slate-900 dark:text-white border-slate-200 dark:border-slate-700">
          <DialogHeader>
            <DialogTitle className="text-xl">Create Group Booking</DialogTitle>
            <DialogDescription className="text-slate-500 dark:text-slate-400">
              Invite others to join your booking for {roomName}.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            <div className="bg-purple-50 dark:bg-purple-900/30 p-3 rounded-md">
              <h4 className="font-medium text-purple-800 dark:text-purple-300">Booking Details</h4>
              <p className="text-sm text-purple-700 dark:text-purple-200 mt-1">
                {roomName} • {date.toLocaleDateString()} • {timeSlot}
              </p>
            </div>

            <div>
              <h4 className="font-medium mb-2 flex items-center">
                <Users className="h-4 w-4 mr-1" /> Participants
              </h4>
              <div className="space-y-3">
                {participants.map((participant, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <div className="flex-1 space-y-1">
                      <Label htmlFor={`participant-name-${index}`} className="text-xs">
                        Name
                      </Label>
                      <Input
                        id={`participant-name-${index}`}
                        value={participant.name}
                        onChange={(e) => handleParticipantChange(index, "name", e.target.value)}
                        placeholder="Participant name"
                        className="h-9 bg-white dark:bg-slate-800"
                      />
                    </div>
                    <div className="flex-1 space-y-1">
                      <Label htmlFor={`participant-email-${index}`} className="text-xs">
                        Email
                      </Label>
                      <Input
                        id={`participant-email-${index}`}
                        value={participant.email}
                        onChange={(e) => handleParticipantChange(index, "email", e.target.value)}
                        placeholder="email@uow.edu.au"
                        className="h-9 bg-white dark:bg-slate-800"
                      />
                    </div>
                    {participants.length > 1 && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleRemoveParticipant(index)}
                        className="mt-5 h-9 w-9 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleAddParticipant}
                className="mt-3 border-dashed border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <Plus className="h-3.5 w-3.5 mr-1" /> Add Participant
              </Button>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/30 p-3 rounded-md flex items-start">
              <Mail className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 mr-2 flex-shrink-0" />
              <div>
                <h4 className="font-medium text-blue-800 dark:text-blue-300">Invitation Emails</h4>
                <p className="text-sm text-blue-700 dark:text-blue-200 mt-1">
                  Participants will receive an email invitation to join this booking. They can accept or decline.
                </p>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsOpen(false)}
              className="border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreateGroupBooking}
              className="bg-purple-600 hover:bg-purple-700 text-white"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Creating..." : "Create Group Booking"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
