"use client"

import { useState, useRef, useEffect } from "react"

export const useCamera = () => {
  const [isCameraActive, setIsCameraActive] = useState(false)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [isVideoReady, setIsVideoReady] = useState(false)
  const [videoDimensions, setVideoDimensions] = useState({ width: 0, height: 0 })
  const [error, setError] = useState("")

  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Cleanup camera on unmount
  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop())
      }
    }
  }, [stream])

  useEffect(() => {
    if (stream && videoRef.current) {
      console.log("[log] Attaching stream to video element")
      videoRef.current.srcObject = stream

      const video = videoRef.current

      const checkVideoDimensions = () => {
        if (video.videoWidth > 0 && video.videoHeight > 0) {
          console.log("[log] Video ready with dimensions:", video.videoWidth, "x", video.videoHeight)
          setVideoDimensions({ width: video.videoWidth, height: video.videoHeight })
          setIsVideoReady(true)
          return true
        }
        return false
      }

      const waitForVideoDimensions = (attempt = 1, maxAttempts = 10) => {
        console.log("[log] Checking video dimensions, attempt:", attempt)

        if (checkVideoDimensions()) {
          return
        }

        if (attempt < maxAttempts) {
          setTimeout(() => {
            waitForVideoDimensions(attempt + 1, maxAttempts)
          }, 200)
        } else {
          console.warn("[log] Failed to get video dimensions after", maxAttempts, "attempts")
          setError("Camera failed to initialize properly. Please try again.")
        }
      }

      const handleLoadedData = () => {
        console.log("[log] Video loaded data, dimensions:", video.videoWidth, "x", video.videoHeight)
        setTimeout(() => waitForVideoDimensions(), 100)
      }

      const handleCanPlay = () => {
        console.log("[log] Video can play, dimensions:", video.videoWidth, "x", video.videoHeight)
        setTimeout(() => waitForVideoDimensions(), 150)
      }

      const handleLoadedMetadata = () => {
        console.log("[log] Video metadata loaded, dimensions:", video.videoWidth, "x", video.videoHeight)
        setTimeout(() => waitForVideoDimensions(), 50)
      }

      const handleError = (e: Event) => {
        console.error("[log] Video error:", e)
        setError("Video loading failed. Please try again.")
      }

      video.addEventListener("loadedmetadata", handleLoadedMetadata)
      video.addEventListener("loadeddata", handleLoadedData)
      video.addEventListener("canplay", handleCanPlay)
      video.addEventListener("error", handleError)

      return () => {
        video.removeEventListener("loadedmetadata", handleLoadedMetadata)
        video.removeEventListener("loadeddata", handleLoadedData)
        video.removeEventListener("canplay", handleCanPlay)
        video.removeEventListener("error", handleError)
      }
    }
  }, [stream])

  const startCamera = async () => {
    try {
      setError("")
      setIsVideoReady(false)
      console.log("[log] Starting camera...")

      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "environment",
          width: { ideal: 1920, max: 1920 },
          height: { ideal: 1080, max: 1080 },
        },
        audio: false,
      })

      console.log("[log] Camera stream obtained")
      setStream(mediaStream)
      setIsCameraActive(true)
    } catch (error: any) {
      console.error("[log] Camera access failed:", error)
      let errorMessage = "Camera access denied. Please allow camera permissions."

      if (error.name === "NotAllowedError") {
        errorMessage = "Camera permission denied. Please allow camera access and try again."
      } else if (error.name === "NotFoundError") {
        errorMessage = "No camera found. Please use file upload instead."
      } else if (error.name === "NotSupportedError") {
        errorMessage = "Camera not supported by this browser. Please use file upload."
      }

      setError(errorMessage)
      setIsCameraActive(false)
    }
  }

  const stopCamera = () => {
    console.log("[log] Stopping camera")
    if (stream) {
      stream.getTracks().forEach((track) => {
        track.stop()
      })
      setStream(null)
    }
    setIsCameraActive(false)
    setIsVideoReady(false)
    setVideoDimensions({ width: 0, height: 0 })

    if (videoRef.current) {
      videoRef.current.srcObject = null
    }
  }

  const capturePhoto = async (): Promise<File | null> => {
    console.log("[log] Attempting to capture photo, isVideoReady:", isVideoReady)
    console.log("[log] Stored dimensions:", videoDimensions.width, "x", videoDimensions.height)

    if (!videoRef.current || !canvasRef.current) {
      setError("Camera components not ready. Please try again.")
      return null
    }

    const video = videoRef.current

    if (!isVideoReady || videoDimensions.width === 0 || videoDimensions.height === 0) {
      console.log("[log] Video not ready - stored dimensions:", videoDimensions.width, "x", videoDimensions.height)
      setError("Camera not ready. Please wait for the camera to fully load or try reopening it.")
      return null
    }

    try {
      const canvas = canvasRef.current
      canvas.width = videoDimensions.width
      canvas.height = videoDimensions.height

      console.log("[log] Capturing photo with stored dimensions:", canvas.width, "x", canvas.height)

      const ctx = canvas.getContext("2d")
      if (!ctx) {
        setError("Failed to get canvas context.")
        return null
      }

      ctx.drawImage(video, 0, 0, canvas.width, canvas.height)

      return new Promise((resolve) => {
        canvas.toBlob(
          (blob) => {
            if (blob) {
              console.log("[log] Photo captured successfully, size:", blob.size)
              const file = new File([blob], `camera-capture-${Date.now()}.jpg`, {
                type: "image/jpeg",
              })
              resolve(file)
            } else {
              console.error("[log] Failed to create blob from canvas")
              setError("Failed to capture image. Please try again.")
              resolve(null)
            }
          },
          "image/jpeg",
          0.9,
        )
      })
    } catch (error) {
      console.error("[log] Capture failed:", error)
      setError("Failed to capture image. Please try again.")
      return null
    }
  }

  return {
    isCameraActive,
    isVideoReady,
    error,
    setError,
    videoRef,
    canvasRef,
    startCamera,
    stopCamera,
    capturePhoto,
  }
}
