import Link from 'next/link'
import { generateMetadata } from '@/lib/seo'
import { BUSINESS } from '@/lib/constants'

export const metadata = generateMetadata({
  title: 'Indoor Air Quality Services in Fresno, CA | Air Filtration & Duct Cleaning',
  description: 'Improve your indoor air quality in Fresno and the Central Valley. Air filtration, humidifiers, dehumidifiers, and duct cleaning services. Call (559) 555-0123.',
  path: '/indoor-air-quality',
})

export default function IndoorAirQualityPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Indoor Air Quality Services in Fresno, CA
            </h1>
            <p className="text-xl md:text-2xl text-blue-100">
              Improve the air you breathe with professional air quality solutions.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Indoor Air Quality Services
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Air Filtration</h3>
                  <p className="text-gray-700">Advanced air filtration systems to remove allergens, dust, and pollutants from your home.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Humidifiers & Dehumidifiers</h3>
                  <p className="text-gray-700">Maintain optimal humidity levels for comfort and health throughout the year.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Duct Cleaning</h3>
                  <p className="text-gray-700">Professional duct cleaning to remove dust, debris, and allergens from your HVAC system.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">UV Air Purification</h3>
                  <p className="text-gray-700">UV light systems to kill bacteria, viruses, and mold spores in your air.</p>
                </div>
              </div>
            </div>

            <div className="bg-accent text-white rounded-lg p-8 text-center">
              <h2 className="text-3xl font-bold mb-4">
                Improve Your Indoor Air Quality
              </h2>
              <p className="text-xl mb-6 text-orange-100">
                Contact us to learn more about improving the air quality in your home.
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

