"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, Users } from "lucide-react"
import { fetchClubDetails } from "../../lib/api"
import type { Club } from "../../lib/api"

interface ClubDetailsViewProps {
  clubName: string
  onNavigate: (view: string) => void
}

export const ClubDetailsView = ({ clubName, onNavigate }: ClubDetailsViewProps) => {
  const [club, setClub] = useState<Club | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadClubDetails = async () => {
      try {
        const clubData = await fetchClubDetails(clubName)
        setClub(clubData)
      } finally {
        setLoading(false)
      }
    }
    loadClubDetails()
  }, [clubName])

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex items-center py-6 bg-white px-6 border-b border-gray-100">
        <button
          onClick={() => onNavigate("search")}
          className="mr-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-medium">Club Details</h1>
      </div>

      <div className="px-6 py-6">
        {loading ? (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-gray-200 rounded-full animate-pulse mr-4"></div>
              <div>
                <div className="h-6 bg-gray-200 rounded animate-pulse w-32 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded animate-pulse w-24"></div>
              </div>
            </div>
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="h-12 bg-gray-200 rounded animate-pulse"></div>
              ))}
            </div>
          </div>
        ) : club ? (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold">{club.name}</h2>
                <p className="text-gray-600">{club.members.length} members</p>
              </div>
            </div>

            <h3 className="text-lg font-semibold mb-4">Members</h3>
            <div className="space-y-2">
              {club.members.map((memberId, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <span className="font-medium">{memberId}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-500">Club not found</p>
          </div>
        )}
      </div>
    </div>
  )
}
