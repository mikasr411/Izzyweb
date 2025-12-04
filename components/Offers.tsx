import Link from 'next/link'

export default function Offers() {
  return (
    <section className="section-padding bg-accent text-white">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Special Offers & Rebates
          </h2>
          <p className="text-xl mb-8 text-orange-100">
            Take advantage of seasonal deals and energy-efficiency rebates available in California.
          </p>
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <h3 className="text-2xl font-bold mb-2">Spring AC Tune-Up</h3>
              <p className="mb-4">Get your AC ready for summer with a comprehensive tune-up.</p>
              <p className="text-3xl font-bold mb-2">$99</p>
              <p className="text-sm text-orange-100">Regularly $149</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <h3 className="text-2xl font-bold mb-2">Energy Efficiency Rebates</h3>
              <p className="mb-4">Save on heat pumps, mini-splits, and high-efficiency systems.</p>
              <p className="text-3xl font-bold mb-2">Up to $3,000</p>
              <p className="text-sm text-orange-100">Available through TECH Clean California</p>
            </div>
          </div>
          <Link href="/offers" className="btn-secondary bg-white text-accent hover:bg-gray-100">
            View All Offers
          </Link>
        </div>
      </div>
    </section>
  )
}

