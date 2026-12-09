/**
 * Demo accounts for the front-end prototype.
 *
 * This app has no back end, so sign-in runs in the browser and is NOT real
 * authentication: anyone can read this file. It exists so that roles come from
 * a fixed account record instead of from whatever the user types, and so that a
 * tampered browser session cannot grant itself staff permissions.
 * A production version must verify credentials and permissions on a server.
 */

export type Role = "student" | "staff"

export const STAFF_PERMISSIONS = [
  "view_all_bookings",
  "manage_rooms",
  "approve_bookings",
  "create_rooms",
  "edit_rooms",
  "delete_rooms",
  "generate_reports",
  "cancel_any_booking",
] as const

export const STUDENT_PERMISSIONS = ["book_rooms", "view_own_bookings", "cancel_own_bookings", "view_resources"] as const

export type DemoAccount = {
  id: string
  name: string
  email: string
  role: Role
  department: string
  studentId?: string
  staffId?: string
  /** SHA-256 of salt + password, hex encoded. */
  passwordHash: string
  salt: string
}

// Both demo passwords are "demo123".
export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    id: "student-1",
    name: "Demo Student",
    email: "student@uow.edu.au",
    role: "student",
    department: "Computer Science",
    studentId: "S10293847",
    salt: "uow-student-1",
    passwordHash: "d5bcbc95df377cf7d085d897bea78f34df8a88bb8b11812f3df5e81ce1e6d071",
  },
  {
    id: "staff-1",
    name: "Demo Staff",
    email: "staff@uow.edu.au",
    role: "staff",
    department: "Information Technology Services",
    staffId: "E48213",
    salt: "uow-staff-1",
    passwordHash: "166ba50ee4b1f30a333d142968cd7b0c8190bd4f261dc1906194c5d15e98fb3f",
  },
]

export function permissionsFor(role: Role): string[] {
  return [...(role === "staff" ? STAFF_PERMISSIONS : STUDENT_PERMISSIONS)]
}

export async function sha256Hex(text: string): Promise<string> {
  const bytes = new TextEncoder().encode(text)
  const digest = await globalThis.crypto.subtle.digest("SHA-256", bytes)
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("")
}

/** Constant-time string comparison, so the check does not leak how many characters matched. */
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return diff === 0
}

/** Returns the account for valid credentials, or null. The same null is returned for an unknown email and a wrong password. */
export async function verifyCredentials(email: string, password: string): Promise<DemoAccount | null> {
  const account = DEMO_ACCOUNTS.find((a) => a.email === email.trim().toLowerCase())
  const hash = await sha256Hex(`${account?.salt ?? "unknown"}:${password}`)
  if (!account || !safeEqual(hash, account.passwordHash)) return null
  return account
}

export function findAccountById(id: string): DemoAccount | undefined {
  return DEMO_ACCOUNTS.find((a) => a.id === id)
}
