"use client"

import { ArrowLeft, RefreshCw, User } from "lucide-react"
import { BottomNav } from "../bottom-nav"
import type { Member } from "../../lib/api"

interface ProfileViewProps {
  detectedProfile: Member | null
  onNavigate: (view: string) => void
}

export const ProfileView = ({ detectedProfile, onNavigate }: ProfileViewProps) => (
  <div className="min-h-screen bg-gray-50 pb-20">
    <div className="flex items-center py-6 bg-white px-6">
      <button onClick={() => onNavigate("home")} className="mr-4">
        <ArrowLeft className="w-6 h-6" />
      </button>
      <h1 className="text-xl font-medium">Profile Details</h1>
    </div>

    <div className="px-6 py-8">
      <div className="text-center mb-8">
        <div className="w-32 h-32 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-6">
          <User className="w-16 h-16 text-gray-400" />
        </div>
        <h2 className="text-xl font-semibold mb-8">MEMBER DETAILS</h2>
      </div>

      {!detectedProfile ? (
        <div className="space-y-6 mb-8">
          <div className="flex items-center justify-between py-4 border-b border-gray-100">
            <div className="flex items-center">
              <div className="w-6 h-6 mr-4 bg-gray-200 rounded animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded animate-pulse w-24"></div>
            </div>
            <div className="h-4 bg-gray-200 rounded animate-pulse w-32"></div>
          </div>

          <div className="flex items-center justify-between py-4 border-b border-gray-100">
            <div className="flex items-center">
              <div className="w-6 h-6 mr-4 bg-gray-200 rounded animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded animate-pulse w-20"></div>
            </div>
            <div className="h-4 bg-gray-200 rounded animate-pulse w-40"></div>
          </div>

          <div className="flex items-center justify-between py-4 border-b border-gray-100">
            <div className="flex items-center">
              <div className="w-6 h-6 mr-4 bg-gray-200 rounded animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded animate-pulse w-16"></div>
            </div>
            <div className="h-4 bg-gray-200 rounded animate-pulse w-24"></div>
          </div>
        </div>
      ) : (
        <div className="space-y-6 mb-8">
          <div className="flex items-center justify-between py-4 border-b border-gray-100">
            <div className="flex items-center">
              <div className="w-6 h-6 mr-4 bg-gray-100 rounded flex items-center justify-center">
                <span className="text-xs">📋</span>
              </div>
              <span className="text-gray-600">Roll Number:</span>
            </div>
            <span className="font-medium">{detectedProfile.id}</span>
          </div>

          <div className="flex items-center justify-between py-4 border-b border-gray-100">
            <div className="flex items-center">
              <User className="w-6 h-6 mr-4 text-gray-400" />
              <span className="text-gray-600">Full Name:</span>
            </div>
            <span className="font-medium">{detectedProfile.name}</span>
          </div>

          <div className="flex items-center justify-between py-4 border-b border-gray-100">
            <div className="flex items-center">
              <div className="w-6 h-6 mr-4 bg-gray-100 rounded flex items-center justify-center">
                <span className="text-xs">👥</span>
              </div>
              <span className="text-gray-600">Club:</span>
            </div>
            <span className="font-medium">{detectedProfile.club}</span>
          </div>
        </div>
      )}

      <button
        className="w-full bg-red-600 text-white py-4 rounded-xl font-medium text-lg flex items-center justify-center hover:bg-red-700 transition-colors"
        onClick={() => onNavigate("scan")}
      >
        <RefreshCw className="w-5 h-5 mr-2" />
        Scan New ID
      </button>
    </div>

    <BottomNav activeTab="home" onTabChange={onNavigate} />
  </div>
)
