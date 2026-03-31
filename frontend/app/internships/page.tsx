"use client"

import { useEffect, useState } from "react"
import { internships as staticInternships } from "@/data/internships"
import ApplyModal from "@/components/ApplyModal"

interface Internship {
  id: number
  title: string
  duration: string
  description: string
  slug: string
  company: string
  stipend: string
  requirements: string
}

export default function InternshipsPage() {
  const [internships, setInternships] = useState<Internship[]>([])
  const [selectedInternship, setSelectedInternship] = useState<Internship | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    // Load internships from static data
    setInternships(staticInternships)
  }, [])

  const handleApplyClick = (internship: Internship) => {
    setSelectedInternship(internship)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedInternship(null)
  }

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-4">Internship Opportunities</h1>
        <p className="text-gray-600 mb-12 text-lg">Explore exciting internships to kickstart your career</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {internships.map((internship) => (
            <div
              key={internship.id}
              className="border border-gray-200 rounded-lg shadow-md hover:shadow-lg transition duration-300 overflow-hidden bg-white hover:border-blue-400"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6">
                <h2 className="text-xl font-bold mb-2">{internship.title}</h2>
                <p className="text-blue-100 text-sm">{internship.company}</p>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                {/* Duration */}
                <div className="flex items-center text-gray-700">
                  <span className="font-semibold mr-2">Duration:</span>
                  <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">{internship.duration}</span>
                </div>

                {/* Stipend */}
                <div className="flex items-center text-gray-700">
                  <span className="font-semibold mr-2">Stipend:</span>
                  <span className="text-green-600 font-bold">{internship.stipend}</span>
                </div>

                {/* Description */}
                <div>
                  <p className="text-gray-600 text-sm leading-relaxed">{internship.description}</p>
                </div>

                {/* Requirements */}
                <div>
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">Requirements:</span> {internship.requirements}
                  </p>
                </div>

                {/* Apply Button */}
                <button
                  onClick={() => handleApplyClick(internship)}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition duration-300 mt-4"
                >
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {internships.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No internships available at the moment.</p>
          </div>
        )}
      </div>

      {/* Apply Modal */}
      {selectedInternship && (
        <ApplyModal
          internshipId={selectedInternship.id.toString()}
          internshipTitle={selectedInternship.title}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      )}
    </>
  )
}