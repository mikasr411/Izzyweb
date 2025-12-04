import Link from 'next/link'
import { generateMetadata } from '@/lib/seo'
import { BUSINESS } from '@/lib/constants'

export const metadata = generateMetadata({
  title: 'Special Offers & Rebates | Torres HVAC | Fresno, CA',
  description: 'Take advantage of seasonal HVAC offers and energy-efficiency rebates in Fresno and the Central Valley. AC tune-ups, installation discounts, and California rebates available.',
  path: '/offers',
})

export default function OffersPage() {
  const offers = [
    {
      title: 'Spring AC Tune-Up Special',
      price: '$99',
      originalPrice: '$149',
      description: 'Get your AC ready for summer with a comprehensive tune-up. Includes cleaning, inspection, and system optimization.',
      validUntil: 'Valid through May 31st',
    },
    {
      title: 'Fall Furnace Tune-Up',
      price: '$99',
      originalPrice: '$149',
      description: 'Prepare your furnace for winter with a thorough inspection and tune-up. Ensure reliable heat when you need it most.',
      validUntil: 'Valid September - November',
    },
    {
      title: 'Energy Efficiency Rebates',
      price: 'Up to $3,000',
      originalPrice: '',
      description: 'Save on high-efficiency heat pumps, mini-splits, and HVAC systems through TECH Clean California and other state programs.',
      validUntil: 'Rebates available year-round',
    },
    {
      title: 'New System Installation',
      price: '10% Off',
      originalPrice: '',
      description: 'Save 10% on new HVAC system installations. Includes installation, warranty, and professional setup.',
      validUntil: 'Limited time offer',
    },
  ]

  return (
    <>
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Special Offers & Rebates
            </h1>
            <p className="text-xl md:text-2xl text-blue-100">
              Take advantage of seasonal deals and energy-efficiency rebates available in California.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Current Offers
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {offers.map((offer, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-accent to-accent-dark text-white rounded-lg p-6 border-2 border-white shadow-lg"
                  >
                    <h3 className="text-2xl font-bold mb-2">{offer.title}</h3>
                    <div className="mb-4">
                      <span className="text-4xl font-bold">{offer.price}</span>
                      {offer.originalPrice && (
                        <span className="text-xl line-through text-orange-200 ml-2">
                          {offer.originalPrice}
                        </span>
                      )}
                    </div>
                    <p className="text-orange-100 mb-4">{offer.description}</p>
                    <p className="text-sm text-orange-200">{offer.validUntil}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-12 bg-gray-50 rounded-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                California Energy Rebates
              </h2>
              <p className="text-lg text-gray-700 mb-4">
                California offers generous rebates for energy-efficient HVAC upgrades through programs like TECH Clean California. These rebates can significantly reduce the cost of:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-6">
                <li>Heat pump installations</li>
                <li>High-efficiency air conditioning systems</li>
                <li>Mini-split ductless systems</li>
                <li>Smart thermostats and controls</li>
                <li>Indoor air quality upgrades</li>
              </ul>
              <p className="text-lg text-gray-700">
                <strong>Rebate amounts vary</strong> based on the system type, efficiency rating, and your specific situation. We can help you determine what rebates you qualify for and guide you through the application process.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Financing Options
              </h2>
              <p className="text-lg text-gray-700 mb-4">
                Don't let upfront costs prevent you from getting the HVAC system you need. We offer flexible financing options to make your investment more affordable:
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-accent mr-3 text-xl font-bold">✓</span>
                  <div>
                    <strong className="text-gray-900">Low Monthly Payments:</strong> Spread the cost over time with affordable monthly payments.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-3 text-xl font-bold">✓</span>
                  <div>
                    <strong className="text-gray-900">Quick Approval:</strong> Get approved quickly with our financing partners.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-3 text-xl font-bold">✓</span>
                  <div>
                    <strong className="text-gray-900">Competitive Rates:</strong> We work with trusted lenders to offer competitive interest rates.
                  </div>
                </li>
              </ul>
              <div className="mt-6">
                <Link href="/financing" className="text-accent font-semibold hover:underline">
                  Learn More About Financing →
                </Link>
              </div>
            </div>

            <div className="bg-primary text-white rounded-lg p-8 text-center">
              <h2 className="text-3xl font-bold mb-4">
                Ready to Take Advantage of These Offers?
              </h2>
              <p className="text-xl mb-6 text-blue-100">
                Contact us today to learn more about current offers and rebates available for your home.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="btn-secondary bg-accent hover:bg-accent-dark">
                  Request Service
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

