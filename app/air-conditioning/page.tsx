import Link from 'next/link'
import { generateMetadata } from '@/lib/seo'
import { BUSINESS } from '@/lib/constants'

export const metadata = generateMetadata({
  title: 'Air Conditioning Services in Fresno, CA | AC Repair & Installation',
  description: 'Expert AC services in Fresno, Clovis, and the Central Valley. AC repair, installation, and tune-ups. Same-day service available. Call (559) 555-0123.',
  path: '/air-conditioning',
})

export default function AirConditioningPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Air Conditioning Services in Fresno, CA
            </h1>
            <p className="text-xl md:text-2xl text-blue-100">
              Expert AC repair, installation, and maintenance to keep you cool all summer.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our AC Services
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Link href="/air-conditioning/ac-repair" className="bg-gray-50 rounded-lg p-6 hover:border-2 hover:border-accent transition-all">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">AC Repair</h3>
                  <p className="text-gray-700">Fast, reliable AC repair when you need it most. Same-day service available.</p>
                </Link>
                <Link href="/air-conditioning/ac-installation" className="bg-gray-50 rounded-lg p-6 hover:border-2 hover:border-accent transition-all">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">AC Installation</h3>
                  <p className="text-gray-700">Professional AC installation with expert sizing and setup for optimal cooling.</p>
                </Link>
                <Link href="/air-conditioning/ac-tune-up" className="bg-gray-50 rounded-lg p-6 hover:border-2 hover:border-accent transition-all">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">AC Tune-Up</h3>
                  <p className="text-gray-700">Spring tune-ups to prepare your AC for summer and keep it running efficiently.</p>
                </Link>
                <Link href="/maintenance" className="bg-gray-50 rounded-lg p-6 hover:border-2 hover:border-accent transition-all">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Maintenance Plans</h3>
                  <p className="text-gray-700">Join the Torres Comfort Club for preventive maintenance and priority service.</p>
                </Link>
              </div>
            </div>

            <div className="bg-accent text-white rounded-lg p-8 text-center">
              <h2 className="text-3xl font-bold mb-4">
                Need AC Service?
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

