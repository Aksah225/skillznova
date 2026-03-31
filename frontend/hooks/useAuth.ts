"use client"

import { useEffect, useState } from "react"
import { loginUser, registerUser, getProfile, logoutUser } from "@/lib/api"

interface User {
  id: string
  name: string
  email: string
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    // Check if user is logged in on mount
    const checkAuth = async () => {
      try {
        const token = typeof window !== "undefined" ? localStorage.getItem("auth_token") : null
        if (token) {
          const profile = await getProfile()
          setUser(profile)
        }
      } catch (err) {
        console.error("Auth check failed:", err)
        localStorage.removeItem("auth_token")
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [])

  const login = async (email: string, password: string) => {
    try {
      setError("")
      const data = await loginUser(email, password)
      setUser(data.user)
      return data
    } catch (err: any) {
      const message = err.message || "Login failed"
      setError(message)
      throw err
    }
  }

  const register = async (name: string, email: string, password: string) => {
    try {
      setError("")
      const data = await registerUser(name, email, password)
      setUser(data.user)
      return data
    } catch (err: any) {
      const message = err.message || "Registration failed"
      setError(message)
      throw err
    }
  }

  const logout = async () => {
    try {
      await logoutUser()
      setUser(null)
      setError("")
    } catch (err) {
      console.error("Logout failed:", err)
    }
  }

  return {
    user,
    loading,
    error,
    login,
    register,
    logout,
    isAuthenticated: !!user
  }
}