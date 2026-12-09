import type { Booking, Room } from "./types"

/** Minutes since midnight for the start and end of a slot such as "9:00 AM - 11:00 AM". */
export type SlotRange = { start: number; end: number }

export const MAX_BOOKING_MINUTES = 4 * 60

const TIME_PATTERN = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i

function parseTime(value: string): number {
  const match = TIME_PATTERN.exec(value.trim())
  if (!match) throw new Error(`Invalid time: "${value}"`)
  let hours = Number(match[1])
  const minutes = Number(match[2])
  if (hours < 1 || hours > 12 || minutes > 59) throw new Error(`Invalid time: "${value}"`)
  const pm = match[3].toUpperCase() === "PM"
  if (hours === 12) hours = 0
  return (hours + (pm ? 12 : 0)) * 60 + minutes
}

export function parseTimeSlot(slot: string): SlotRange {
  const parts = slot.split("-")
  if (parts.length !== 2) throw new Error(`Invalid time slot: "${slot}"`)
  const start = parseTime(parts[0])
  const end = parseTime(parts[1])
  if (end <= start) throw new Error(`Time slot must end after it starts: "${slot}"`)
  return { start, end }
}

export function slotsOverlap(a: SlotRange, b: SlotRange): boolean {
  return a.start < b.end && b.start < a.end
}

/**
 * Calendar date in the user's local time zone, as YYYY-MM-DD.
 * Date.toISOString() uses UTC, which shifts the date for users east of UTC
 * (for example, a 7 am booking in Singapore would land on the previous day).
 */
export function toDateKey(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, "0")
  const d = String(date.getDate()).padStart(2, "0")
  return `${y}-${m}-${d}`
}

function dateKeyToLocalDate(dateKey: string, minutes: number): Date {
  const [y, m, d] = dateKey.split("-").map(Number)
  return new Date(y, m - 1, d, Math.floor(minutes / 60), minutes % 60)
}

export type BookingRequest = {
  room: Room
  date: string // YYYY-MM-DD
  timeSlot: string
  partySize: number
}

/**
 * Checks a booking request against the room and existing bookings.
 * Returns a user-facing reason when the booking is not allowed, or null when it is.
 */
export function validateBooking(request: BookingRequest, existing: Booking[], now: Date = new Date()): string | null {
  const { room, date, timeSlot, partySize } = request

  if (!room.available) return "This room is not open for bookings. Join the waitlist instead."
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return "Choose a valid date."

  let slot: SlotRange
  try {
    slot = parseTimeSlot(timeSlot)
  } catch {
    return "Choose a valid time slot."
  }

  if (slot.end - slot.start > MAX_BOOKING_MINUTES) return "Bookings are limited to 4 hours."
  if (dateKeyToLocalDate(date, slot.start) <= now) return "This time slot has already started."
  if (!Number.isInteger(partySize) || partySize < 1) return "A booking needs at least one person."
  if (partySize > room.capacity) return `This room holds up to ${room.capacity} people.`

  const clash = existing.some(
    (b) =>
      b.roomId === room.id &&
      b.date === date &&
      b.status === "confirmed" &&
      slotsOverlap(parseTimeSlot(b.timeSlot), slot),
  )
  if (clash) return "This room is already booked for that time."

  return null
}

/**
 * A booking is upcoming until its time slot ends, in local time.
 * (new Date("2026-12-09") is midnight UTC, which made same-day bookings look past.)
 */
export function isUpcoming(booking: Pick<Booking, "date" | "timeSlot">, now: Date = new Date()): boolean {
  try {
    return dateKeyToLocalDate(booking.date, parseTimeSlot(booking.timeSlot).end) > now
  } catch {
    return false
  }
}

export type Actor = { id: string; role: "student" | "staff" }

/** Students may cancel their own confirmed bookings; staff may cancel any confirmed booking. */
export function canCancel(booking: Booking, actor: Actor): boolean {
  if (booking.status !== "confirmed") return false
  return actor.role === "staff" || booking.userId === actor.id
}
