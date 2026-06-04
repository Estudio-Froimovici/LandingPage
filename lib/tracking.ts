export const GA_MEASUREMENT_ID = "G-XXXXXXXXXX"
export const ADS_ID = "AW-774155809"

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void
    dataLayer: unknown[]
  }
}

export function trackWhatsAppClick() {
  if (typeof window === "undefined") return
  window.gtag?.("event", "conversion", {
    send_to: `${ADS_ID}/yvaZCP-Ut-gBEKHckvEC`,
  })
  window.gtag?.("event", "whatsapp_click", {
    event_category: "engagement",
    event_label: "WhatsApp Click",
  })
}

export function trackFormSubmit() {
  if (typeof window === "undefined") return
  window.gtag?.("event", "conversion", {
    send_to: `${ADS_ID}/d208CPGPxegBEKHckvEC`,
  })
  window.gtag?.("event", "form_submit", {
    event_category: "conversion",
    event_label: "Formulario Enviado",
  })
}
