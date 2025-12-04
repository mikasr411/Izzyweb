import Link from 'next/link'
import { generateMetadata } from '@/lib/seo'
import { BUSINESS } from '@/lib/constants'

export const metadata = generateMetadata({
  title: 'Mini-Split Services in Fresno, CA | Ductless HVAC Installation',
  description: 'Expert mini-split services in Fresno, Clovis, and the Central Valley. Ductless heating and cooling solutions. Perfect for additions and homes without ducts. Call (559) 555-0123.',
  path: '/mini-splits',
})

export default function MiniSplitsPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Mini-Split Services in Fresno, CA
            </h1>
            <p className="text-xl md:text-2xl text-blue-100">
              Ductless heating and cooling solutions perfect for additions, garages, and homes without existing ductwork.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Mini-Split Services
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Link href="/mini-splits/mini-split-installation" className="bg-gray-50 rounded-lg p-6 hover:border-2 hover:border-accent transition-all">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Mini-Split Installation</h3>
                  <p className="text-gray-700">Professional mini-split installation with expert design and setup.</p>
                </Link>
                <Link href="/mini-splits/mini-split-repair" className="bg-gray-50 rounded-lg p-6 hover:border-2 hover:border-accent transition-all">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Mini-Split Repair</h3>
                  <p className="text-gray-700">Fast, reliable mini-split repair to restore your heating and cooling.</p>
                </Link>
                <Link href="/maintenance" className="bg-gray-50 rounded-lg p-6 hover:border-2 hover:border-accent transition-all">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Maintenance Plans</h3>
                  <p className="text-gray-700">Join the Torres Comfort Club for preventive maintenance and priority service.</p>
                </Link>
                <Link href="/offers" className="bg-gray-50 rounded-lg p-6 hover:border-2 hover:border-accent transition-all">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Rebates Available</h3>
                  <p className="text-gray-700">Save with California energy efficiency rebates on mini-split systems.</p>
                </Link>
              </div>
            </div>

            <div className="bg-accent text-white rounded-lg p-8 text-center">
              <h2 className="text-3xl font-bold mb-4">
                Ready for a Mini-Split?
              </h2>
              <p className="text-xl mb-6 text-orange-100">
                Schedule a free consultation to see if a mini-split is right for your space.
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

