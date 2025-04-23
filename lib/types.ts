export type Room = {
  id: string
  name: string
  description: string
  capacity: number
  type: string
  location: string
  price: number
  image?: string
  rating?: number
  available: boolean
  waitlist?: WaitlistEntry[]
}

export type Booking = {
  id: string
  userId: string
  roomId: string
  roomName: string
  date: string
  timeSlot: string
  status: "confirmed" | "cancelled" | "completed"
  price: number
  createdAt: string
  participants?: Participant[]
  isGroupBooking?: boolean
  hostName?: string
}

export type User = {
  id: string
  name: string
  email: string
  role: "student" | "staff"
  profilePicture?: string
}

export type WaitlistEntry = {
  id: string
  userId: string
  userName: string
  userEmail: string
  date: string
  timeSlot: string
  createdAt: string
  notified: boolean
}

export type Participant = {
  id: string
  userId: string
  name: string
  email: string
  status: "pending" | "accepted" | "declined"
  addedAt: string
}

export type Notification = {
  id: string
  userId: string
  title: string
  message: string
  type: "waitlist" | "booking" | "system"
  read: boolean
  createdAt: string
  actionUrl?: string
}
