import babaLogo from '../assets/brand/baba-logo.jpeg'

/* ------------------------------------------------------------------
   BABA CONSTRUCTION — business information
   Fields marked [PLACEHOLDER] were not supplied and should be
   replaced with real values before launch.
------------------------------------------------------------------ */

export const business = {
  name: "BABA CONSTRUCTION",
  legalName: "Nasiroddin Dadamiya Sayyed",
  description: "Residential and commercial contractor",
  tagline:
    "Building homes and commercial spaces you can trust — from the ground up.",
  // WhatsApp number in international format (country code + digits, no symbols)
  // Provided: 8806206695 (India -> country code 91)
  whatsapp: "918806206695",
  whatsappDisplay: "8806206695",
  phone: "8806206695",
  email: "admin@babagroup.co.in",
  social: {
    facebook: "https://www.facebook.com/share/1PrwdWp6fn/",
    instagram:
      "https://www.instagram.com/baba_construction31?knvt=cmltcTF6NG0zMzFv&utm_source=qr",
  },
  address:
    "Balaji Complex, Above VM gym, Paithan MIDC, Chh. Sambhajinagar - 431148",
  addressLine1: "Balaji Complex, Above VM gym",
  addressLine2: "Paithan MIDC, Chh. Sambhajinagar - 431148",
  city: "Chh. Sambhajinagar (Aurangabad), Maharashtra",
  // Service areas
  serviceAreas: [
    "Paithan",
    "Sambhaji Nagar",
    "Jalna",
    "Shevgao",
    "Ambad",
    "Pachod",
    "Shagad Ahmednagar",
  ],
  // Target clients
  targetClients: ["Homeowners", "Developers", "Businesses"],
  stats: [
    { number: "8+", label: "Years of Experience" },
    { number: "120+", label: "Projects Completed" },
    { number: "80+", label: "Clients Served" },
    { number: "25", label: "Team Members" },
  ],
  // Registrations / licences — not supplied, mark as placeholder
  yearsInBusiness: "[PLACEHOLDER] Years in business",
  registrations: "[PLACEHOLDER] Registrations",
  gst: "27FTMPS8867K1ZD",
  rera: "[PLACEHOLDER] RERA",
  // Domain — not confirmed; "babagroup.com or default subdomain"
  domain: "[PLACEHOLDER] babagroup.com or default subdomain",
  // Logo / photos / testimonials — not yet available
  logo: babaLogo,
  logoAlt: "BABA CONSTRUCTION logo",
}

// Default message sent when a visitor starts a WhatsApp chat
export function defaultWhatsAppMessage(context) {
  const firm = business.name
  if (context) {
    return `Hi, I'd like to know more about ${firm} — ${context}`
  }
  return `Hi, I'd like to know more about ${firm}`
}

export const whatsappLink = (context) => {
  const text = encodeURIComponent(defaultWhatsAppMessage(context))
  return `https://wa.me/${business.whatsapp}?text=${text}`
}

export const phoneLink = `tel:${business.phone}`

export const siteMetadata = {
  title: business.name,
  titleSuffix: ` | ${business.name}`,
  description:
    `${business.description} serving ${business.serviceAreas.join(
      ", "
    )}. New construction, renovation, interiors and turnkey projects. ` +
    `Chat with us on WhatsApp ${business.whatsappDisplay}.`,
  url: business.domain.includes("PLACEHOLDER")
    ? "https://example.com"
    : `https://${business.domain}`,
  image: "/og-image.svg",
}
