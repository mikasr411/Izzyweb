import Link from 'next/link'
import { BUSINESS } from '@/lib/constants'

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary to-primary-dark text-white">
      <div className="container-custom section-padding">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Fresno Heating & Cooling You Can Trust
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-100">
            Family-owned HVAC company serving Fresno, Clovis, and the Central Valley with expert heating, cooling, and air quality services. Fast, honest, and reliable.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contact" className="btn-secondary text-center">
              Request Service
            </Link>
            <a
              href={`tel:${BUSINESS.phone}`}
              className="btn-outline border-white text-white hover:bg-white hover:text-primary text-center"
            >
              Call Now: {BUSINESS.phone}
            </a>
          </div>
        </div>
      </div>
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>
    </section>
  )
}

