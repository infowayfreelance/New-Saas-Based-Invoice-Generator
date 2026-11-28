// Public identifiers for makeinvo.com.
export const GTM_ID = "GTM-MH7RXN4H"
export const GA_MEASUREMENT_ID = "G-HN4SF7MB2S"

export type AnalyticsEvent =
  | "sign_up"
  | "invoice_pdf_download"
  | "invoice_created"
  | "invoice_whatsapp_share"
  | "checkout_click"
  | "contact_form_success"

export type TrackingWindow = Window & {
  dataLayer?: unknown[]
  makeinvoGtmLoaded?: boolean
  makeinvoTrackingBlocked?: boolean
}

const PRIVATE_PATH = /^\/+(admin|billing|invoice|auth|api|reset-password)(\/|$)/i
// A record UUID is the access token of the shared invoice link, so no URL containing one is measured.
const RECORD_ID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i
const PRIVATE_PARAM = /[?&#;](code|token|token_hash|access_token|refresh_token|session_id|email)=/i

// Once a private URL was seen, it could reappear as a referrer, so stay off until the next full page load.
let sawPrivateUrl = false

/** Decodes repeatedly so encoded keys, paths and nested redirect URLs are inspected. Null if malformed. */
function decodeUrlPart(value: string): string | null {
  let decoded: string
  try {
    decoded = decodeURIComponent(value)
  } catch {
    return null
  }
  for (let i = 0; i < 3; i++) {
    try {
      decoded = decodeURIComponent(decoded)
    } catch {
      break
    }
  }
  return decoded
}

function isPrivateUrl(url: { pathname: string; search: string; hash: string }) {
  const path = decodeUrlPart(url.pathname)
  const rest = decodeUrlPart(url.search + url.hash)
  if (path === null || rest === null) return true
  return PRIVATE_PATH.test(path) || RECORD_ID.test(path + rest) || PRIVATE_PARAM.test(rest)
}

export function gtag(..._args: unknown[]) {
  // Google's consent commands must be queued as an arguments object.
  // eslint-disable-next-line prefer-rest-params
  ;(window as unknown as TrackingWindow).dataLayer!.push(arguments)
}

export function setBlocked(blocked: boolean) {
  ;(window as unknown as TrackingWindow).makeinvoTrackingBlocked = blocked
  ;(window as unknown as Record<string, boolean>)[`ga-disable-${GA_MEASUREMENT_ID}`] = blocked
}

/** Inspects a URL (default: the current one). Returns false, and turns measurement off, once any was private. */
export function checkUrl(url: { pathname: string; search: string; hash: string } = window.location) {
  if (!sawPrivateUrl && isPrivateUrl(url)) {
    sawPrivateUrl = true
    setBlocked(true)
    const w = window as unknown as TrackingWindow
    if (w.makeinvoGtmLoaded) gtag("consent", "update", { analytics_storage: "denied" })
  }
  if (sawPrivateUrl) setBlocked(true)
  return !sawPrivateUrl
}

/** Queues an event name only (no form values or record IDs), and only while measurement is allowed. */
export function trackEvent(event: AnalyticsEvent) {
  if (typeof window === "undefined" || !checkUrl()) return
  const w = window as unknown as TrackingWindow
  if (!w.makeinvoGtmLoaded || w.makeinvoTrackingBlocked) return
  w.dataLayer?.push({ event })
}
