"use client"

import { useEffect, useState } from "react"

interface Props {
  params: {
    slug: string
  }
}

export default function InternshipDetailPage({ params }: Props) {
  const [internship, setInternship] = useState(null)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`http://localhost:5000/api/internships/${params.slug}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`)
        return res.json()
      })
      .then((data) => {
        setInternship(data)
        setError("")
      })
      .catch((err) => {
        console.error("Error fetching internship:", err)
        setError("Unable to load internship details. Check if backend is running.")
      })
      .finally(() => setLoading(false))
  }, [params.slug])

  if (loading) return <p className="p-8">Loading...</p>
  if (error) return <p className="p-8 text-red-500">{error}</p>
  if (!internship) return <p className="p-8">Internship not found</p>

  return (
    <div className="max-w-5xl mx-auto p-8">
      <h1 className="text-3xl font-bold">{internship.title}</h1>
      <p className="text-gray-600 mt-2">{internship.description}</p>
      <p className="text-sm mt-4">Duration: {internship.duration}</p>
    </div>
  )
}