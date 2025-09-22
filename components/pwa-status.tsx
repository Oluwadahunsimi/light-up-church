"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, AlertCircle, Wifi, WifiOff } from "lucide-react"

export function PWAStatus() {
  const [isOnline, setIsOnline] = useState(true)
  const [isInstalled, setIsInstalled] = useState(false)
  const [serviceWorkerReady, setServiceWorkerReady] = useState(false)

  useEffect(() => {
    // Check online status
    const updateOnlineStatus = () => {
      setIsOnline(navigator.onLine)
    }

    // Check if app is installed
    const checkIfInstalled = () => {
      if (window.matchMedia("(display-mode: standalone)").matches) {
        setIsInstalled(true)
      }
    }

    // Check service worker status
    const checkServiceWorker = () => {
      if ("serviceWorker" in navigator) {
        navigator.serviceWorker.ready.then(() => {
          setServiceWorkerReady(true)
        })
      }
    }

    updateOnlineStatus()
    checkIfInstalled()
    checkServiceWorker()

    window.addEventListener("online", updateOnlineStatus)
    window.addEventListener("offline", updateOnlineStatus)

    return () => {
      window.removeEventListener("online", updateOnlineStatus)
      window.removeEventListener("offline", updateOnlineStatus)
    }
  }, [])

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {/* Online/Offline Status */}
      <Badge variant={isOnline ? "default" : "destructive"} className="flex items-center gap-1">
        {isOnline ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
        {isOnline ? "Online" : "Offline"}
      </Badge>

      {/* Installation Status */}
      {isInstalled && (
        <Badge variant="secondary" className="flex items-center gap-1">
          <CheckCircle className="h-3 w-3" />
          Installed
        </Badge>
      )}

      {/* Service Worker Status */}
      <Badge variant={serviceWorkerReady ? "default" : "outline"} className="flex items-center gap-1">
        {serviceWorkerReady ? <CheckCircle className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
        SW {serviceWorkerReady ? "Ready" : "Loading"}
      </Badge>
    </div>
  )
}
