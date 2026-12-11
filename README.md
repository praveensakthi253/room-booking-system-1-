# UOW Room Booking System

A room booking web app for University of Wollongong students and staff. Students find study rooms, book a time slot, invite others to a group booking, and join a waitlist when a room is full. Staff see every booking and manage rooms.

It is a front-end prototype built with Next.js 15, React 19, TypeScript and Tailwind CSS. I started it as a quick prototype, then came back to review it properly: I found and fixed several security and booking bugs (listed in the changelog below), and moved the booking rules and sign-in into small, tested modules so they can move to a server later without changes.

![Book a Room page](docs/book-a-room.jpg)

## Features

**Students**
- Browse and search rooms by name, location, capacity and type
- Pick a date and a time slot, then book; past dates and slots are blocked
- Group bookings with invited participants, checked against room capacity
- Waitlist for rooms that are not open for booking
- Upcoming and past bookings, with cancellation of your own bookings

**Staff**
- Staff dashboard, all-bookings view and room management
- Can cancel any confirmed booking

**Booking rules** (`lib/booking-rules.ts`)
- No overlapping bookings for the same room; back-to-back slots are allowed
- Bookings must start in the future and last at most 4 hours
- Party size must fit the room's capacity
- Students can cancel only their own confirmed bookings; staff can cancel any

![Double booking blocked](docs/double-booking-blocked.jpg)

## Getting started

Requirements: Node.js 20 or later.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other commands:

```bash
npm test           # unit tests (Vitest)
npm run typecheck  # TypeScript, strict mode
npm run build      # production build
npm start          # serve the production build
```

### Demo accounts

| Role | Email | Password |
|---|---|---|
| Student | student@uow.edu.au | demo123 |
| Staff | staff@uow.edu.au | demo123 |

These accounts exist only in this prototype (see the security notes below).

## Project structure

```
app/                  Pages (Next.js App Router)
  book/               Room search and listing
  room/[id]/          Room details, date and slot picker, booking
  bookings/           A user's upcoming and past bookings
  staff-dashboard/    Staff overview (staff only)
  bookings-admin/     All bookings (staff only)
  manage-rooms/       Room management (staff only)
components/           Booking, waitlist, calendar and layout components
contexts/             Sign-in state (auth-context.tsx)
lib/
  booking-rules.ts    Pure booking validation and permission rules
  demo-accounts.ts    Demo accounts and credential check
  safe-redirect.ts    Allows only same-site redirects after sign-in
  data.ts             In-memory mock data layer
tests/                Vitest unit tests for the modules above
```

## Security notes

This is a front-end prototype with no server, so it is not a secure system. What it does, and what a production version would need:

| Area | In this prototype | Needed for production |
|---|---|---|
| Sign-in | Fixed demo accounts; passwords checked against salted SHA-256 hashes with a constant-time comparison; one generic error for a wrong email or password | Server-side authentication (for example UOW single sign-on) with a slow password hash such as Argon2 or bcrypt, rate limiting and lockout |
| Roles | The browser stores only an account id; role and permissions are rebuilt from the account record, so editing `localStorage` cannot grant staff access | Role checks on every server request; the client UI is never the access control |
| Redirects | `?redirect=` after sign-in accepts only same-site paths, which blocks open-redirect phishing links | Same |
| Data | In-memory mock data that resets on reload | A database with server-side validation of every booking rule |
| Headers | `X-Frame-Options: DENY`, `nosniff`, a strict referrer policy and a permissions policy | Add a Content Security Policy and HSTS |
| Dependencies | `npm audit` reports 0 known vulnerabilities; Next.js is on a release patched for CVE-2025-66478 | Automated dependency updates |

## Changelog

**v1.0.0 (December 2026)**: cleanup and fixes on the original prototype.
- Fixed a fresh `npm install` failing on a React 19 peer dependency conflict; removed 33 unused UI components and their packages, and pinned versions instead of `latest`
- Upgraded Next.js from 15.2.4 to a release patched for CVE-2025-66478, and patched the bundled PostCSS
- Turned off `ignoreBuildErrors` and fixed the type errors it was hiding
- Sign-in no longer accepts any password, and the role no longer comes from whether the email contains "staff"; removed a role switch that let any user become staff
- Fixed an open redirect in `/login?redirect=`
- "Book Now" now books the date and slot the user picked; before, it always booked today at 2 to 4 PM, under the name "Room room1"
- Added double-booking, past-slot, capacity and duration checks, and an ownership check on cancellation
- Dates now use local time: a same-day booking showed as past, and dates could shift by a day for users east of UTC
- Removed links to pages that did not exist
- Added unit tests and a GitHub Actions workflow that type-checks, tests and builds every push
