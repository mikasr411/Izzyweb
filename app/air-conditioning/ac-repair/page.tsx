import Script from 'next/script'
import Link from 'next/link'
import { generateMetadata, generateFAQSchema, generateServiceSchema, FAQItem } from '@/lib/seo'
import { BUSINESS } from '@/lib/constants'

export const metadata = generateMetadata({
  title: 'AC Repair in Fresno, CA | Fast & Reliable Air Conditioning Repair',
  description: 'Expert AC repair services in Fresno, Clovis, and the Central Valley. Same-day service available. Licensed technicians, honest pricing. Call (559) 555-0123 for emergency AC repair.',
  path: '/air-conditioning/ac-repair',
})

export default function ACRepairPage() {
  const faqs: FAQItem[] = [
    {
      question: 'How do I know if my AC needs repair?',
      answer: 'Common signs include warm air blowing from vents, strange noises, unusual odors, high energy bills, frequent cycling, or the unit not turning on. If you notice any of these issues, it\'s best to call a professional for diagnosis.',
    },
    {
      question: 'Do you offer same-day AC repair service?',
      answer: 'Yes! We understand that AC problems can\'t wait, especially during Fresno\'s hot summers. We offer same-day and emergency AC repair services. Call us and we\'ll schedule a technician as soon as possible.',
    },
    {
      question: 'How much does AC repair cost?',
      answer: 'AC repair costs vary depending on the issue. We provide upfront, honest pricing with no hidden fees. After diagnosing the problem, we\'ll give you a clear estimate before any work begins. We always recommend repair when it makes financial sense, and replacement only when necessary.',
    },
    {
      question: 'What areas do you serve for AC repair?',
      answer: 'We provide AC repair services throughout Fresno, Clovis, Madera, Sanger, Selma, Kingsburg, and the greater Central Valley area.',
    },
    {
      question: 'Do you repair all AC brands?',
      answer: 'Yes, our certified technicians are trained to work on all major AC brands including Carrier, Trane, Lennox, Rheem, Goodman, and more. We have the expertise and parts to handle most air conditioning systems.',
    },
  ]

  const serviceSchema = generateServiceSchema({
    name: 'AC Repair in Fresno, CA',
    description: 'Expert air conditioning repair services for residential and commercial properties in Fresno and the Central Valley. Fast, reliable, and honest AC repair.',
    provider: {
      name: BUSINESS.name,
      url: 'https://torreshvac.com', // UPDATE WITH ACTUAL DOMAIN
    },
    areaServed: BUSINESS.serviceArea.map(city => ({
      '@type': 'City',
      name: city,
    })),
    serviceType: 'Air Conditioning Repair',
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
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              AC Repair in Fresno, CA
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Fast, reliable air conditioning repair when you need it most. Same-day service available for Fresno and the Central Valley.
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

      {/* Main Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            {/* Symptoms Section */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Signs Your AC Needs Repair
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Warm Air</h3>
                  <p className="text-gray-700">
                    If your AC is blowing warm or room-temperature air, it could indicate a refrigerant leak, compressor issue, or airflow problem.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Strange Noises</h3>
                  <p className="text-gray-700">
                    Grinding, squealing, or banging sounds often signal mechanical problems that need immediate attention.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">High Energy Bills</h3>
                  <p className="text-gray-700">
                    A sudden spike in your electricity bill may indicate your AC is working harder than it should due to a malfunction.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Frequent Cycling</h3>
                  <p className="text-gray-700">
                    If your AC turns on and off repeatedly, it could be a thermostat issue, dirty filter, or refrigerant problem.
                  </p>
                </div>
              </div>
            </div>

            {/* Why Choose Section */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Why Choose Torres HVAC for AC Repair?
              </h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <span className="text-accent mr-3 text-xl font-bold">✓</span>
                  <div>
                    <strong className="text-gray-900">Fast Response:</strong> Same-day and emergency AC repair service available. We know Fresno summers are brutal—we won't leave you without cool air.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-3 text-xl font-bold">✓</span>
                  <div>
                    <strong className="text-gray-900">Honest Diagnosis:</strong> We'll always recommend repair first when it makes sense. No upselling or unnecessary replacements.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-3 text-xl font-bold">✓</span>
                  <div>
                    <strong className="text-gray-900">Certified Technicians:</strong> Our team is trained and certified to work on all major AC brands and models.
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

            {/* Process Section */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                What to Expect
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-accent text-white rounded-full flex items-center justify-center font-bold">
                    1
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Schedule Your Service</h3>
                    <p className="text-gray-700">
                      Call us or request service online. We'll schedule a convenient time, or come out same-day for emergencies.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-accent text-white rounded-full flex items-center justify-center font-bold">
                    2
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Thorough Diagnosis</h3>
                    <p className="text-gray-700">
                      Our technician will inspect your AC system, identify the problem, and explain what needs to be fixed.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-accent text-white rounded-full flex items-center justify-center font-bold">
                    3
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Clear Estimate</h3>
                    <p className="text-gray-700">
                      You'll receive an upfront estimate with no hidden fees. We'll discuss repair vs. replacement options if applicable.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-accent text-white rounded-full flex items-center justify-center font-bold">
                    4
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Quality Repair</h3>
                    <p className="text-gray-700">
                      Once approved, we'll complete the repair efficiently and test your system to ensure it's working properly.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Internal Links */}
            <div className="mb-12 bg-gray-50 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Related Services
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <Link href="/air-conditioning/ac-installation" className="text-accent hover:underline font-semibold">
                  AC Installation →
                </Link>
                <Link href="/air-conditioning/ac-tune-up" className="text-accent hover:underline font-semibold">
                  AC Tune-Up →
                </Link>
                <Link href="/maintenance" className="text-accent hover:underline font-semibold">
                  Maintenance Plans →
                </Link>
                <Link href="/offers" className="text-accent hover:underline font-semibold">
                  Special Offers →
                </Link>
              </div>
            </div>

            {/* FAQ Section */}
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

            {/* CTA Section */}
            <div className="bg-accent text-white rounded-lg p-8 text-center">
              <h2 className="text-3xl font-bold mb-4">
                Need AC Repair? We're Here to Help
              </h2>
              <p className="text-xl mb-6 text-orange-100">
                Don't suffer through another hot day. Call us now or request service online.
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

