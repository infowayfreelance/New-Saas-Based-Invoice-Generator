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

/** Queues an event name only (no form values or record IDs), and only while measurement is allowed. */
export function trackEvent(event: AnalyticsEvent) {
  if (typeof window === "undefined") return
  const w = window as unknown as TrackingWindow
  if (!w.makeinvoGtmLoaded || w.makeinvoTrackingBlocked) return
  w.dataLayer?.push({ event })
}
