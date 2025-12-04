import Link from 'next/link'

export default function MaintenanceClub() {
  const benefits = [
    'Two annual tune-ups (spring & fall)',
    'Priority scheduling for service calls',
    '10% discount on repairs',
    'No overtime charges for members',
    'Extended warranty on new installations',
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-8 md:p-12 text-white">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Join the Torres Comfort Club
              </h2>
              <p className="text-xl text-blue-100">
                Keep your HVAC system running efficiently with our preventive maintenance membership program.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-2xl font-bold mb-4">Membership Benefits</h3>
                <ul className="space-y-3">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-accent mr-3 text-xl">✓</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <h3 className="text-2xl font-bold mb-4">Annual Membership</h3>
                <p className="text-4xl font-bold mb-2">$299<span className="text-xl">/year</span></p>
                <p className="text-blue-100 mb-4">
                  Save hundreds on tune-ups and repairs while extending the life of your system.
                </p>
                <Link href="/maintenance" className="btn-secondary bg-accent hover:bg-accent-dark block text-center">
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

