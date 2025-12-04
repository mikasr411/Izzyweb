import Script from 'next/script'
import Hero from '@/components/Hero'
import TrustBadges from '@/components/TrustBadges'
import ServicesGrid from '@/components/ServicesGrid'
import WhyChoose from '@/components/WhyChoose'
import Offers from '@/components/Offers'
import MaintenanceClub from '@/components/MaintenanceClub'
import Testimonials from '@/components/Testimonials'
import ServiceArea from '@/components/ServiceArea'
import ContactForm from '@/components/ContactForm'
import { generateMetadata } from '@/lib/seo'
import { generateLocalBusinessSchema } from '@/lib/seo'
import { BUSINESS } from '@/lib/constants'

export const metadata = generateMetadata({
  title: 'Torres HVAC | Fresno Heating & Cooling Experts | 24/7 Service',
  description: 'Family-owned HVAC company serving Fresno, Clovis, and the Central Valley. Expert AC repair, furnace installation, heat pumps, and 24/7 emergency service. Call (559) 555-0123.',
  path: '/',
})

export default function HomePage() {
  const localBusinessSchema = generateLocalBusinessSchema({
    name: BUSINESS.name,
    address: {
      streetAddress: BUSINESS.address.street,
      addressLocality: BUSINESS.address.city,
      addressRegion: BUSINESS.address.state,
      postalCode: BUSINESS.address.zip,
      addressCountry: 'US',
    },
    telephone: BUSINESS.phone,
    url: 'https://torreshvac.com', // UPDATE WITH ACTUAL DOMAIN
    openingHours: [
      'Monday 07:00-18:00',
      'Tuesday 07:00-18:00',
      'Wednesday 07:00-18:00',
      'Thursday 07:00-18:00',
      'Friday 07:00-18:00',
      'Saturday 08:00-16:00',
    ],
    sameAs: [
      // UPDATE WITH ACTUAL SOCIAL MEDIA LINKS
      'https://www.facebook.com/torreshvac',
      'https://www.instagram.com/torreshvac',
    ],
  })

  return (
    <>
      <Script
        id="local-business-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <Hero />
      <TrustBadges />
      <ServicesGrid />
      <WhyChoose />
      <Offers />
      <MaintenanceClub />
      <Testimonials />
      <ServiceArea />
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Request Service Today
              </h2>
              <p className="text-lg text-gray-600">
                Fill out the form below or call us directly. We'll get back to you within 24 hours.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}

