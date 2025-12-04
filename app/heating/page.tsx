import Link from 'next/link'
import { generateMetadata } from '@/lib/seo'
import { BUSINESS } from '@/lib/constants'

export const metadata = generateMetadata({
  title: 'Heating Services in Fresno, CA | Furnace Repair & Installation',
  description: 'Expert heating services in Fresno, Clovis, and the Central Valley. Furnace repair, installation, and maintenance. 24/7 emergency service. Call (559) 555-0123.',
  path: '/heating',
})

export default function HeatingPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Heating Services in Fresno, CA
            </h1>
            <p className="text-xl md:text-2xl text-blue-100">
              Expert furnace repair, installation, and maintenance to keep your home warm all winter.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Heating Services
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Link href="/heating/furnace-repair" className="bg-gray-50 rounded-lg p-6 hover:border-2 hover:border-accent transition-all">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Furnace Repair</h3>
                  <p className="text-gray-700">Fast, reliable furnace repair when you need it most. 24/7 emergency service available.</p>
                </Link>
                <Link href="/heating/furnace-installation" className="bg-gray-50 rounded-lg p-6 hover:border-2 hover:border-accent transition-all">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Furnace Installation</h3>
                  <p className="text-gray-700">Professional furnace installation with expert sizing and setup for optimal performance.</p>
                </Link>
                <Link href="/heating/furnace-maintenance" className="bg-gray-50 rounded-lg p-6 hover:border-2 hover:border-accent transition-all">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Furnace Maintenance</h3>
                  <p className="text-gray-700">Regular maintenance to keep your furnace running efficiently and safely.</p>
                </Link>
                <Link href="/maintenance" className="bg-gray-50 rounded-lg p-6 hover:border-2 hover:border-accent transition-all">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Maintenance Plans</h3>
                  <p className="text-gray-700">Join the Torres Comfort Club for preventive maintenance and priority service.</p>
                </Link>
              </div>
            </div>

            <div className="bg-accent text-white rounded-lg p-8 text-center">
              <h2 className="text-3xl font-bold mb-4">
                Need Heating Service?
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

