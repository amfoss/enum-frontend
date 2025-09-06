export interface Member {
  id: string
  name: string
  club: string
}

export interface Club {
  name: string
  members: string[]
}

export interface ScanHistoryItem {
  id: string
  name: string
  club: string
  timestamp: string
}

const API_BASE_URL = "https://scanner.biscuitbobby.eu.org"

export const checkApiStatus = async (): Promise<"connected" | "error"> => {
  try {
    const response = await fetch(`${API_BASE_URL}/`)
    const data = await response.json()
    return data.status === "ACTIVE" ? "connected" : "error"
  } catch (error) {
    console.error("API connection failed:", error)
    return "error"
  }
}

export const fetchClubs = async (): Promise<string[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/clubs`)
    if (response.ok) {
      return await response.json()
    }
    return []
  } catch (error) {
    console.error("Failed to fetch clubs:", error)
    return []
  }
}

export const fetchClubDetails = async (clubName: string): Promise<Club | null> => {
  try {
    const response = await fetch(`${API_BASE_URL}/clubs/${clubName}`)
    if (response.ok) {
      return await response.json()
    }
    return null
  } catch (error) {
    console.error("Failed to fetch club details:", error)
    return null
  }
}

export const scanImage = async (file: File): Promise<Member> => {
  const formData = new FormData()
  formData.append("file", file)

  const response = await fetch(`${API_BASE_URL}/scan`, {
    method: "POST",
    body: formData,
  })

  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(errorData.detail || "Failed to scan ID")
  }

  return await response.json()
}

// Local storage functions for scan history
export const getScanHistory = (): ScanHistoryItem[] => {
  if (typeof window === "undefined") return []
  const history = localStorage.getItem("scanHistory")
  return history ? JSON.parse(history) : []
}

export const addToScanHistory = (scan: ScanHistoryItem): void => {
  if (typeof window === "undefined") return
  const history = getScanHistory()
  const newHistory = [scan, ...history]
  localStorage.setItem("scanHistory", JSON.stringify(newHistory))
}

export const clearScanHistory = (): void => {
  if (typeof window === "undefined") return
  localStorage.removeItem("scanHistory")
}
