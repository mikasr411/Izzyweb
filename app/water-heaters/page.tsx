import Link from 'next/link'
import { generateMetadata } from '@/lib/seo'
import { BUSINESS } from '@/lib/constants'

export const metadata = generateMetadata({
  title: 'Water Heater Services in Fresno, CA | Tank & Tankless Installation',
  description: 'Expert water heater services in Fresno, Clovis, and the Central Valley. Tank and tankless water heater installation, repair, and maintenance. Call (559) 555-0123.',
  path: '/water-heaters',
})

export default function WaterHeatersPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Water Heater Services in Fresno, CA
            </h1>
            <p className="text-xl md:text-2xl text-blue-100">
              Expert water heater installation, repair, and maintenance for reliable hot water.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Water Heater Services
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Tank Water Heaters</h3>
                  <p className="text-gray-700">Installation, repair, and maintenance of traditional tank water heaters.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Tankless Water Heaters</h3>
                  <p className="text-gray-700">Energy-efficient tankless water heater installation and service.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Water Heater Repair</h3>
                  <p className="text-gray-700">Fast, reliable water heater repair to restore your hot water.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Water Heater Maintenance</h3>
                  <p className="text-gray-700">Regular maintenance to extend the life of your water heater.</p>
                </div>
              </div>
            </div>

            <div className="bg-accent text-white rounded-lg p-8 text-center">
              <h2 className="text-3xl font-bold mb-4">
                Need Water Heater Service?
              </h2>
              <p className="text-xl mb-6 text-orange-100">
                Contact us for expert water heater installation, repair, or maintenance.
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

