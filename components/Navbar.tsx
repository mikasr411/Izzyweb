'use client'

import Link from 'next/link'
import { useState } from 'react'
import { BUSINESS } from '@/lib/constants'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { name: 'Heating', href: '/heating' },
    { name: 'Air Conditioning', href: '/air-conditioning' },
    { name: 'Heat Pumps', href: '/heat-pumps' },
    { name: 'Mini-Splits', href: '/mini-splits' },
    { name: 'Services', href: '#', submenu: [
      { name: 'Indoor Air Quality', href: '/indoor-air-quality' },
      { name: 'Water Heaters', href: '/water-heaters' },
      { name: 'Commercial HVAC', href: '/commercial-hvac' },
      { name: 'Maintenance', href: '/maintenance' },
    ]},
    { name: 'About', href: '/about' },
    { name: 'Reviews', href: '/reviews' },
    { name: 'Contact', href: '/contact' },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container-custom">
        {/* Top bar with phone and CTA */}
        <div className="hidden md:flex items-center justify-between py-2 border-b border-gray-200">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span className="font-semibold text-primary">📞 Call Now:</span>
            <a href={`tel:${BUSINESS.phone}`} className="text-accent font-bold hover:underline">
              {BUSINESS.phone}
            </a>
          </div>
          <Link href="/contact" className="btn-primary text-sm py-2 px-4">
            Request Service
          </Link>
        </div>

        {/* Main nav */}
        <div className="flex items-center justify-between py-4">
          <Link href="/" className="text-2xl font-bold text-primary">
            Torres HVAC
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-gray-700 hover:text-accent transition-colors font-medium"
              >
                {link.name}
              </Link>
            ))}
            <Link href="/contact" className="btn-primary">
              Request Service
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-gray-700"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-4 border-t border-gray-200">
            <div className="flex flex-col gap-2 pt-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-700 hover:text-accent py-2 font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/contact"
                className="btn-primary mt-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Request Service
              </Link>
              <a
                href={`tel:${BUSINESS.phone}`}
                className="text-accent font-bold text-center py-2"
              >
                📞 {BUSINESS.phone}
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

