import Link from 'next/link'
import { BUSINESS, SERVICES } from '@/lib/constants'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Business Info */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Torres HVAC</h3>
            <p className="mb-4 text-sm">
              Family-owned and operated HVAC company serving Fresno and the Central Valley with expert heating and cooling services.
            </p>
            <div className="space-y-2 text-sm">
              <p>
                <span className="font-semibold text-white">Address:</span><br />
                {BUSINESS.address.street}<br />
                {BUSINESS.address.city}, {BUSINESS.address.state} {BUSINESS.address.zip}
              </p>
              <p>
                <span className="font-semibold text-white">Phone:</span>{' '}
                <a href={`tel:${BUSINESS.phone}`} className="text-accent hover:underline">
                  {BUSINESS.phone}
                </a>
              </p>
              <p>
                <span className="font-semibold text-white">Email:</span>{' '}
                <a href={`mailto:${BUSINESS.email}`} className="text-accent hover:underline">
                  {BUSINESS.email}
                </a>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/service-area" className="hover:text-accent transition-colors">
                  Service Area
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:text-accent transition-colors">
                  Reviews
                </Link>
              </li>
              <li>
                <Link href="/offers" className="hover:text-accent transition-colors">
                  Special Offers
                </Link>
              </li>
              <li>
                <Link href="/financing" className="hover:text-accent transition-colors">
                  Financing
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link href={service.slug} className="hover:text-accent transition-colors">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Hours */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Business Hours</h4>
            <ul className="space-y-2 text-sm">
              <li>{BUSINESS.hours.weekdays}</li>
              <li>{BUSINESS.hours.saturday}</li>
              <li>{BUSINESS.hours.sunday}</li>
            </ul>
            <div className="mt-6">
              <Link href="/contact" className="btn-primary inline-block">
                Request Service
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm">
          <p>
            © {new Date().getFullYear()} Torres HVAC. All rights reserved. | Licensed & Insured
          </p>
          <p className="mt-2">
            License # {BUSINESS.license} | Serving: {BUSINESS.serviceArea.join(', ')}
          </p>
        </div>
      </div>
    </footer>
  )
}

