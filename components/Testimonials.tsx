import Link from 'next/link'

export default function Testimonials() {
  const reviews = [
    {
      name: 'Maria Rodriguez',
      location: 'Fresno, CA',
      rating: 5,
      text: 'Torres HVAC saved us during a heat wave! They came out same day and fixed our AC. Honest pricing and professional service. Highly recommend!',
    },
    {
      name: 'James Chen',
      location: 'Clovis, CA',
      rating: 5,
      text: 'We needed a new furnace installation. Izzy and his team were thorough, explained everything clearly, and did excellent work. Our home is warm and comfortable now.',
    },
    {
      name: 'Sarah Johnson',
      location: 'Madera, CA',
      rating: 5,
      text: 'The Torres Comfort Club is worth every penny. Regular maintenance keeps our system running smoothly, and we get priority service when needed.',
    },
    {
      name: 'Robert Martinez',
      location: 'Sanger, CA',
      rating: 5,
      text: 'Fast, reliable, and honest. They repaired our heat pump instead of pushing for a replacement. That\'s the kind of integrity you want in a contractor.',
    },
    {
      name: 'Linda Thompson',
      location: 'Fresno, CA',
      rating: 5,
      text: 'Professional technicians, clean work, and great communication. They installed our mini-split system and it\'s been perfect. Great experience!',
    },
    {
      name: 'David Kim',
      location: 'Kingsburg, CA',
      rating: 5,
      text: 'Emergency service on a weekend! They came out quickly and got our AC working. Fair pricing and excellent customer service. Thank you!',
    },
  ]

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it—see what homeowners across the Central Valley are saying about Torres HVAC.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">"{review.text}"</p>
              <div>
                <p className="font-semibold text-gray-900">{review.name}</p>
                <p className="text-sm text-gray-600">{review.location}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center">
          <Link href="/reviews" className="btn-primary">
            Read More Reviews
          </Link>
        </div>
      </div>
    </section>
  )
}

