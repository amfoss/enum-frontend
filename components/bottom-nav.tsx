"use client"

import { Clock, Grid3X3 } from "lucide-react"

interface BottomNavProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

export const BottomNav = ({ activeTab, onTabChange }: BottomNavProps) => (
  <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around py-3 z-50">
    <button
      className={`flex flex-col items-center ${activeTab === "home" ? "text-blue-600" : "text-gray-400"}`}
      onClick={() => onTabChange("home")}
    >
      <div className="w-6 h-6 mb-1">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
        </svg>
      </div>
      {activeTab === "home" && <div className="w-8 h-0.5 bg-blue-600 rounded-full"></div>}
    </button>
    <button
      className={`flex flex-col items-center ${activeTab === "history" ? "text-blue-600" : "text-gray-400"}`}
      onClick={() => onTabChange("history")}
    >
      <Clock className="w-6 h-6 mb-1" />
      {activeTab === "history" && <div className="w-8 h-0.5 bg-blue-600 rounded-full"></div>}
    </button>
    <button
      className={`flex flex-col items-center ${activeTab === "search" ? "text-blue-600" : "text-gray-400"}`}
      onClick={() => onTabChange("search")}
    >
      <Grid3X3 className="w-6 h-6 mb-1" />
      {activeTab === "search" && <div className="w-8 h-0.5 bg-blue-600 rounded-full"></div>}
    </button>
  </div>
)
