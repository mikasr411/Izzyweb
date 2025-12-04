import Link from 'next/link'
import { generateMetadata } from '@/lib/seo'
import { BUSINESS } from '@/lib/constants'

export const metadata = generateMetadata({
  title: 'About Torres HVAC | Family-Owned HVAC Company in Fresno, CA',
  description: 'Learn about Torres HVAC, a family-owned and operated heating and cooling company serving Fresno, Clovis, and the Central Valley. Honest, reliable, and locally owned.',
  path: '/about',
})

export default function AboutPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About Torres HVAC
            </h1>
            <p className="text-xl md:text-2xl text-blue-100">
              Family-owned and operated, serving Fresno and the Central Valley with honest, reliable HVAC services.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <p className="text-lg text-gray-700 mb-4">
                Torres HVAC was founded with a simple mission: to provide honest, reliable heating and cooling services to families and businesses throughout the Central Valley. As a family-owned and operated company, we understand the importance of trust, integrity, and treating every customer like family.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                Owner Israel "Izzy" Torres brings years of experience in the HVAC industry, combined with a commitment to doing things the right way. We're not a franchise or a large corporation—we're your neighbors, and we take pride in serving our community with the same care we'd want for our own homes.
              </p>
              <p className="text-lg text-gray-700">
                When you choose Torres HVAC, you're choosing a company that values your comfort, your budget, and your peace of mind. We believe in repair before replace, upfront pricing, and building long-term relationships with our customers.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Values
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Honesty & Integrity</h3>
                  <p className="text-gray-700">
                    We'll always give you straight answers and honest recommendations. No upselling, no hidden fees, no surprises.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Quality Workmanship</h3>
                  <p className="text-gray-700 mb-2">
                    Our certified technicians take pride in their work. We don't cut corners, and we stand behind everything we do.
                  </p>
                  <p className="text-sm text-gray-600">
                    License # {BUSINESS.license} | Licensed & Insured
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Customer Focus</h3>
                  <p className="text-gray-700">
                    Your comfort and satisfaction are our top priorities. We listen to your needs and work with you to find the best solutions.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Community Commitment</h3>
                  <p className="text-gray-700">
                    As a local business, we're invested in our community. We support local families and businesses, and we're here for the long haul.
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Why Choose a Family-Owned Company?
              </h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <span className="text-accent mr-3 text-xl font-bold">✓</span>
                  <div>
                    <strong className="text-gray-900">Personal Service:</strong> You'll work directly with the owner and team members who care about your satisfaction, not a call center.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-3 text-xl font-bold">✓</span>
                  <div>
                    <strong className="text-gray-900">Local Knowledge:</strong> We understand Fresno's climate, common HVAC issues in the area, and what works best for Central Valley homes.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-3 text-xl font-bold">✓</span>
                  <div>
                    <strong className="text-gray-900">Accountability:</strong> As a local business, our reputation matters. We're accountable to our community and our customers.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-3 text-xl font-bold">✓</span>
                  <div>
                    <strong className="text-gray-900">Flexibility:</strong> We can adapt to your needs and schedule, providing personalized service that big companies can't match.
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-primary text-white rounded-lg p-8 text-center">
              <h2 className="text-3xl font-bold mb-4">
                Ready to Experience the Torres HVAC Difference?
              </h2>
              <p className="text-xl mb-6 text-blue-100">
                Contact us today to see why so many Central Valley families trust us with their heating and cooling needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="btn-secondary bg-accent hover:bg-accent-dark">
                  Contact Us
                </Link>
                <a
                  href={`tel:${BUSINESS.phone}`}
                  className="btn-outline border-white text-white hover:bg-white hover:text-primary"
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

