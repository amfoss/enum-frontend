"use client"

import { useState, useEffect } from "react"
import { BottomNav } from "../bottom-nav"
import { getScanHistory, clearScanHistory } from "../../lib/api"
import type { ScanHistoryItem } from "../../lib/api"

interface HistoryViewProps {
  onNavigate: (view: string) => void
}

export const HistoryView = ({ onNavigate }: HistoryViewProps) => {
  const [scanHistory, setScanHistory] = useState<ScanHistoryItem[]>([])

  useEffect(() => {
    setScanHistory(getScanHistory())
  }, [])

  const handleClearHistory = () => {
    clearScanHistory()
    setScanHistory([])
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="text-center py-6 bg-white">
        <h1 className="text-xl font-medium">Scan History</h1>
      </div>

      <div className="px-6 py-6">
        <button
          className="w-full bg-white py-4 rounded-xl border border-gray-200 mb-6 font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          onClick={handleClearHistory}
        >
          Clear History
        </button>

        <div className="space-y-4">
          {scanHistory.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No scan history yet</p>
            </div>
          ) : (
            scanHistory.map((scan, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold mb-2">Scan on {scan.timestamp}</h3>
                <p className="text-gray-600 mb-4">Member: {scan.name}</p>

                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="grid grid-cols-2 gap-4 mb-2 text-sm text-gray-600 font-medium">
                    <span>Roll Number</span>
                    <span>Club</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <span className="font-medium">{scan.id}</span>
                    <span className="font-medium">{scan.club}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <BottomNav activeTab="history" onTabChange={onNavigate} />
    </div>
  )
}
