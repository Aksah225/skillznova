"use client"

import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="w-full border-b bg-white shadow-sm">

      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="text-xl font-bold text-blue-600">
          InfoBharat
        </Link>

        {/* Menu */}
        <div className="flex gap-6 text-gray-700 font-medium">

          <Link href="/">
            Home
          </Link>

          <Link href="/internships">
            Internships
          </Link>

          <Link href="/courses">
            Courses
          </Link>

          <Link href="/about">
            About
          </Link>

          <Link href="/contact">
            Contact
          </Link>

        </div>

        {/* Auth Buttons */}
        <div className="flex gap-3">

          <Link 
            href="/login"
            className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50"
          >
            Login
          </Link>

          <Link 
            href="/register"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Register
          </Link>

        </div>

      </div>

    </nav>
  )
}