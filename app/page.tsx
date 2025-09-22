import { PWAInstallPrompt } from "@/components/pwa-install-prompt"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Download, Smartphone, Wifi, Bell } from "lucide-react"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <PWAInstallPrompt />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 text-balance">Welcome to My PWA App</h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              A Progressive Web App built with Next.js that works offline and can be installed on your device.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="flex items-center gap-2">
                <Download className="h-5 w-5" />
                Get Started
              </Button>
              <Button variant="outline" size="lg">
                Learn More
              </Button>
            </div>
          </div>

          {/* PWA Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Smartphone className="h-5 w-5" />
                  Installable
                </CardTitle>
                <CardDescription>Install this app on your desktop or mobile device for quick access</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Works like a native app with its own icon and window, without browser chrome.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wifi className="h-5 w-5" />
                  Offline Ready
                </CardTitle>
                <CardDescription>Continue using the app even when you're offline</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Essential features cached locally for seamless offline experience.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Push Notifications
                </CardTitle>
                <CardDescription>Stay updated with important notifications</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Receive timely updates and alerts even when the app isn't open.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Installation Instructions */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>How to Install</CardTitle>
              <CardDescription>Follow these steps to install the app on your device</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Desktop (Chrome/Edge)</h4>
                  <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
                    <li>Look for the install button in the address bar</li>
                    <li>Click "Install" when prompted</li>
                    <li>The app will open in its own window</li>
                  </ol>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Mobile (Android)</h4>
                  <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
                    <li>Tap the menu button (three dots)</li>
                    <li>Select "Add to Home Screen"</li>
                    <li>Confirm the installation</li>
                  </ol>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* PWA Status Indicator */}
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              PWA Status: <span className="font-mono text-green-600">Ready for Installation</span>
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
