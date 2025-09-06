"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Camera, RefreshCw, X } from "lucide-react"
import { BottomNav } from "../bottom-nav"
import { useCamera } from "../../hooks/use-camera"
import { scanImage } from "../../lib/api"
import type { Member } from "../../lib/api"

interface ScanViewProps {
  apiStatus: "checking" | "connected" | "error"
  onNavigate: (view: string) => void
  onScanComplete: (member: Member) => void
}

export const ScanView = ({ apiStatus, onNavigate, onScanComplete }: ScanViewProps) => {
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

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file && file.type.startsWith("image/")) {
      handleScanImage(file)
    } else {
      setError("Please select a valid image file")
    }
    event.target.value = ""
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
        <h1 className="text-xl font-medium">Scan User ID</h1>
      </div>

      <div className="px-6 py-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6 relative">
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

          <h2 className="text-2xl font-semibold mb-2">Capture ID Image</h2>
          <p className="text-gray-600 mb-6">Use your camera or upload an image file containing a ID card.</p>

          {!isCameraActive ? (
            <div className="space-y-4">
              {/* Camera option */}
              <div className="border-2 border-dashed border-blue-300 rounded-xl p-8 text-center">
                <Camera className="w-16 h-16 mx-auto text-blue-500 mb-4" />
                <p className="text-gray-600 mb-4">Use camera to capture ID card</p>
                <button
                  onClick={startCamera}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:bg-gray-400 disabled:cursor-not-allowed"
                  disabled={isScanning || apiStatus !== "connected"}
                >
                  <Camera className="w-5 h-5 inline mr-2" />
                  Open Camera
                </button>
              </div>

              {/*
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
                <Upload className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                <p className="text-gray-600 mb-4">Or upload an image file</p>
                <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept="image/*" className="hidden" />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors font-medium disabled:bg-gray-400 disabled:cursor-not-allowed"
                  disabled={isScanning || apiStatus !== "connected"}
                >
                  <Upload className="w-5 h-5 inline mr-2" />
                  Choose File
                </button>
              </div>*/}
            </div>
          ) : (
            <div className="space-y-4">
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

              <p className="text-center text-gray-600 text-sm">
                Position the ID card clearly in the camera view and tap capture
              </p>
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
