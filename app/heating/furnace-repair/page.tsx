import Script from 'next/script'
import Link from 'next/link'
import { generateMetadata, generateFAQSchema, generateServiceSchema, FAQItem } from '@/lib/seo'
import { BUSINESS } from '@/lib/constants'

export const metadata = generateMetadata({
  title: 'Furnace Repair in Fresno, CA | Fast & Reliable Heating Repair',
  description: 'Expert furnace repair services in Fresno, Clovis, and the Central Valley. Same-day service available. Licensed technicians, honest pricing. Call (559) 555-0123 for emergency furnace repair.',
  path: '/heating/furnace-repair',
})

export default function FurnaceRepairPage() {
  const faqs: FAQItem[] = [
    {
      question: 'How do I know if my furnace needs repair?',
      answer: 'Common signs include no heat, strange noises (banging, rattling, squealing), frequent cycling, yellow pilot light, high energy bills, or the furnace not turning on. If you notice any of these issues, call a professional immediately.',
    },
    {
      question: 'Do you offer emergency furnace repair?',
      answer: 'Yes! We offer 24/7 emergency furnace repair service. When your heat goes out in the middle of a cold Fresno night, we\'re here to help. Call us anytime for emergency service.',
    },
    {
      question: 'Should I repair or replace my furnace?',
      answer: 'We always recommend repair first when it makes financial sense. If your furnace is over 15 years old, requires frequent repairs, or the repair cost exceeds 50% of replacement, we\'ll discuss replacement options. We\'ll give you honest advice based on your specific situation.',
    },
    {
      question: 'How much does furnace repair cost?',
      answer: 'Furnace repair costs vary depending on the issue. We provide upfront, honest pricing with no hidden fees. After diagnosing the problem, we\'ll give you a clear estimate before any work begins.',
    },
    {
      question: 'What areas do you serve for furnace repair?',
      answer: 'We provide furnace repair services throughout Fresno, Clovis, Madera, Sanger, Selma, Kingsburg, and the greater Central Valley area.',
    },
  ]

  const serviceSchema = generateServiceSchema({
    name: 'Furnace Repair in Fresno, CA',
    description: 'Expert furnace repair services for residential and commercial properties in Fresno and the Central Valley. Fast, reliable, and honest heating repair.',
    provider: {
      name: BUSINESS.name,
      url: 'https://torreshvac.com', // UPDATE WITH ACTUAL DOMAIN
    },
    areaServed: BUSINESS.serviceArea.map(city => ({
      '@type': 'City',
      name: city,
    })),
    serviceType: 'Furnace Repair',
  })

  const faqSchema = generateFAQSchema(faqs)

  return (
    <>
      <Script
        id="service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Furnace Repair in Fresno, CA
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Fast, reliable furnace repair when you need it most. 24/7 emergency service available for Fresno and the Central Valley.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="btn-secondary text-center">
                Request Service
              </Link>
              <a
                href={`tel:${BUSINESS.phone}`}
                className="btn-outline border-white text-white hover:bg-white hover:text-primary text-center"
              >
                Call Now: {BUSINESS.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Signs Your Furnace Needs Repair
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">No Heat</h3>
                  <p className="text-gray-700">
                    If your furnace isn't producing heat, it could be a thermostat issue, pilot light problem, or a faulty ignition system.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Strange Noises</h3>
                  <p className="text-gray-700">
                    Banging, rattling, or squealing sounds often indicate mechanical problems, loose parts, or worn components that need attention.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Yellow Pilot Light</h3>
                  <p className="text-gray-700">
                    A yellow or flickering pilot light can indicate a carbon monoxide risk. Turn off the furnace and call us immediately.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Frequent Cycling</h3>
                  <p className="text-gray-700">
                    If your furnace turns on and off repeatedly, it could be a thermostat issue, dirty filter, or airflow problem.
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Why Choose Torres HVAC for Furnace Repair?
              </h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <span className="text-accent mr-3 text-xl font-bold">✓</span>
                  <div>
                    <strong className="text-gray-900">24/7 Emergency Service:</strong> We know how critical heat is during Fresno winters. We're available around the clock for emergency repairs.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-3 text-xl font-bold">✓</span>
                  <div>
                    <strong className="text-gray-900">Repair Before Replace:</strong> We'll always recommend repair when it makes sense. No unnecessary replacements or upselling.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-3 text-xl font-bold">✓</span>
                  <div>
                    <strong className="text-gray-900">Certified Technicians:</strong> Our team is trained and certified to work on all furnace brands and types.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-3 text-xl font-bold">✓</span>
                  <div>
                    <strong className="text-gray-900">Upfront Pricing:</strong> No surprises. We provide clear estimates before any work begins.
                  </div>
                </li>
              </ul>
            </div>

            <div className="mb-12 bg-gray-50 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Related Services
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <Link href="/heating/furnace-installation" className="text-accent hover:underline font-semibold">
                  Furnace Installation →
                </Link>
                <Link href="/heating/furnace-maintenance" className="text-accent hover:underline font-semibold">
                  Furnace Maintenance →
                </Link>
                <Link href="/maintenance" className="text-accent hover:underline font-semibold">
                  Maintenance Plans →
                </Link>
                <Link href="/offers" className="text-accent hover:underline font-semibold">
                  Special Offers →
                </Link>
              </div>
            </div>

            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Frequently Asked Questions
              </h2>
              <div className="space-y-6">
                {faqs.map((faq, index) => (
                  <div key={index} className="border-b border-gray-200 pb-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {faq.question}
                    </h3>
                    <p className="text-gray-700">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-accent text-white rounded-lg p-8 text-center">
              <h2 className="text-3xl font-bold mb-4">
                Need Furnace Repair? We're Here to Help
              </h2>
              <p className="text-xl mb-6 text-orange-100">
                Don't wait in the cold. Call us now or request service online.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="btn-secondary bg-white text-accent hover:bg-gray-100">
                  Request Service
                </Link>
                <a
                  href={`tel:${BUSINESS.phone}`}
                  className="btn-outline border-white text-white hover:bg-white hover:text-accent"
                >
                  Call {BUSINESS.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

