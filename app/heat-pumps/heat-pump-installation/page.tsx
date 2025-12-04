import Script from 'next/script'
import Link from 'next/link'
import { generateMetadata, generateFAQSchema, generateServiceSchema, FAQItem } from '@/lib/seo'
import { BUSINESS } from '@/lib/constants'

export const metadata = generateMetadata({
  title: 'Heat Pump Installation in Fresno, CA | Energy-Efficient Heating & Cooling',
  description: 'Expert heat pump installation in Fresno, Clovis, and the Central Valley. Energy-efficient heating and cooling solutions. Rebates available. Call (559) 555-0123.',
  path: '/heat-pumps/heat-pump-installation',
})

export default function HeatPumpInstallationPage() {
  const faqs: FAQItem[] = [
    {
      question: 'What is a heat pump and how does it work?',
      answer: 'A heat pump is an energy-efficient system that provides both heating and cooling. It transfers heat from the air outside (even in cold weather) to heat your home in winter, and reverses the process to cool your home in summer. This makes it more efficient than traditional furnaces and AC units.',
    },
    {
      question: 'Are heat pumps good for Fresno\'s climate?',
      answer: 'Yes! Heat pumps work well in Fresno\'s moderate climate. They\'re highly efficient for both heating and cooling, making them an excellent year-round solution. Many homeowners save significantly on energy bills compared to separate heating and cooling systems.',
    },
    {
      question: 'Are there rebates available for heat pump installation?',
      answer: 'Yes! California offers rebates through programs like TECH Clean California. You may qualify for rebates of up to $3,000 or more when installing an energy-efficient heat pump. We can help you understand what rebates you qualify for.',
    },
    {
      question: 'How long does heat pump installation take?',
      answer: 'Most heat pump installations take one to two days, depending on the complexity of your home\'s ductwork and electrical requirements. We\'ll provide a timeline during your consultation.',
    },
    {
      question: 'What brands do you install?',
      answer: 'We install all major heat pump brands including Carrier, Trane, Lennox, Rheem, and more. We\'ll help you choose the best system for your home and budget.',
    },
  ]

  const serviceSchema = generateServiceSchema({
    name: 'Heat Pump Installation in Fresno, CA',
    description: 'Expert heat pump installation services for residential and commercial properties in Fresno and the Central Valley. Energy-efficient heating and cooling solutions.',
    provider: {
      name: BUSINESS.name,
      url: 'https://torreshvac.com', // UPDATE WITH ACTUAL DOMAIN
    },
    areaServed: BUSINESS.serviceArea.map(city => ({
      '@type': 'City',
      name: city,
    })),
    serviceType: 'Heat Pump Installation',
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
              Heat Pump Installation in Fresno, CA
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Energy-efficient heating and cooling in one system. Perfect for Fresno's climate with potential rebates available.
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
                Why Choose a Heat Pump?
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Energy Efficiency</h3>
                  <p className="text-gray-700">
                    Heat pumps can be 2-3 times more efficient than traditional heating systems, significantly reducing your energy bills.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Year-Round Comfort</h3>
                  <p className="text-gray-700">
                    One system provides both heating and cooling, eliminating the need for separate furnace and AC units.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Rebates Available</h3>
                  <p className="text-gray-700">
                    California offers rebates of up to $3,000 or more for energy-efficient heat pump installations through TECH Clean California.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Environmentally Friendly</h3>
                  <p className="text-gray-700">
                    Heat pumps use electricity to move heat rather than burning fuel, reducing your carbon footprint.
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Heat Pump Installation Process
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-accent text-white rounded-full flex items-center justify-center font-bold">
                    1
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Home Assessment</h3>
                    <p className="text-gray-700">
                      We'll evaluate your home's size, insulation, ductwork, and electrical capacity to determine the right heat pump system.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-accent text-white rounded-full flex items-center justify-center font-bold">
                    2
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">System Selection</h3>
                    <p className="text-gray-700">
                      We'll recommend the best heat pump for your needs and help you understand available rebates and financing options.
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
                      Our certified technicians will install your heat pump system with precision, ensuring optimal performance and efficiency.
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
                      We'll test the system thoroughly and show you how to operate it for maximum comfort and efficiency.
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
                <Link href="/heat-pumps/heat-pump-repair" className="text-accent hover:underline font-semibold">
                  Heat Pump Repair →
                </Link>
                <Link href="/heat-pumps/heat-pump-maintenance" className="text-accent hover:underline font-semibold">
                  Heat Pump Maintenance →
                </Link>
                <Link href="/maintenance" className="text-accent hover:underline font-semibold">
                  Maintenance Plans →
                </Link>
                <Link href="/offers" className="text-accent hover:underline font-semibold">
                  Special Offers & Rebates →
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
                Ready for a Heat Pump? Get Started Today
              </h2>
              <p className="text-xl mb-6 text-orange-100">
                Schedule a free consultation to see if a heat pump is right for your home.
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

