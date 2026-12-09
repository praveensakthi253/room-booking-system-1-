import { describe, expect, it } from "vitest"
import { canCancel, isUpcoming, parseTimeSlot, slotsOverlap, toDateKey, validateBooking } from "../lib/booking-rules"
import type { Booking, Room } from "../lib/types"

const room: Room = {
  id: "room1",
  name: "Study Room 101",
  description: "",
  capacity: 4,
  type: "group",
  location: "Library",
  price: 0,
  available: true,
}

const booking = (over: Partial<Booking> = {}): Booking => ({
  id: "b1",
  userId: "student-1",
  roomId: "room1",
  roomName: "Study Room 101",
  date: "2027-03-10",
  timeSlot: "9:00 AM - 11:00 AM",
  status: "confirmed",
  price: 0,
  createdAt: "2027-03-01",
  ...over,
})

const NOW = new Date(2027, 2, 1, 12, 0) // 1 Mar 2027, 12:00 local time

describe("parseTimeSlot", () => {
  it("reads AM and PM times as minutes since midnight", () => {
    expect(parseTimeSlot("9:00 AM - 11:00 AM")).toEqual({ start: 540, end: 660 })
    expect(parseTimeSlot("11:00 AM - 1:00 PM")).toEqual({ start: 660, end: 780 })
  })

  it("treats 12 PM as noon and 12 AM as midnight", () => {
    expect(parseTimeSlot("12:00 PM - 1:00 PM").start).toBe(720)
    expect(parseTimeSlot("12:00 AM - 1:00 AM").start).toBe(0)
  })

  it("rejects malformed and backwards slots", () => {
    expect(() => parseTimeSlot("nine to eleven")).toThrow()
    expect(() => parseTimeSlot("13:00 PM - 2:00 PM")).toThrow()
    expect(() => parseTimeSlot("3:00 PM - 1:00 PM")).toThrow()
  })
})

describe("slotsOverlap", () => {
  it("detects partial overlap but allows back-to-back slots", () => {
    const a = parseTimeSlot("9:00 AM - 11:00 AM")
    expect(slotsOverlap(a, parseTimeSlot("10:00 AM - 12:00 PM"))).toBe(true)
    expect(slotsOverlap(a, parseTimeSlot("11:00 AM - 1:00 PM"))).toBe(false)
  })
})

describe("toDateKey", () => {
  it("uses the local calendar date, not the UTC date", () => {
    expect(toDateKey(new Date(2027, 0, 5, 0, 30))).toBe("2027-01-05")
  })
})

describe("validateBooking", () => {
  const request = { room, date: "2027-03-10", timeSlot: "11:00 AM - 1:00 PM", partySize: 2 }

  it("accepts a free future slot", () => {
    expect(validateBooking(request, [booking()], NOW)).toBeNull()
  })

  it("rejects a slot that overlaps a confirmed booking for the same room", () => {
    expect(validateBooking({ ...request, timeSlot: "10:00 AM - 12:00 PM" }, [booking()], NOW)).toMatch(/already booked/)
  })

  it("ignores cancelled bookings and other rooms", () => {
    const others = [booking({ status: "cancelled" }), booking({ roomId: "room2" })]
    expect(validateBooking({ ...request, timeSlot: "9:00 AM - 11:00 AM" }, others, NOW)).toBeNull()
  })

  it("rejects past slots, closed rooms, oversized groups and long bookings", () => {
    expect(validateBooking({ ...request, date: "2027-02-28" }, [], NOW)).toMatch(/already started/)
    expect(validateBooking({ ...request, room: { ...room, available: false } }, [], NOW)).toMatch(/waitlist/)
    expect(validateBooking({ ...request, partySize: 5 }, [], NOW)).toMatch(/up to 4/)
    expect(validateBooking({ ...request, timeSlot: "9:00 AM - 2:00 PM" }, [], NOW)).toMatch(/4 hours/)
  })

  it("rejects a missing or invalid time slot", () => {
    expect(validateBooking({ ...request, timeSlot: "" }, [], NOW)).toMatch(/valid time slot/)
  })
})

describe("canCancel", () => {
  it("lets students cancel only their own confirmed bookings", () => {
    expect(canCancel(booking(), { id: "student-1", role: "student" })).toBe(true)
    expect(canCancel(booking(), { id: "student-2", role: "student" })).toBe(false)
    expect(canCancel(booking({ status: "completed" }), { id: "student-1", role: "student" })).toBe(false)
  })

  it("lets staff cancel any confirmed booking", () => {
    expect(canCancel(booking(), { id: "staff-1", role: "staff" })).toBe(true)
  })
})

describe("isUpcoming", () => {
  it("keeps a booking later today in Upcoming until its slot ends", () => {
    const today = { date: "2027-03-01", timeSlot: "3:00 PM - 5:00 PM" }
    expect(isUpcoming(today, NOW)).toBe(true)
    expect(isUpcoming(today, new Date(2027, 2, 1, 17, 0))).toBe(false)
  })

  it("treats a malformed slot as past rather than crashing", () => {
    expect(isUpcoming({ date: "2027-03-01", timeSlot: "soon" }, NOW)).toBe(false)
  })
})
