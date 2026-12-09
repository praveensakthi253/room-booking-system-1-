import type { Room, Booking, WaitlistEntry, Participant, Notification } from "./types"
import { canCancel, toDateKey, validateBooking, type Actor } from "./booking-rules"

// In-memory mock data: it resets when the page reloads. A production version would use a database.

/** YYYY-MM-DD for today plus `days`, so the demo always has upcoming and past bookings. */
function daysFromToday(days: number): string {
  const d = new Date()
  d.setDate(d.getDate() + days)
  return toDateKey(d)
}

function newId(prefix: string): string {
  return `${prefix}-${globalThis.crypto.randomUUID()}`
}

// Mock rooms data
const rooms: Room[] = [
  {
    id: "room1",
    name: "Collaborative Study Room 101",
    description:
      "A spacious room designed for group study sessions and collaborative projects. Features whiteboards, a large display screen, and comfortable seating for up to 8 people.",
    capacity: 8,
    type: "group",
    location: "Library Building, Level 2",
    price: 0,
    image: "/images/room-1.jpg",
    rating: 4.8,
    available: true,
    waitlist: [],
  },
  {
    id: "room2",
    name: "Quiet Study Room 202",
    description:
      "A quiet individual study room perfect for focused work. Features a desk, ergonomic chair, and power outlets.",
    capacity: 1,
    type: "individual",
    location: "Science Building, Level 3",
    price: 0,
    image: "/images/room-2.jpg",
    rating: 4.5,
    available: true,
    waitlist: [],
  },
  {
    id: "room3",
    name: "Media Lab 305",
    description: "Equipped with high-end computers, audio-visual equipment, and software for multimedia projects.",
    capacity: 4,
    type: "specialized",
    location: "Media Building, Level 1",
    price: 5,
    image: "/images/uow-library.jpg",
    rating: 4.9,
    available: false,
    waitlist: [
      {
        id: "waitlist1",
        userId: "user1",
        userName: "John Doe",
        userEmail: "john.doe@uow.edu.au",
        date: "2023-05-22",
        timeSlot: "2:00 PM - 4:00 PM",
        createdAt: "2023-05-16",
        notified: false,
      },
    ],
  },
  {
    id: "room4",
    name: "Conference Room A",
    description:
      "Professional conference room with presentation equipment, video conferencing capabilities, and a large table.",
    capacity: 12,
    type: "conference",
    location: "Administration Building, Level 4",
    price: 10,
    image: "/images/room-1.jpg",
    rating: 4.7,
    available: true,
    waitlist: [],
  },
  {
    id: "room5",
    name: "Group Study Pod 103",
    description: "Semi-private study pod for small groups with sound-dampening walls and a shared display.",
    capacity: 4,
    type: "group",
    location: "Library Building, Level 1",
    price: 0,
    image: "/images/room-2.jpg",
    rating: 4.6,
    available: true,
    waitlist: [],
  },
  {
    id: "room6",
    name: "Research Lab 401",
    description: "Specialized research lab with equipment for scientific experiments and data analysis.",
    capacity: 6,
    type: "specialized",
    location: "Science Building, Level 4",
    price: 15,
    image: "/images/uow-library.jpg",
    rating: 4.9,
    available: false,
    waitlist: [
      {
        id: "waitlist2",
        userId: "user2",
        userName: "Jane Smith",
        userEmail: "jane.smith@uow.edu.au",
        date: "2023-05-25",
        timeSlot: "10:00 AM - 12:00 PM",
        createdAt: "2023-05-18",
        notified: false,
      },
    ],
  },
]

// Mock bookings data
const bookings: Booking[] = [
  {
    id: "booking1",
    userId: "student-1",
    roomId: "room1",
    roomName: "Collaborative Study Room 101",
    date: daysFromToday(2),
    timeSlot: "11:00 AM - 1:00 PM",
    status: "confirmed",
    price: 0,
    createdAt: "2023-05-15",
    isGroupBooking: true,
    hostName: "John Doe",
    participants: [
      {
        id: "participant1",
        userId: "user2",
        name: "Jane Smith",
        email: "jane.smith@uow.edu.au",
        status: "accepted",
        addedAt: "2023-05-15",
      },
      {
        id: "participant2",
        userId: "user3",
        name: "Bob Johnson",
        email: "bob.johnson@uow.edu.au",
        status: "pending",
        addedAt: "2023-05-15",
      },
    ],
  },
  {
    id: "booking2",
    userId: "student-1",
    roomId: "room3",
    roomName: "Media Lab 305",
    date: daysFromToday(5),
    timeSlot: "1:00 PM - 3:00 PM",
    status: "confirmed",
    price: 5,
    createdAt: "2023-05-16",
    isGroupBooking: false,
  },
  {
    id: "booking3",
    userId: "student-1",
    roomId: "room2",
    roomName: "Quiet Study Room 202",
    date: daysFromToday(-3),
    timeSlot: "9:00 AM - 11:00 AM",
    status: "completed",
    price: 0,
    createdAt: "2023-05-10",
    isGroupBooking: false,
  },
]

// Mock notifications
const notifications: Notification[] = [
  {
    id: "notification1",
    userId: "student-1",
    title: "Room Available",
    message: "Media Lab 305 is now available for the time slot you requested.",
    type: "waitlist",
    read: false,
    createdAt: "2023-05-17",
    actionUrl: "/book/room3",
  },
  {
    id: "notification2",
    userId: "student-1",
    title: "Booking Invitation",
    message: "John Doe has invited you to join a group booking for Collaborative Study Room 101.",
    type: "booking",
    read: true,
    createdAt: "2023-05-14",
    actionUrl: "/bookings",
  },
]

// Get all rooms
export async function getAllRooms(): Promise<Room[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500))
  return rooms
}

// Get room by ID
export async function getRoomById(id: string): Promise<Room | null> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500))
  const room = rooms.find((room) => room.id === id)
  return room || null
}

// Get bookings for a user
export async function getUserBookings(userId: string): Promise<Booking[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500))
  return bookings.filter((booking) => booking.userId === userId)
}

// Create a new booking. Throws with a user-facing message when the booking breaks a rule.
export async function createBooking(booking: Omit<Booking, "id" | "createdAt">): Promise<Booking> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  const room = rooms.find((r) => r.id === booking.roomId)
  if (!room) throw new Error("Room not found")
  const partySize = 1 + (booking.participants?.length ?? 0)
  const problem = validateBooking({ room, date: booking.date, timeSlot: booking.timeSlot, partySize }, bookings)
  if (problem) throw new Error(problem)

  const newBooking: Booking = {
    ...booking,
    roomName: room.name,
    price: room.price,
    status: "confirmed",
    id: newId("booking"),
    createdAt: toDateKey(new Date()),
  }

  bookings.push(newBooking)
  return newBooking
}

// Cancel a booking. Students can cancel only their own bookings; staff can cancel any.
export async function cancelBooking(bookingId: string, actor: Actor): Promise<void> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  const booking = bookings.find((b) => b.id === bookingId)
  if (!booking) throw new Error("Booking not found")
  if (!canCancel(booking, actor)) throw new Error("You can't cancel this booking")
  booking.status = "cancelled"
}

// Join waitlist for a room
export async function joinWaitlist(
  roomId: string,
  waitlistEntry: Omit<WaitlistEntry, "id" | "createdAt" | "notified">,
): Promise<WaitlistEntry> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  const roomIndex = rooms.findIndex((room) => room.id === roomId)
  if (roomIndex === -1) {
    throw new Error("Room not found")
  }

  const newWaitlistEntry: WaitlistEntry = {
    ...waitlistEntry,
    id: newId("waitlist"),
    createdAt: toDateKey(new Date()),
    notified: false,
  }

  if (!rooms[roomIndex].waitlist) {
    rooms[roomIndex].waitlist = []
  }

  rooms[roomIndex].waitlist.push(newWaitlistEntry)
  return newWaitlistEntry
}

// Remove from waitlist
export async function removeFromWaitlist(roomId: string, waitlistId: string): Promise<boolean> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  const roomIndex = rooms.findIndex((room) => room.id === roomId)
  if (roomIndex === -1 || !rooms[roomIndex].waitlist) {
    return false
  }

  const waitlistIndex = rooms[roomIndex].waitlist.findIndex((entry) => entry.id === waitlistId)
  if (waitlistIndex === -1) {
    return false
  }

  rooms[roomIndex].waitlist.splice(waitlistIndex, 1)
  return true
}

// Create group booking
export async function createGroupBooking(
  booking: Omit<Booking, "id" | "createdAt">,
  participants: Omit<Participant, "id" | "addedAt">[],
): Promise<Booking> {
  const newParticipants: Participant[] = participants.map((participant) => ({
    ...participant,
    id: newId("participant"),
    addedAt: toDateKey(new Date()),
  }))

  return createBooking({ ...booking, isGroupBooking: true, participants: newParticipants })
}

// Add participant to booking
export async function addParticipantToBooking(
  bookingId: string,
  participant: Omit<Participant, "id" | "addedAt">,
): Promise<Participant> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  const bookingIndex = bookings.findIndex((booking) => booking.id === bookingId)
  if (bookingIndex === -1) {
    throw new Error("Booking not found")
  }

  const newParticipant: Participant = {
    ...participant,
    id: newId("participant"),
    addedAt: toDateKey(new Date()),
  }

  if (!bookings[bookingIndex].participants) {
    bookings[bookingIndex].participants = []
  }

  bookings[bookingIndex].participants.push(newParticipant)
  bookings[bookingIndex].isGroupBooking = true
  return newParticipant
}

// Get user notifications
export async function getUserNotifications(userId: string): Promise<Notification[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500))
  return notifications.filter((notification) => notification.userId === userId)
}

// Mark notification as read
export async function markNotificationAsRead(notificationId: string): Promise<boolean> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  const notificationIndex = notifications.findIndex((notification) => notification.id === notificationId)
  if (notificationIndex === -1) {
    return false
  }

  notifications[notificationIndex].read = true
  return true
}
