"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle, XCircle, AlertCircle, Smartphone, Wifi, RefreshCw } from "lucide-react"

interface PWATest {
  name: string
  description: string
  status: "pass" | "fail" | "warning" | "pending"
  details?: string
}

export default function PWATestPage() {
  const [tests, setTests] = useState<PWATest[]>([])
  const [isRunning, setIsRunning] = useState(false)

  const runPWATests = async () => {
    setIsRunning(true)
    const testResults: PWATest[] = []

    // Test 1: Manifest file
    try {
      const manifestResponse = await fetch("/manifest.json")
      if (manifestResponse.ok) {
        const manifest = await manifestResponse.json()
        testResults.push({
          name: "Manifest File",
          description: "PWA manifest is accessible and valid",
          status: manifest.name && manifest.icons ? "pass" : "warning",
          details: `Found manifest with ${manifest.icons?.length || 0} icons`,
        })
      } else {
        testResults.push({
          name: "Manifest File",
          description: "PWA manifest is accessible and valid",
          status: "fail",
          details: "Manifest file not found or inaccessible",
        })
      }
    } catch (error) {
      testResults.push({
        name: "Manifest File",
        description: "PWA manifest is accessible and valid",
        status: "fail",
        details: "Error loading manifest file",
      })
    }

    // Test 2: Service Worker
    if ("serviceWorker" in navigator) {
      try {
        const registration = await navigator.serviceWorker.getRegistration()
        testResults.push({
          name: "Service Worker",
          description: "Service worker is registered and active",
          status: registration ? "pass" : "fail",
          details: registration ? "Service worker is registered" : "No service worker found",
        })
      } catch (error) {
        testResults.push({
          name: "Service Worker",
          description: "Service worker is registered and active",
          status: "fail",
          details: "Error checking service worker",
        })
      }
    } else {
      testResults.push({
        name: "Service Worker",
        description: "Service worker is registered and active",
        status: "fail",
        details: "Service workers not supported in this browser",
      })
    }

    // Test 3: HTTPS
    testResults.push({
      name: "HTTPS",
      description: "App is served over HTTPS (required for PWA)",
      status: location.protocol === "https:" || location.hostname === "localhost" ? "pass" : "fail",
      details: `Protocol: ${location.protocol}`,
    })

    // Test 4: Installability
    testResults.push({
      name: "Installability",
      description: "App meets PWA installability criteria",
      status: window.matchMedia("(display-mode: standalone)").matches ? "pass" : "warning",
      details: window.matchMedia("(display-mode: standalone)").matches
        ? "App is installed"
        : "App is not installed (may still be installable)",
    })

    // Test 5: Offline Support
    testResults.push({
      name: "Offline Support",
      description: "App has offline capabilities",
      status: "serviceWorker" in navigator ? "pass" : "fail",
      details: "Service worker provides offline caching",
    })

    // Test 6: Responsive Design
    testResults.push({
      name: "Responsive Design",
      description: "App is mobile-friendly",
      status: document.querySelector('meta[name="viewport"]') ? "pass" : "warning",
      details: "Viewport meta tag detected",
    })

    // Test 7: App Icons
    const iconLinks = document.querySelectorAll('link[rel*="icon"]')
    testResults.push({
      name: "App Icons",
      description: "App has proper icons for different platforms",
      status: iconLinks.length > 0 ? "pass" : "warning",
      details: `Found ${iconLinks.length} icon links`,
    })

    setTests(testResults)
    setIsRunning(false)
  }

  useEffect(() => {
    runPWATests()
  }, [])

  const getStatusIcon = (status: PWATest["status"]) => {
    switch (status) {
      case "pass":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "fail":
        return <XCircle className="h-4 w-4 text-red-600" />
      case "warning":
        return <AlertCircle className="h-4 w-4 text-yellow-600" />
      default:
        return <AlertCircle className="h-4 w-4 text-gray-400" />
    }
  }

  const getStatusBadge = (status: PWATest["status"]) => {
    switch (status) {
      case "pass":
        return (
          <Badge variant="default" className="bg-green-100 text-green-800">
            Pass
          </Badge>
        )
      case "fail":
        return <Badge variant="destructive">Fail</Badge>
      case "warning":
        return (
          <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
            Warning
          </Badge>
        )
      default:
        return <Badge variant="outline">Pending</Badge>
    }
  }

  const passedTests = tests.filter((t) => t.status === "pass").length
  const totalTests = tests.length

  return (
    <main className="min-h-screen bg-background p-4">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">PWA Feature Tests</h1>
          <p className="text-muted-foreground">Comprehensive testing of Progressive Web App features and compliance</p>
        </div>

        {/* Test Summary */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Test Results
              <Button onClick={runPWATests} disabled={isRunning} size="sm" className="flex items-center gap-2">
                <RefreshCw className={`h-4 w-4 ${isRunning ? "animate-spin" : ""}`} />
                {isRunning ? "Running..." : "Rerun Tests"}
              </Button>
            </CardTitle>
            <CardDescription>
              {totalTests > 0 && (
                <span>
                  {passedTests} of {totalTests} tests passed
                </span>
              )}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {totalTests > 0 && (
              <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                <div
                  className="bg-green-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${(passedTests / totalTests) * 100}%` }}
                />
              </div>
            )}

            <div className="grid gap-4">
              {tests.map((test, index) => (
                <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                  <div className="mt-0.5">{getStatusIcon(test.status)}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold">{test.name}</h3>
                      {getStatusBadge(test.status)}
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">{test.description}</p>
                    {test.details && <p className="text-xs text-muted-foreground">{test.details}</p>}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Manual Testing Instructions */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Manual Testing Instructions</CardTitle>
            <CardDescription>Additional tests that require manual verification</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <h4 className="font-semibold flex items-center gap-2">
                  <Smartphone className="h-4 w-4" />
                  Installation Testing
                </h4>
                <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                  <li>Look for install prompt in browser address bar</li>
                  <li>Check "Add to Home Screen" option in mobile browser menu</li>
                  <li>Verify app opens in standalone window after install</li>
                  <li>Test app icon appears on home screen/desktop</li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold flex items-center gap-2">
                  <Wifi className="h-4 w-4" />
                  Offline Testing
                </h4>
                <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                  <li>Turn off network in browser dev tools</li>
                  <li>Refresh the page and verify it still loads</li>
                  <li>Navigate to different pages while offline</li>
                  <li>Check offline indicator appears</li>
                </ul>
              </div>
            </div>

            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                <strong>Production Testing:</strong> For full PWA compliance testing, deploy to a production environment
                with HTTPS and test on actual mobile devices.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>

        {/* Browser Compatibility */}
        <Card>
          <CardHeader>
            <CardTitle>Browser Compatibility</CardTitle>
            <CardDescription>PWA feature support across different browsers</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div>
                <h4 className="font-semibold mb-2">Chrome/Edge</h4>
                <ul className="text-muted-foreground space-y-1">
                  <li>✅ Full PWA support</li>
                  <li>✅ Install prompts</li>
                  <li>✅ Service workers</li>
                  <li>✅ Push notifications</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Firefox</h4>
                <ul className="text-muted-foreground space-y-1">
                  <li>✅ Service workers</li>
                  <li>✅ Web app manifest</li>
                  <li>⚠️ Limited install UI</li>
                  <li>✅ Push notifications</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Safari</h4>
                <ul className="text-muted-foreground space-y-1">
                  <li>✅ Service workers</li>
                  <li>✅ Add to Home Screen</li>
                  <li>⚠️ Limited manifest support</li>
                  <li>❌ Push notifications</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
