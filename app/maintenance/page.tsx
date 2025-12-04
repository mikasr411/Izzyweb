import Link from 'next/link'
import { generateMetadata } from '@/lib/seo'
import { BUSINESS } from '@/lib/constants'

export const metadata = generateMetadata({
  title: 'HVAC Maintenance Plans | Torres Comfort Club | Fresno, CA',
  description: 'Join the Torres Comfort Club for preventive HVAC maintenance. Two annual tune-ups, priority service, discounts, and more. Serving Fresno and the Central Valley. Call (559) 555-0123.',
  path: '/maintenance',
})

export default function MaintenancePage() {
  const benefits = [
    {
      title: 'Two Annual Tune-Ups',
      description: 'Spring AC tune-up and fall furnace tune-up to keep your system running efficiently year-round.',
      icon: '🔧',
    },
    {
      title: 'Priority Scheduling',
      description: 'Members get priority scheduling for service calls, so you never have to wait when you need help.',
      icon: '⚡',
    },
    {
      title: '10% Discount on Repairs',
      description: 'Save 10% on all repair services, helping you keep costs down when unexpected issues arise.',
      icon: '💰',
    },
    {
      title: 'No Overtime Charges',
      description: 'Members don\'t pay overtime fees for service calls, even on evenings and weekends.',
      icon: '🕐',
    },
    {
      title: 'Extended Warranty',
      description: 'Get extended warranty coverage on new installations when you\'re a Comfort Club member.',
      icon: '🛡️',
    },
    {
      title: 'Peace of Mind',
      description: 'Regular maintenance prevents costly breakdowns and extends the life of your HVAC system.',
      icon: '😌',
    },
  ]

  return (
    <>
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Torres Comfort Club
            </h1>
            <p className="text-xl md:text-2xl text-blue-100">
              Preventive maintenance plans to keep your HVAC system running efficiently and save you money.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Annual Membership: $299/year
              </h2>
              <p className="text-lg text-gray-600">
                Save hundreds on tune-ups and repairs while extending the life of your HVAC system.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Membership Benefits
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-6">
                    <div className="text-4xl mb-4">{benefit.icon}</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-700">
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Why Preventive Maintenance Matters
              </h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Regular HVAC maintenance is one of the best investments you can make for your home. Just like your car needs oil changes, your heating and cooling system needs regular tune-ups to perform at its best.
                </p>
                <p>
                  <strong>Benefits of regular maintenance:</strong>
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Prevents costly breakdowns during extreme weather</li>
                  <li>Improves energy efficiency, lowering your utility bills</li>
                  <li>Extends the life of your HVAC system</li>
                  <li>Maintains manufacturer warranties</li>
                  <li>Improves indoor air quality</li>
                  <li>Ensures your system is safe to operate</li>
                </ul>
              </div>
            </div>

            <div className="mb-12 bg-accent text-white rounded-lg p-8">
              <h2 className="text-3xl font-bold mb-4">
                What's Included in Your Tune-Ups
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl font-semibold mb-3">Spring AC Tune-Up</h3>
                  <ul className="space-y-2 text-orange-100">
                    <li>✓ Clean condenser coils</li>
                    <li>✓ Check refrigerant levels</li>
                    <li>✓ Inspect electrical connections</li>
                    <li>✓ Test thermostat operation</li>
                    <li>✓ Check airflow and filters</li>
                    <li>✓ Lubricate moving parts</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-3">Fall Furnace Tune-Up</h3>
                  <ul className="space-y-2 text-orange-100">
                    <li>✓ Clean and inspect burners</li>
                    <li>✓ Check heat exchanger</li>
                    <li>✓ Test safety controls</li>
                    <li>✓ Inspect flue and venting</li>
                    <li>✓ Check blower motor and belt</li>
                    <li>✓ Test ignition system</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-primary text-white rounded-lg p-8 text-center">
              <h2 className="text-3xl font-bold mb-4">
                Ready to Join the Comfort Club?
              </h2>
              <p className="text-xl mb-6 text-blue-100">
                Contact us today to sign up and start protecting your HVAC investment.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="btn-secondary bg-accent hover:bg-accent-dark">
                  Sign Up Now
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

