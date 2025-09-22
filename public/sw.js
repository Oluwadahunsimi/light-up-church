const CACHE_NAME = "pwa-app-v1"
const OFFLINE_URL = "/offline"

// Resources to cache immediately
const urlsToCache = ["/", "/offline", "/manifest.json", "/icons/icon-192x192.jpg", "/icons/icon-512x512.jpg"]

// Install event - cache essential resources
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => {
        console.log("Opened cache")
        return cache.addAll(urlsToCache)
      })
      .then(() => {
        // Force the waiting service worker to become the active service worker
        return self.skipWaiting()
      }),
  )
})

// Activate event - clean up old caches and claim clients
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all([
        // Delete old caches
        ...cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log("Deleting old cache:", cacheName)
            return caches.delete(cacheName)
          }
        }),
        // Claim all clients
        self.clients.claim(),
      ])
    }),
  )
})

// Fetch event - implement caching strategies
self.addEventListener("fetch", (event) => {
  // Skip cross-origin requests
  if (!event.request.url.startsWith(self.location.origin)) {
    return
  }

  // Handle navigation requests
  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          // If successful, cache the response
          const responseClone = response.clone()
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseClone)
          })
          return response
        })
        .catch(() => {
          // If offline, try to serve from cache
          return caches.match(event.request).then((cachedResponse) => {
            if (cachedResponse) {
              return cachedResponse
            }
            // If no cached version, serve offline page
            return caches.match(OFFLINE_URL)
          })
        }),
    )
    return
  }

  // Handle other requests with cache-first strategy
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        // Serve from cache
        return cachedResponse
      }

      // Not in cache, fetch from network
      return fetch(event.request)
        .then((response) => {
          // Don't cache non-successful responses
          if (!response || response.status !== 200 || response.type !== "basic") {
            return response
          }

          // Cache successful responses
          const responseToCache = response.clone()
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache)
          })

          return response
        })
        .catch(() => {
          // Network failed, check if it's a navigation request
          if (event.request.destination === "document") {
            return caches.match(OFFLINE_URL)
          }
          // For other resources, just fail
          return new Response("Network error", { status: 408 })
        })
    }),
  )
})

// Handle background sync for offline actions
self.addEventListener("sync", (event) => {
  if (event.tag === "background-sync") {
    console.log("Background sync triggered")
    event.waitUntil(
      // Handle any queued actions here
      syncOfflineActions(),
    )
  }
})

// Function to handle offline actions when back online
async function syncOfflineActions() {
  try {
    // Get any stored offline actions from IndexedDB or localStorage
    // This is where you'd implement your offline action queue
    console.log("Syncing offline actions...")

    // Example: Send queued form submissions, sync data, etc.
    // const offlineActions = await getOfflineActions()
    // for (const action of offlineActions) {
    //   await processAction(action)
    // }

    return Promise.resolve()
  } catch (error) {
    console.error("Error syncing offline actions:", error)
    return Promise.reject(error)
  }
}

// Handle push notifications (for future implementation)
self.addEventListener("push", (event) => {
  if (event.data) {
    const data = event.data.json()
    const options = {
      body: data.body,
      icon: "/icons/icon-192x192.jpg",
      badge: "/icons/icon-72x72.jpg",
      vibrate: [100, 50, 100],
      data: {
        dateOfArrival: Date.now(),
        primaryKey: data.primaryKey,
      },
      actions: [
        {
          action: "open",
          title: "Open App",
        },
        {
          action: "close",
          title: "Close",
        },
      ],
    }

    event.waitUntil(self.registration.showNotification(data.title, options))
  }
})

// Handle notification clicks
self.addEventListener("notificationclick", (event) => {
  event.notification.close()

  if (event.action === "open") {
    event.waitUntil(clients.openWindow("/"))
  }
})
