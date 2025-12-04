import Script from 'next/script'
import ContactForm from '@/components/ContactForm'
import { generateMetadata, generateLocalBusinessSchema } from '@/lib/seo'
import { BUSINESS } from '@/lib/constants'

export const metadata = generateMetadata({
  title: 'Contact Torres HVAC | Request Service in Fresno, CA',
  description: 'Contact Torres HVAC for heating and cooling services in Fresno, Clovis, and the Central Valley. Call (559) 555-0123 or request service online. 24/7 emergency service available.',
  path: '/contact',
})

export default function ContactPage() {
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
  })

  return (
    <>
      <Script
        id="local-business-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Contact Torres HVAC
            </h1>
            <p className="text-xl md:text-2xl text-blue-100">
              Get in touch for heating, cooling, and air quality services in Fresno and the Central Valley.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Request Service
              </h2>
              <p className="text-gray-700 mb-6">
                Fill out the form below and we'll get back to you within 24 hours. For emergencies, please call us directly.
              </p>
              <ContactForm />
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Get in Touch
              </h2>
              
              <div className="space-y-8 mb-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Phone</h3>
                  <a
                    href={`tel:${BUSINESS.phone}`}
                    className="text-2xl text-accent font-bold hover:underline"
                  >
                    {BUSINESS.phone}
                  </a>
                  <p className="text-gray-600 mt-2">24/7 Emergency Service Available</p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Email</h3>
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="text-lg text-accent font-semibold hover:underline"
                  >
                    {BUSINESS.email}
                  </a>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Address</h3>
                  <p className="text-gray-700">
                    {BUSINESS.address.street}<br />
                    {BUSINESS.address.city}, {BUSINESS.address.state} {BUSINESS.address.zip}
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Business Hours</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>{BUSINESS.hours.weekdays}</li>
                    <li>{BUSINESS.hours.saturday}</li>
                    <li>{BUSINESS.hours.sunday}</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Emergency Service
                </h3>
                <p className="text-gray-700 mb-4">
                  HVAC emergencies don't wait for business hours. If your heat or AC is out, call us anytime—we're available 24/7 for emergency service.
                </p>
                <a
                  href={`tel:${BUSINESS.phone}`}
                  className="btn-primary inline-block"
                >
                  Call Now: {BUSINESS.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

