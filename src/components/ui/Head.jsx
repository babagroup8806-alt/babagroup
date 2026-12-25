/* ------------------------------------------------------------------
   Head manager for per-page SEO meta tags.
   Call update() from each route's layout/component with the page's
   title, description and Open Graph data. Falls back to site defaults.
------------------------------------------------------------------ */

import { useEffect } from 'react'
import { business, siteMetadata } from '../../data/business'

export function Head({ title, description, type = 'website', image, path = '' }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title}${siteMetadata.titleSuffix}`
      : siteMetadata.title

    document.title = fullTitle

    const set = (name, value) => {
      if (!value) return
      let el = document.querySelector(`meta[name="${name}"]`)
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute('name', name)
        document.head.appendChild(el)
      }
      el.setAttribute('content', value)
    }

    const setProp = (property, value) => {
      if (!value) return
      let el = document.querySelector(`meta[property="${property}"]`)
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute('property', property)
        document.head.appendChild(el)
      }
      el.setAttribute('content', value)
    }

    const url = new URL(path, siteMetadata.url).href
    const ogImage = image || siteMetadata.image

    set('description', description || siteMetadata.description)
    setProp('og:title', fullTitle)
    setProp('og:description', description || siteMetadata.description)
    setProp('og:type', type)
    setProp('og:url', url)
    setProp('og:image', ogImage)
    setProp('og:site_name', business.name)
    setProp('twitter:card', 'summary_large_image')
    setProp('twitter:title', fullTitle)
    setProp('twitter:description', description || siteMetadata.description)
    setProp('twitter:image', ogImage)
  }, [title, description, type, image, path])

  return null
}

/* ------------------------------------------------------------------
   LocalBusiness structured data (JSON-LD) for SEO.
------------------------------------------------------------------ */

export function BusinessSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: business.name,
    legalName: business.legalName,
    taxID: business.gst,
    description: business.description,
    image: siteMetadata.image,
    telephone: business.phone,
    email: business.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.addressLine1,
      addressLocality: business.addressLine2,
      addressRegion: business.city,
      addressCountry: 'IN',
    },
    areaServed: business.serviceAreas.map((a) => ({ '@type': 'City', name: a })),
    url: siteMetadata.url,
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
