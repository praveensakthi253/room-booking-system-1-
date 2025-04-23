# University of Wollongong Room Booking System

A complete room booking system prototype for the University of Wollongong, built with Next.js, React, and Tailwind CSS.

## Features

### Staff Features (Admin Panel)
- Staff login (hardcoded user with role "staff")
- Dashboard for staff
- Create a room (form with room name, capacity, price, date/time, promo code)
- Launch a room (set available for booking)
- Edit a room (change price, date/time, promo code, capacity)
- Delete a room
- View all room bookings made by students

### Student Features
- Student login (hardcoded user with role "student")
- Dashboard for students
- View list of available rooms
- Book one or more rooms
- Modify a booking
- Cancel a booking

## Tech Stack

- Next.js 14 with App Router
- React 18
- Tailwind CSS for styling
- shadcn/ui components
- Client-side data storage with mock data

## Setup Instructions

### Prerequisites
- Node.js 18.17 or later
- npm or yarn

### Installation

1. Clone the repository:
\`\`\`bash
git clone https://github.com/yourusername/uow-room-booking.git
cd uow-room-booking
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
# or
yarn install
\`\`\`

3. Run the development server:
\`\`\`bash
npm run dev
# or
yarn dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Demo Walkthrough

1. **Login**:
   - Staff login: staff@uow.edu.au / staff123
   - Student login: student@uow.edu.au / student123

2. **Staff Dashboard**:
   - View overview statistics
   - Manage rooms (create, edit, delete)
   - View all bookings

3. **Student Dashboard**:
   - View available rooms
   - Book rooms
   - Manage existing bookings

## Project Structure

- `/app`: Next.js App Router pages and layouts
- `/components`: Reusable React components
- `/lib`: Utility functions and mock data
- `/public`: Static assets

## Project Report

### System Features

The UOW Room Booking System provides a comprehensive solution for managing room bookings at the university. The system has two main user roles: staff and students.

Staff members can:
- Create new rooms with details like name, capacity, price, and availability
- Launch rooms to make them available for booking
- Edit room details including price and capacity
- Delete rooms from the system
- View all bookings made by students

Students can:
- View all available rooms
- Book rooms for specific dates and times
- Apply promo codes for discounts
- Modify their existing bookings
- Cancel bookings when needed

### User Roles and Access

The system implements role-based access control:

1. **Staff Role**:
   - Full administrative access
   - Can manage all rooms and view all bookings
   - Access to the staff dashboard

2. **Student Role**:
   - Limited access to booking functionality
   - Can only view available rooms
   - Can manage their own bookings
   - Access to the student dashboard

### Technologies Used

- **Next.js**: For server-side rendering and routing
- **React**: For building the user interface
- **Tailwind CSS**: For styling
- **shadcn/ui**: For UI components
- **Client-side storage**: For persisting user sessions and data

### How the System Works

1. **Authentication**:
   - Users log in with their credentials
   - The system verifies their role and redirects them to the appropriate dashboard
   - User sessions are maintained using localStorage

2. **Room Management**:
   - Staff can create, edit, and delete rooms
   - Rooms can be launched or kept as drafts
   - Promo codes can be applied to rooms for discounts

3. **Booking Process**:
   - Students browse available rooms
   - They select a room to book
   - They can apply promo codes for discounts
   - They confirm the booking
   - The booking is added to their list of bookings

4. **Booking Management**:
   - Students can view their bookings
   - They can modify bookings (apply promo codes)
   - They can cancel bookings

### Database Schema

The system uses a client-side data store with the following structure:

\`\`\`
Users:
- id: string
- name: string
- email: string
- role: 'staff' | 'student'

Rooms:
- id: string
- name: string
- capacity: number
- price: number
- datetime: string
- isLaunched: boolean
- promoCode?: string
- promoDiscount?: number

Bookings:
- id: string
- studentId: string
- studentName: string
- roomId: string
- roomName: string
- bookingDatetime: string
- price: number
- createdAt: string
\`\`\`

### Project Limitations and Future Improvements

**Current Limitations**:
- Data is stored client-side and is not persistent across browser sessions
- Limited user management (hardcoded users)
- No real-time updates or notifications
- Limited validation and error handling

**Future Improvements**:
- Implement a backend server with a real database
- Add user registration and management
- Implement real-time updates using WebSockets
- Add email notifications for bookings
- Implement a calendar view for room availability
- Add reporting and analytics features for staff
- Implement a more sophisticated promo code system
- Add payment processing integration
