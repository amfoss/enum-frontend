"use client"

import { useState, useEffect } from "react"
import { HomeView } from "../components/views/home-view"
import { ProfileView } from "../components/views/profile-view"
import { HistoryView } from "../components/views/history-view"
import { SearchView } from "../components/views/search-view"
import { ClubDetailsView } from "../components/views/club-details-view"
import { checkApiStatus, addToScanHistory } from "../lib/api"
import type { Member } from "../lib/api"

const FacialRecognitionApp = () => {
  const [currentView, setCurrentView] = useState("home")
  const [detectedProfile, setDetectedProfile] = useState<Member | null>(null)
  const [apiStatus, setApiStatus] = useState<"checking" | "connected" | "error">("checking")
  const [navigationData, setNavigationData] = useState<any>(null)

  useEffect(() => {
    const initializeApp = async () => {
      const status = await checkApiStatus()
      setApiStatus(status)
    }
    initializeApp()
  }, [])

  const handleScanComplete = (member: Member) => {
    setDetectedProfile(member)

    const newScan = {
      id: member.id,
      name: member.name,
      club: member.club,
      timestamp: new Date().toLocaleString(),
    }
    addToScanHistory(newScan)
  }

  const handleNavigate = (view: string, data?: any) => {
    setCurrentView(view)
    setNavigationData(data)
  }

  switch (currentView) {
    case "profile":
      return <ProfileView detectedProfile={detectedProfile} onNavigate={handleNavigate} />
    case "history":
      return <HistoryView onNavigate={handleNavigate} />
    case "search":
      return <SearchView onNavigate={handleNavigate} />
    case "club-details":
      return <ClubDetailsView clubName={navigationData?.clubName} onNavigate={handleNavigate} />
    default:
      return <HomeView apiStatus={apiStatus} onNavigate={handleNavigate} onScanComplete={handleScanComplete} />
  }
}

export default FacialRecognitionApp
