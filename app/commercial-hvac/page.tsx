import Link from 'next/link'
import { generateMetadata } from '@/lib/seo'
import { BUSINESS } from '@/lib/constants'

export const metadata = generateMetadata({
  title: 'Commercial HVAC Services in Fresno, CA | Rooftop Units & Maintenance',
  description: 'Expert commercial HVAC services in Fresno, Clovis, and the Central Valley. Rooftop units, installation, repair, and maintenance for businesses. Call (559) 555-0123.',
  path: '/commercial-hvac',
})

export default function CommercialHVACPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Commercial HVAC Services in Fresno, CA
            </h1>
            <p className="text-xl md:text-2xl text-blue-100">
              Expert commercial heating and cooling solutions for businesses throughout the Central Valley.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Commercial Services
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Rooftop Units</h3>
                  <p className="text-gray-700">Installation, repair, and maintenance of commercial rooftop HVAC units.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Commercial Installation</h3>
                  <p className="text-gray-700">Complete commercial HVAC system design and installation.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Commercial Maintenance</h3>
                  <p className="text-gray-700">Preventive maintenance plans to keep your business comfortable year-round.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Emergency Service</h3>
                  <p className="text-gray-700">24/7 emergency commercial HVAC service to minimize business disruption.</p>
                </div>
              </div>
            </div>

            <div className="bg-accent text-white rounded-lg p-8 text-center">
              <h2 className="text-3xl font-bold mb-4">
                Need Commercial HVAC Service?
              </h2>
              <p className="text-xl mb-6 text-orange-100">
                Contact us for expert commercial heating and cooling solutions.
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

