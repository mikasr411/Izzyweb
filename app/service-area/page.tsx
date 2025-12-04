import Link from 'next/link'
import { generateMetadata } from '@/lib/seo'
import { BUSINESS } from '@/lib/constants'

export const metadata = generateMetadata({
  title: 'Service Area | Torres HVAC Serving Fresno, Clovis & Central Valley',
  description: 'Torres HVAC provides expert heating and cooling services throughout Fresno, Clovis, Madera, Sanger, Selma, Kingsburg, and the greater Central Valley area.',
  path: '/service-area',
})

export default function ServiceAreaPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our Service Area
            </h1>
            <p className="text-xl md:text-2xl text-blue-100">
              Proudly serving Fresno, Clovis, and communities throughout the Central Valley.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Cities We Serve
              </h2>
              <p className="text-lg text-gray-700 mb-8">
                Torres HVAC is proud to serve homeowners and businesses throughout Fresno County and the surrounding Central Valley communities. Whether you're in Fresno, Clovis, or one of our other service areas, we're here to help with all your heating and cooling needs.
              </p>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {BUSINESS.serviceArea.map((city, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 rounded-lg p-4 border-2 border-gray-200 hover:border-accent transition-colors"
                  >
                    <h3 className="text-xl font-semibold text-gray-900">{city}</h3>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Services Available in Your Area
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Residential Services</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• AC Repair & Installation</li>
                    <li>• Furnace Repair & Installation</li>
                    <li>• Heat Pump Services</li>
                    <li>• Mini-Split Systems</li>
                    <li>• Indoor Air Quality</li>
                    <li>• Water Heater Services</li>
                    <li>• Maintenance Plans</li>
                  </ul>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Commercial Services</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Commercial HVAC Installation</li>
                    <li>• Rooftop Unit Services</li>
                    <li>• Commercial Maintenance</li>
                    <li>• Energy Efficiency Upgrades</li>
                    <li>• 24/7 Emergency Service</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mb-12 bg-primary text-white rounded-lg p-8">
              <h2 className="text-3xl font-bold mb-4">
                Not Sure If We Serve Your Area?
              </h2>
              <p className="text-xl mb-6 text-blue-100">
                Give us a call! We're always expanding our service area and may be able to help even if your city isn't listed above.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="btn-secondary bg-accent hover:bg-accent-dark text-center">
                  Contact Us
                </Link>
                <a
                  href={`tel:${BUSINESS.phone}`}
                  className="btn-outline border-white text-white hover:bg-white hover:text-primary text-center"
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

