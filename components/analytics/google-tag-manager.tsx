"use client"

import { usePathname } from "next/navigation"
import { useEffect } from "react"
import { GA_MEASUREMENT_ID, GTM_ID, type TrackingWindow } from "@/lib/analytics"
import { COOKIE_CONSENT_EVENT, COOKIE_CONSENT_STORAGE_KEY, hasConsent } from "@/lib/cookie-consent"

const PRODUCTION_HOSTS = ["makeinvo.com", "www.makeinvo.com"]

// A record UUID is the access token of the shared invoice link, so no URL containing one is measured.
const PRIVATE_PATH = /^\/(admin|billing|invoice|auth|api|reset-password)(\/|$)|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i
const PRIVATE_QUERY = /[?&#](code|token|token_hash|access_token|refresh_token|session_id|email)=/i

// Once a private URL was shown, it could reappear as a referrer, so stay off until the next full page load.
let sawPrivateUrl = false

function setBlocked(blocked: boolean) {
  ;(window as unknown as TrackingWindow).makeinvoTrackingBlocked = blocked
  ;(window as unknown as Record<string, boolean>)[`ga-disable-${GA_MEASUREMENT_ID}`] = blocked
}

function checkUrl(pathname: string) {
  if (PRIVATE_PATH.test(pathname) || PRIVATE_QUERY.test(window.location.search + window.location.hash)) {
    sawPrivateUrl = true
    setBlocked(true)
  }
}

function gtag(..._args: unknown[]) {
  // Google's consent commands must be queued as an arguments object.
  // eslint-disable-next-line prefer-rest-params
  ;(window as unknown as TrackingWindow).dataLayer!.push(arguments)
}

function syncTracking() {
  const w = window as unknown as TrackingWindow
  if (!PRODUCTION_HOSTS.includes(window.location.hostname)) return

  checkUrl(window.location.pathname)
  const allowed = !sawPrivateUrl && hasConsent("analytics")
  setBlocked(!allowed)

  if (w.makeinvoGtmLoaded) {
    gtag("consent", "update", { analytics_storage: allowed ? "granted" : "denied" })
    return
  }
  if (!allowed) return

  w.makeinvoGtmLoaded = true
  w.dataLayer = w.dataLayer || []
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
  })
  gtag("consent", "update", { analytics_storage: "granted" })
  w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" })

  const script = document.createElement("script")
  script.async = true
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`
  document.head.appendChild(script)
}

export function GoogleTagManager() {
  const pathname = usePathname()

  // Block measurement during render, before the router writes a private URL to history.
  if (typeof window !== "undefined") checkUrl(pathname)

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === null || event.key === COOKIE_CONSENT_STORAGE_KEY) syncTracking()
    }
    const onPopState = () => checkUrl(window.location.pathname)

    syncTracking()
    window.addEventListener(COOKIE_CONSENT_EVENT, syncTracking)
    window.addEventListener("storage", onStorage)
    window.addEventListener("popstate", onPopState, true)
    return () => {
      window.removeEventListener(COOKIE_CONSENT_EVENT, syncTracking)
      window.removeEventListener("storage", onStorage)
      window.removeEventListener("popstate", onPopState, true)
    }
  }, [pathname])

  return null
}
