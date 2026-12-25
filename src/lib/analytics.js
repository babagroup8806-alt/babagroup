/* ------------------------------------------------------------------
   Lightweight analytics helper.
   Sends a whatsapp_click event. Falls back to a console log when no
   analytics provider is configured (no secrets are stored here).
------------------------------------------------------------------ */

let provider = null

export function setAnalyticsProvider(p) {
  provider = p
}

export function trackWhatsAppClick(context = "") {
  const event = {
    name: "whatsapp_click",
    context,
    timestamp: new Date().toISOString(),
  }

  if (provider && provider.track) {
    provider.track(event.name, event)
    return
  }

  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", event.name, { ...event })
    return
  }

  // No provider configured — surface the event in dev only so it is
  // easy to verify during testing without leaking anything.
  if (import.meta.env.DEV) {
    console.log("[whatsapp_click]", event)
  }
}
