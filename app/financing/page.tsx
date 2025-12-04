import Link from 'next/link'
import { generateMetadata } from '@/lib/seo'
import { BUSINESS } from '@/lib/constants'

export const metadata = generateMetadata({
  title: 'HVAC Financing Options | Torres HVAC | Fresno, CA',
  description: 'Flexible financing options for HVAC installations and repairs in Fresno and the Central Valley. Low monthly payments, quick approval. Call (559) 555-0123.',
  path: '/financing',
})

export default function FinancingPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              HVAC Financing Options
            </h1>
            <p className="text-xl md:text-2xl text-blue-100">
              Make your HVAC investment affordable with flexible financing plans.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Why Choose Financing?
              </h2>
              <p className="text-lg text-gray-700 mb-4">
                A new HVAC system is a significant investment, but it's also one that pays for itself through energy savings and improved comfort. We offer flexible financing options to make this investment more manageable for your budget.
              </p>
              <p className="text-lg text-gray-700">
                Don't let upfront costs prevent you from getting the heating and cooling system your home needs. With our financing options, you can enjoy the benefits of a new, efficient HVAC system while spreading the cost over time.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Financing Benefits
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Low Monthly Payments</h3>
                  <p className="text-gray-700">
                    Spread the cost of your HVAC system over time with affordable monthly payments that fit your budget.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Quick Approval</h3>
                  <p className="text-gray-700">
                    Get approved quickly with our trusted financing partners. Many applications are approved the same day.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Competitive Rates</h3>
                  <p className="text-gray-700">
                    We work with reputable lenders to offer competitive interest rates and flexible terms.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">No Hidden Fees</h3>
                  <p className="text-gray-700">
                    Transparent terms with no hidden fees or surprises. You'll know exactly what you're paying upfront.
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-12 bg-primary text-white rounded-lg p-8">
              <h2 className="text-3xl font-bold mb-4">
                What Can Be Financed?
              </h2>
              <ul className="space-y-3 text-lg">
                <li className="flex items-start">
                  <span className="text-accent mr-3 text-xl font-bold">✓</span>
                  <span>New HVAC system installations</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-3 text-xl font-bold">✓</span>
                  <span>Heat pump installations</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-3 text-xl font-bold">✓</span>
                  <span>Mini-split system installations</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-3 text-xl font-bold">✓</span>
                  <span>Furnace and AC replacements</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-3 text-xl font-bold">✓</span>
                  <span>Indoor air quality upgrades</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-3 text-xl font-bold">✓</span>
                  <span>Water heater installations</span>
                </li>
              </ul>
            </div>

            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                How It Works
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-accent text-white rounded-full flex items-center justify-center font-bold">
                    1
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Get a Quote</h3>
                    <p className="text-gray-700">
                      Contact us for a free estimate on your HVAC project. We'll provide detailed pricing and discuss your options.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-accent text-white rounded-full flex items-center justify-center font-bold">
                    2
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Apply for Financing</h3>
                    <p className="text-gray-700">
                      Fill out a simple application with our financing partner. The process is quick and straightforward.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-accent text-white rounded-full flex items-center justify-center font-bold">
                    3
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Get Approved</h3>
                    <p className="text-gray-700">
                      Most applications are approved quickly, often the same day. You'll receive your approval and payment terms.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-accent text-white rounded-full flex items-center justify-center font-bold">
                    4
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Start Your Project</h3>
                    <p className="text-gray-700">
                      Once approved, we can schedule your installation and get started right away.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-accent text-white rounded-lg p-8 text-center">
              <h2 className="text-3xl font-bold mb-4">
                Ready to Learn More About Financing?
              </h2>
              <p className="text-xl mb-6 text-orange-100">
                Contact us today to discuss your HVAC needs and financing options.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="btn-secondary bg-white text-accent hover:bg-gray-100">
                  Request a Quote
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

