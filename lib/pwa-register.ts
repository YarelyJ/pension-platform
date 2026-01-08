export function registerServiceWorker() {
  if (typeof window !== "undefined" && "serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register("/service-worker.js")
        .then((registration) => {
          console.log("[PWA] Service Worker registered:", registration.scope)

          // Check for updates periodically
          setInterval(() => {
            registration.update()
          }, 60000) // Check every minute
        })
        .catch((error) => {
          console.error("[PWA] Service Worker registration failed:", error)
        })
    })
  }
}

export function unregisterServiceWorker() {
  if (typeof window !== "undefined" && "serviceWorker" in navigator) {
    navigator.serviceWorker.ready
      .then((registration) => {
        registration.unregister()
      })
      .catch((error) => {
        console.error("[PWA] Service Worker unregistration failed:", error)
      })
  }
}

// Install prompt
let deferredPrompt: any

export function setupInstallPrompt() {
  if (typeof window === "undefined") return

  window.addEventListener("beforeinstallprompt", (e) => {
    // Prevent the mini-infobar from appearing on mobile
    e.preventDefault()
    // Stash the event so it can be triggered later
    deferredPrompt = e
    // Update UI notify the user they can install the PWA
    console.log("[PWA] Install prompt available")
  })

  window.addEventListener("appinstalled", () => {
    console.log("[PWA] App installed successfully")
    deferredPrompt = null
  })
}

export async function promptInstall() {
  if (!deferredPrompt) {
    console.log("[PWA] Install prompt not available")
    return false
  }

  // Show the install prompt
  deferredPrompt.prompt()

  // Wait for the user to respond to the prompt
  const { outcome } = await deferredPrompt.userChoice

  console.log(`[PWA] User response: ${outcome}`)

  // Clear the saved prompt
  deferredPrompt = null

  return outcome === "accepted"
}
