"use client"

import { usePathname } from "next/navigation"
import { useEffect } from "react"
import { checkUrl, gtag, GTM_ID, setBlocked, type TrackingWindow } from "@/lib/analytics"
import { COOKIE_CONSENT_EVENT, COOKIE_CONSENT_STORAGE_KEY, hasConsent } from "@/lib/cookie-consent"

const PRODUCTION_HOSTS = ["makeinvo.com", "www.makeinvo.com"]

let watchingHistory = false

/** Checks every new URL before it is written to history, including query-only and hash-only changes. */
function watchHistory() {
  if (watchingHistory) return
  watchingHistory = true

  for (const method of ["pushState", "replaceState"] as const) {
    const original = window.history[method]
    window.history[method] = function (this: History, ...args: Parameters<History["pushState"]>) {
      if (args[2] != null) checkUrl(new URL(String(args[2]), window.location.href))
      return original.apply(this, args)
    }
  }
  const onChange = () => checkUrl()
  window.addEventListener("popstate", onChange, true)
  window.addEventListener("hashchange", onChange, true)
}

/** A private page of this site can also arrive as the referrer of a full page load. */
function checkReferrer() {
  if (!document.referrer) return
  const referrer = new URL(document.referrer)
  if (PRODUCTION_HOSTS.includes(referrer.hostname)) checkUrl(referrer)
}

function syncTracking() {
  const w = window as unknown as TrackingWindow
  if (!PRODUCTION_HOSTS.includes(window.location.hostname)) return

  watchHistory()
  if (!w.makeinvoGtmLoaded) checkReferrer()
  const allowed = checkUrl() && hasConsent("analytics")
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

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === null || event.key === COOKIE_CONSENT_STORAGE_KEY) syncTracking()
    }

    syncTracking()
    window.addEventListener(COOKIE_CONSENT_EVENT, syncTracking)
    window.addEventListener("storage", onStorage)
    return () => {
      window.removeEventListener(COOKIE_CONSENT_EVENT, syncTracking)
      window.removeEventListener("storage", onStorage)
    }
  }, [pathname])

  return null
}
