"use client"

import { useState, useEffect } from "react"
import { Search } from "lucide-react"
import { BottomNav } from "../bottom-nav"
import { fetchClubs } from "../../lib/api"

interface SearchViewProps {
  onNavigate: (view: string, data?: any) => void
}

export const SearchView = ({ onNavigate }: SearchViewProps) => {
  const [clubs, setClubs] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    const loadClubs = async () => {
      try {
        const clubList = await fetchClubs()
        setClubs(clubList)
      } finally {
        setLoading(false)
      }
    }
    loadClubs()
  }, [])

  const handleClubClick = (clubName: string) => {
    onNavigate("club-details", { clubName })
  }

  const filteredClubs = clubs.filter((club) => club.toLowerCase().includes(searchTerm.toLowerCase()))

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="text-left py-6 bg-white px-6">
        <h1 className="text-xl font-medium">Search for Clubs</h1>
      </div>

      <div className="px-6 py-6">
        <div className="relative mb-8">
          <Search className="w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search for club"
            className="w-full pl-12 pr-4 py-4 bg-white rounded-xl border border-gray-200 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Clubs</h2>
          <div className="space-y-4">
            {loading ? (
              Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gray-200 rounded-lg animate-pulse mr-4"></div>
                    <div className="h-6 bg-gray-200 rounded animate-pulse w-32"></div>
                  </div>
                </div>
              ))
            ) : filteredClubs.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500">No clubs found</p>
              </div>
            ) : (
              filteredClubs.map((clubName, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => handleClubClick(clubName)}
                >
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mr-4">
                      <span className="text-xl">{clubName[0]}</span>
                    </div>
                    <span className="text-lg font-medium">{clubName}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <BottomNav activeTab="search" onTabChange={onNavigate} />
    </div>
  )
}
