"use client"
import { useState, useRef } from "react"
import { Camera, RefreshCw, X } from "lucide-react"
import { BottomNav } from "../bottom-nav"
import { useCamera } from "../../hooks/use-camera"
import { scanImage } from "../../lib/api"
import type { Member } from "../../lib/api"

interface HomeViewProps {
  apiStatus: "checking" | "connected" | "error"
  onNavigate: (view: string) => void
  onScanComplete: (member: Member) => void
}

export const HomeView = ({ apiStatus, onNavigate, onScanComplete }: HomeViewProps) => {
  const [isScanning, setIsScanning] = useState(false)
  const [error, setError] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const {
    isCameraActive,
    isVideoReady,
    error: cameraError,
    setError: setCameraError,
    videoRef,
    canvasRef,
    startCamera,
    stopCamera,
    capturePhoto,
  } = useCamera()

  const handleScanImage = async (file: File) => {
    setIsScanning(true)
    setError("")

    try {
      const memberData = await scanImage(file)
      onScanComplete(memberData)
      onNavigate("profile")
    } catch (error: any) {
      setError(error.message || "Network error. Please check if the API is running.")
    } finally {
      setIsScanning(false)
    }
  }

  const handleCapturePhoto = async () => {
    const file = await capturePhoto()
    if (file) {
      handleScanImage(file)
      stopCamera()
    }
  }

  const displayError = error || cameraError

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="text-center py-6 bg-white">
        <h1 className="text-xl font-medium">Home</h1>
        {apiStatus === "error" && (
          <p className="text-red-500 text-sm mt-2">API Disconnected - Check backend endpoint</p>
        )}
        {apiStatus === "connected" && <p className="text-green-500 text-sm mt-2">API Connected</p>}
      </div>

      <div className="px-6 py-8">
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 relative">
          {isScanning && (
            <div className="absolute inset-0 bg-white bg-opacity-95 rounded-2xl flex items-center justify-center z-10">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 relative">
                  <div className="w-16 h-16 border-4 border-blue-200 rounded-full animate-spin border-t-blue-600"></div>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Processing Image</h3>
                <p className="text-gray-600">Scanning ID card and extracting information...</p>
              </div>
            </div>
          )}

          {!isCameraActive ? (
            <div className="text-center mb-8">
              <div className="w-32 h-32 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-8">
                <Camera className="w-16 h-16 text-gray-400" />
              </div>

              <button
                className="bg-black text-white px-8 py-4 rounded-full font-medium text-lg flex items-center justify-center mx-auto hover:bg-gray-800 transition-colors mb-4 disabled:bg-gray-400 disabled:cursor-not-allowed"
                onClick={startCamera}
                disabled={apiStatus !== "connected" || isScanning}
              >
                <Camera className="w-5 h-5 mr-2" />
                Scan User ID
              </button>

              {apiStatus !== "connected" && (
                <p className="text-gray-500 text-sm">Please ensure the FastAPI server is running</p>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold mb-2 text-center">Capture ID Image</h2>
              <p className="text-gray-600 mb-6 text-center">Position the ID card clearly in the camera view</p>

              {/* Camera preview */}
              <div className="relative bg-black rounded-xl overflow-hidden">
                <video ref={videoRef} autoPlay playsInline muted className="w-full h-80 object-cover" />
                <button
                  onClick={stopCamera}
                  className="absolute top-4 right-4 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-colors"
                  aria-label="Close camera"
                >
                  <X className="w-5 h-5" />
                </button>

                {!isVideoReady && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <div className="text-white text-center">
                      <RefreshCw className="w-8 h-8 mx-auto mb-2 animate-spin" />
                      <p>Loading camera...</p>
                      <button
                        onClick={() => {
                          console.log("[log] Retrying camera setup")
                          stopCamera()
                          setTimeout(startCamera, 500)
                        }}
                        className="mt-2 text-sm underline hover:no-underline"
                      >
                        Retry
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Capture button */}
              <div className="flex gap-4">
                <button
                  onClick={handleCapturePhoto}
                  className="flex-1 bg-blue-600 text-white py-4 rounded-xl font-medium text-lg flex items-center justify-center hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                  disabled={isScanning || !isVideoReady}
                >
                  {isScanning ? (
                    <>
                      <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Camera className="w-5 h-5 mr-2" />
                      Capture & Scan
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          <canvas ref={canvasRef} className="hidden" />

          {displayError && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mt-6">
              <p className="text-red-700">{displayError}</p>
              <button
                onClick={() => {
                  setError("")
                  setCameraError("")
                }}
                className="mt-2 text-red-600 underline text-sm"
              >
                Dismiss
              </button>
            </div>
          )}
        </div>
      </div>

      <BottomNav activeTab="home" onTabChange={onNavigate} />
    </div>
  )
}
