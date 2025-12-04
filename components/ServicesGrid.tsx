import Link from 'next/link'
import { SERVICES } from '@/lib/constants'

export default function ServicesGrid() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our HVAC Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive heating, cooling, and air quality solutions for your home or business in Fresno and the Central Valley.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              href={service.slug}
              className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-accent hover:shadow-lg transition-all group"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-accent transition-colors">
                {service.name}
              </h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <span className="text-accent font-semibold group-hover:underline">
                Learn more →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

