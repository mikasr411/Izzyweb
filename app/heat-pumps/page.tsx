import Link from 'next/link'
import { generateMetadata } from '@/lib/seo'
import { BUSINESS } from '@/lib/constants'

export const metadata = generateMetadata({
  title: 'Heat Pump Services in Fresno, CA | Installation & Repair',
  description: 'Expert heat pump services in Fresno, Clovis, and the Central Valley. Energy-efficient heating and cooling solutions. Rebates available. Call (559) 555-0123.',
  path: '/heat-pumps',
})

export default function HeatPumpsPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Heat Pump Services in Fresno, CA
            </h1>
            <p className="text-xl md:text-2xl text-blue-100">
              Energy-efficient heating and cooling in one system. Perfect for Fresno's climate.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Heat Pump Services
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Link href="/heat-pumps/heat-pump-installation" className="bg-gray-50 rounded-lg p-6 hover:border-2 hover:border-accent transition-all">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Heat Pump Installation</h3>
                  <p className="text-gray-700">Professional heat pump installation with expert sizing and setup. Rebates available.</p>
                </Link>
                <Link href="/heat-pumps/heat-pump-repair" className="bg-gray-50 rounded-lg p-6 hover:border-2 hover:border-accent transition-all">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Heat Pump Repair</h3>
                  <p className="text-gray-700">Fast, reliable heat pump repair to restore your heating and cooling.</p>
                </Link>
                <Link href="/heat-pumps/heat-pump-maintenance" className="bg-gray-50 rounded-lg p-6 hover:border-2 hover:border-accent transition-all">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Heat Pump Maintenance</h3>
                  <p className="text-gray-700">Regular maintenance to keep your heat pump running efficiently year-round.</p>
                </Link>
                <Link href="/offers" className="bg-gray-50 rounded-lg p-6 hover:border-2 hover:border-accent transition-all">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Rebates Available</h3>
                  <p className="text-gray-700">Save up to $3,000+ with California energy efficiency rebates.</p>
                </Link>
              </div>
            </div>

            <div className="bg-accent text-white rounded-lg p-8 text-center">
              <h2 className="text-3xl font-bold mb-4">
                Ready for a Heat Pump?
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

