import { Metadata } from 'next'

export interface PageSEO {
  title: string
  description: string
  path: string
}

export function generateMetadata({ title, description }: PageSEO): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      locale: 'en_US',
      siteName: 'Torres HVAC',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  }
}

export interface LocalBusinessData {
  name: string
  address: {
    streetAddress: string
    addressLocality: string
    addressRegion: string
    postalCode: string
    addressCountry: string
  }
  telephone: string
  url: string
  openingHours?: string[]
  sameAs?: string[]
}

export function generateLocalBusinessSchema(data: LocalBusinessData) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: data.name,
    address: {
      '@type': 'PostalAddress',
      streetAddress: data.address.streetAddress,
      addressLocality: data.address.addressLocality,
      addressRegion: data.address.addressRegion,
      postalCode: data.address.postalCode,
      addressCountry: data.address.addressCountry,
    },
    telephone: data.telephone,
    url: data.url,
    ...(data.openingHours && { openingHoursSpecification: data.openingHours.map(hours => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: hours.split(' ')[0],
      opens: hours.split(' ')[1],
      closes: hours.split(' ')[2],
    })) }),
    ...(data.sameAs && { sameAs: data.sameAs }),
  }
}

export interface FAQItem {
  question: string
  answer: string
}

export function generateFAQSchema(faqs: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

export interface ServiceData {
  name: string
  description: string
  provider: {
    name: string
    url: string
  }
  areaServed: {
    '@type': 'City'
    name: string
  }[]
  serviceType: string
}

export function generateServiceSchema(data: ServiceData) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: data.name,
    description: data.description,
    provider: {
      '@type': 'LocalBusiness',
      name: data.provider.name,
      url: data.provider.url,
    },
    areaServed: data.areaServed,
    serviceType: data.serviceType,
  }
}

