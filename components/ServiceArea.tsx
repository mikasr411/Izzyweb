import Link from 'next/link'
import { BUSINESS } from '@/lib/constants'

export default function ServiceArea() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Proudly Serving the Central Valley
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Torres HVAC provides expert heating and cooling services throughout Fresno County and the surrounding areas.
          </p>
          <div className="bg-gray-50 rounded-lg p-8 mb-8">
            <ul className="grid grid-cols-2 md:grid-cols-3 gap-4 text-left">
              {BUSINESS.serviceArea.map((city, index) => (
                <li key={index} className="flex items-center">
                  <span className="text-accent mr-2">✓</span>
                  <span className="text-gray-800 font-medium">{city}</span>
                </li>
              ))}
            </ul>
          </div>
          <Link href="/service-area" className="btn-primary">
            View Full Service Area
          </Link>
        </div>
      </div>
    </section>
  )
}

