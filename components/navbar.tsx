"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/auth-context"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Book,
  Calendar,
  FileText,
  HelpCircle,
  Home,
  Info,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Settings,
  User,
  UserCircle,
  X,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function Navbar() {
  const pathname = usePathname()
  const { user, isAuthenticated, isStaff, logout } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [scrolled])

  // Close mobile menu when path changes
  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  // Get user initials for avatar fallback
  const getUserInitials = () => {
    if (!user?.name) return "U"
    return user.name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .substring(0, 2)
  }

  // Navigation items based on user role
  const navigationItems = [
    { name: "Home", href: "/", icon: <Home className="h-4 w-4" /> },
    { name: "Book", href: "/book", icon: <Book className="h-4 w-4" /> },
    { name: "My Bookings", href: "/bookings", icon: <Calendar className="h-4 w-4" /> },
    { name: "Resources", href: "/resources", icon: <FileText className="h-4 w-4" /> },
    { name: "Contact", href: "/contact", icon: <Mail className="h-4 w-4" /> },
    { name: "Help", href: "/help", icon: <HelpCircle className="h-4 w-4" /> },
  ]

  // Staff-specific navigation items
  const staffItems = [
    { name: "Dashboard", href: "/staff-dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
    { name: "Manage Rooms", href: "/manage-rooms", icon: <Settings className="h-4 w-4" /> },
    { name: "Bookings Admin", href: "/bookings-admin", icon: <Calendar className="h-4 w-4" /> },
  ]

  // Student-specific navigation items
  const studentItems = [
    { name: "Student Portal", href: "/student-portal", icon: <User className="h-4 w-4" /> },
    { name: "About UOW", href: "/about-uow", icon: <Info className="h-4 w-4" /> },
  ]

  // Determine which items to show based on user role
  const navItems = isStaff ? [...navigationItems, ...staffItems] : [...navigationItems, ...studentItems]

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 dark:bg-[#0a1629]/90 backdrop-blur-md shadow-sm"
          : "bg-white dark:bg-[#0a1629] lg:bg-transparent lg:dark:bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <div className="relative h-8 w-8 mr-2">
              <Image
                src="/images/uow-logo-white.png"
                alt="UOW Logo"
                fill
                className="object-contain dark:block hidden"
              />
              <Image src="/images/uow-logo-dark.png" alt="UOW Logo" fill className="object-contain dark:hidden block" />
            </div>
            <span className="text-lg font-semibold text-slate-900 dark:text-white hidden sm:inline-block">
              Room Booking
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.slice(0, 6).map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`relative px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 group ${
                  pathname === item.href
                    ? "text-blue-600 dark:text-blue-400"
                    : "text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400"
                }`}
              >
                <span className="flex items-center">
                  {item.icon}
                  <span className="ml-1">{item.name}</span>
                </span>
                {pathname === item.href && (
                  <span className="absolute bottom-0 left-0 h-0.5 w-full bg-blue-600 dark:bg-blue-400 animate-slide-in-left" />
                )}
              </Link>
            ))}

            {/* More dropdown for additional items */}
            {navItems.length > 6 && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="text-slate-700 dark:text-slate-200">
                    More
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="ml-1 h-4 w-4"
                    >
                      <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  {navItems.slice(6).map((item) => (
                    <DropdownMenuItem key={item.name} asChild>
                      <Link href={item.href} className="flex items-center cursor-pointer w-full">
                        {item.icon}
                        <span className="ml-2">{item.name}</span>
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </nav>

          {/* Right side - Theme toggle, Login/Profile */}
          <div className="flex items-center space-x-3">
            <ThemeToggle />

            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="relative h-9 w-9 rounded-full p-0 hover:bg-slate-100 dark:hover:bg-white/10 transition-all duration-200"
                  >
                    <Avatar className="h-9 w-9 border-2 border-white/20 hover:border-white/40 transition-all duration-200">
                      <AvatarImage src={user?.profilePicture || ""} alt={user?.name || "User"} />
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                        {getUserInitials()}
                      </AvatarFallback>
                    </Avatar>
                    {isStaff && (
                      <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-blue-600 border-2 border-white dark:border-[#0a1629] animate-pulse-effect" />
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 animate-slide-in-top">
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium">{user?.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{user?.email}</p>
                      {isStaff && (
                        <span className="text-xs px-2 py-0.5 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full w-fit mt-1">
                          Staff
                        </span>
                      )}
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/profile" className="flex items-center cursor-pointer">
                      <UserCircle className="mr-2 h-4 w-4" />
                      <span>Profile</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/bookings" className="flex items-center cursor-pointer">
                      <Calendar className="mr-2 h-4 w-4" />
                      <span>My Bookings</span>
                    </Link>
                  </DropdownMenuItem>
                  {isStaff && (
                    <DropdownMenuItem asChild>
                      <Link href="/staff-dashboard" className="flex items-center cursor-pointer">
                        <LayoutDashboard className="mr-2 h-4 w-4" />
                        <span>Dashboard</span>
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="text-red-600 dark:text-red-400 cursor-pointer">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                asChild
                size="sm"
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-md hover:shadow-lg transition-all duration-200 animate-fade-in"
              >
                <Link href="/login">
                  <User className="mr-1 h-4 w-4" />
                  Login
                </Link>
              </Button>
            )}

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-white/10"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-[#0d2240] border-t border-slate-200 dark:border-slate-800 animate-slide-in-top">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
            <nav className="flex flex-col space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-3 py-2 rounded-md flex items-center ${
                    pathname === item.href
                      ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                      : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/50"
                  }`}
                >
                  {item.icon}
                  <span className="ml-2">{item.name}</span>
                </Link>
              ))}

              {isAuthenticated && (
                <>
                  <div className="border-t border-slate-200 dark:border-slate-700 my-2 pt-2">
                    <Link
                      href="/profile"
                      className="px-3 py-2 rounded-md flex items-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/50"
                    >
                      <UserCircle className="h-4 w-4" />
                      <span className="ml-2">Profile</span>
                    </Link>
                    <button
                      onClick={logout}
                      className="w-full text-left px-3 py-2 rounded-md flex items-center text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
                    >
                      <LogOut className="h-4 w-4" />
                      <span className="ml-2">Log out</span>
                    </button>
                  </div>
                </>
              )}
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}
