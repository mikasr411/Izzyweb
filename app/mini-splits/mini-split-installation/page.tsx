import Script from 'next/script'
import Link from 'next/link'
import { generateMetadata, generateFAQSchema, generateServiceSchema, FAQItem } from '@/lib/seo'
import { BUSINESS } from '@/lib/constants'

export const metadata = generateMetadata({
  title: 'Mini-Split Installation in Fresno, CA | Ductless HVAC Systems',
  description: 'Expert mini-split installation in Fresno, Clovis, and the Central Valley. Ductless heating and cooling solutions. Perfect for additions, garages, and homes without ducts. Call (559) 555-0123.',
  path: '/mini-splits/mini-split-installation',
})

export default function MiniSplitInstallationPage() {
  const faqs: FAQItem[] = [
    {
      question: 'What is a mini-split system?',
      answer: 'A mini-split (ductless mini-split) is a heating and cooling system that doesn\'t require ductwork. It consists of an outdoor compressor unit and one or more indoor air handlers. Each indoor unit can be controlled independently, providing zoned comfort.',
    },
    {
      question: 'When is a mini-split a good choice?',
      answer: 'Mini-splits are perfect for home additions, garages, workshops, homes without existing ductwork, or when you want zoned temperature control. They\'re also great for older homes where adding ductwork would be difficult or expensive.',
    },
    {
      question: 'How many indoor units do I need?',
      answer: 'The number of indoor units depends on your home\'s layout and your comfort needs. We\'ll assess your space and recommend the best configuration. One outdoor unit can typically support up to 4-5 indoor units.',
    },
    {
      question: 'Are mini-splits energy efficient?',
      answer: 'Yes! Mini-splits are highly energy efficient because they don\'t lose energy through ductwork. They can be 30% more efficient than traditional central systems. Many qualify for California rebates.',
    },
    {
      question: 'How long does mini-split installation take?',
      answer: 'Most mini-split installations take one to two days, depending on the number of indoor units and the complexity of the installation. We\'ll provide a timeline during your consultation.',
    },
  ]

  const serviceSchema = generateServiceSchema({
    name: 'Mini-Split Installation in Fresno, CA',
    description: 'Expert ductless mini-split installation services for residential and commercial properties in Fresno and the Central Valley. Perfect for homes without ductwork.',
    provider: {
      name: BUSINESS.name,
      url: 'https://torreshvac.com', // UPDATE WITH ACTUAL DOMAIN
    },
    areaServed: BUSINESS.serviceArea.map(city => ({
      '@type': 'City',
      name: city,
    })),
    serviceType: 'Mini-Split Installation',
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
              Mini-Split Installation in Fresno, CA
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Ductless heating and cooling solutions perfect for additions, garages, and homes without existing ductwork.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="btn-secondary text-center">
                Request Quote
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
                Benefits of Mini-Split Systems
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">No Ductwork Required</h3>
                  <p className="text-gray-700">
                    Perfect for homes without existing ducts, additions, or spaces where adding ductwork would be difficult or expensive.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Zoned Comfort</h3>
                  <p className="text-gray-700">
                    Each indoor unit operates independently, allowing you to control temperatures in different rooms or zones.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Energy Efficient</h3>
                  <p className="text-gray-700">
                    Without ductwork losses, mini-splits can be 30% more efficient than traditional central systems, saving you money on energy bills.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Easy Installation</h3>
                  <p className="text-gray-700">
                    Installation is typically faster and less invasive than traditional systems, with minimal disruption to your home.
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Mini-Split Installation Process
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-accent text-white rounded-full flex items-center justify-center font-bold">
                    1
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Site Assessment</h3>
                    <p className="text-gray-700">
                      We'll evaluate your space to determine the best locations for indoor and outdoor units, considering airflow, aesthetics, and efficiency.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-accent text-white rounded-full flex items-center justify-center font-bold">
                    2
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">System Design</h3>
                    <p className="text-gray-700">
                      We'll design a system that meets your comfort needs, whether it's a single-zone or multi-zone configuration.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-accent text-white rounded-full flex items-center justify-center font-bold">
                    3
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Professional Installation</h3>
                    <p className="text-gray-700">
                      Our certified technicians will install your mini-split system with precision, ensuring proper mounting, refrigerant lines, and electrical connections.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-accent text-white rounded-full flex items-center justify-center font-bold">
                    4
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Testing & Training</h3>
                    <p className="text-gray-700">
                      We'll test the system thoroughly and show you how to use the remote controls and programmable settings.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-12 bg-gray-50 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Related Services
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <Link href="/mini-splits/mini-split-repair" className="text-accent hover:underline font-semibold">
                  Mini-Split Repair →
                </Link>
                <Link href="/maintenance" className="text-accent hover:underline font-semibold">
                  Maintenance Plans →
                </Link>
                <Link href="/offers" className="text-accent hover:underline font-semibold">
                  Special Offers & Rebates →
                </Link>
                <Link href="/financing" className="text-accent hover:underline font-semibold">
                  Financing Options →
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
                Ready for a Mini-Split? Get Started Today
              </h2>
              <p className="text-xl mb-6 text-orange-100">
                Schedule a free consultation to see if a mini-split is right for your space.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="btn-secondary bg-white text-accent hover:bg-gray-100">
                  Request Quote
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

