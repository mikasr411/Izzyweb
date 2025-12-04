import Link from 'next/link'
import { generateMetadata } from '@/lib/seo'
import { BUSINESS } from '@/lib/constants'

export const metadata = generateMetadata({
  title: 'Customer Reviews | Torres HVAC | Fresno, CA',
  description: 'Read what customers in Fresno, Clovis, and the Central Valley are saying about Torres HVAC. Real reviews from satisfied homeowners and businesses.',
  path: '/reviews',
})

export default function ReviewsPage() {
  const reviews = [
    {
      name: 'Maria Rodriguez',
      location: 'Fresno, CA',
      rating: 5,
      date: 'March 2024',
      text: 'Torres HVAC saved us during a heat wave! Our AC went out on a 105-degree day, and they came out same day and fixed it. Honest pricing and professional service. Highly recommend!',
      service: 'AC Repair',
    },
    {
      name: 'James Chen',
      location: 'Clovis, CA',
      rating: 5,
      date: 'February 2024',
      text: 'We needed a new furnace installation. Izzy and his team were thorough, explained everything clearly, and did excellent work. Our home is warm and comfortable now. Great experience from start to finish.',
      service: 'Furnace Installation',
    },
    {
      name: 'Sarah Johnson',
      location: 'Madera, CA',
      rating: 5,
      date: 'January 2024',
      text: 'The Torres Comfort Club is worth every penny. Regular maintenance keeps our system running smoothly, and we get priority service when needed. The technicians are always professional and respectful of our home.',
      service: 'Maintenance Plan',
    },
    {
      name: 'Robert Martinez',
      location: 'Sanger, CA',
      rating: 5,
      date: 'December 2023',
      text: 'Fast, reliable, and honest. They repaired our heat pump instead of pushing for a replacement. That\'s the kind of integrity you want in a contractor. Will definitely use them again.',
      service: 'Heat Pump Repair',
    },
    {
      name: 'Linda Thompson',
      location: 'Fresno, CA',
      rating: 5,
      date: 'November 2023',
      text: 'Professional technicians, clean work, and great communication. They installed our mini-split system and it\'s been perfect. Great experience!',
      service: 'Mini-Split Installation',
    },
    {
      name: 'David Kim',
      location: 'Kingsburg, CA',
      rating: 5,
      date: 'October 2023',
      text: 'Emergency service on a weekend! They came out quickly and got our AC working. Fair pricing and excellent customer service. Thank you!',
      service: 'Emergency AC Repair',
    },
    {
      name: 'Patricia Williams',
      location: 'Fresno, CA',
      rating: 5,
      date: 'September 2023',
      text: 'We had our entire HVAC system replaced. The team was professional, cleaned up after themselves, and explained everything. The new system is working great and our energy bills are lower.',
      service: 'HVAC Replacement',
    },
    {
      name: 'Michael Brown',
      location: 'Clovis, CA',
      rating: 5,
      date: 'August 2023',
      text: 'Great service for our commercial building. They handle our maintenance and always respond quickly when we have issues. Professional and reliable.',
      service: 'Commercial HVAC',
    },
  ]

  return (
    <>
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Customer Reviews
            </h1>
            <p className="text-xl md:text-2xl text-blue-100">
              See what homeowners and businesses throughout the Central Valley are saying about Torres HVAC.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-2 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-4xl">★</span>
                ))}
              </div>
              <p className="text-2xl font-bold text-gray-900 mb-2">
                5.0 Average Rating
              </p>
              <p className="text-gray-600">
                Based on customer reviews from Fresno, Clovis, and the Central Valley
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              {reviews.map((review, index) => (
                <div
                  key={index}
                  className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      {[...Array(review.rating)].map((_, i) => (
                        <span key={i} className="text-yellow-400 text-lg">★</span>
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">{review.date}</span>
                  </div>
                  <p className="text-gray-700 mb-4 italic">"{review.text}"</p>
                  <div className="border-t border-gray-200 pt-4">
                    <p className="font-semibold text-gray-900">{review.name}</p>
                    <p className="text-sm text-gray-600">{review.location}</p>
                    <p className="text-sm text-accent mt-1">{review.service}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gray-50 rounded-lg p-8 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Share Your Experience
              </h2>
              <p className="text-gray-700 mb-6">
                Have you worked with Torres HVAC? We'd love to hear about your experience!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="btn-primary">
                  Leave a Review
                </Link>
                <a
                  href={`tel:${BUSINESS.phone}`}
                  className="btn-outline border-primary text-primary hover:bg-primary hover:text-white"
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

