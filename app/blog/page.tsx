import Link from 'next/link'
import { generateMetadata } from '@/lib/seo'

export const metadata = generateMetadata({
  title: 'HVAC Blog | Tips & Advice | Torres HVAC | Fresno, CA',
  description: 'HVAC tips, maintenance advice, and energy-saving tips for homeowners in Fresno and the Central Valley. Expert advice from Torres HVAC.',
  path: '/blog',
})

// In a real app, this would come from a CMS or database
const blogPosts = [
  {
    slug: '5-signs-you-need-ac-repair-before-summer-in-fresno',
    title: '5 Signs You Need AC Repair Before Summer in Fresno',
    excerpt: 'Don\'t wait until the heat hits to discover your AC isn\'t working. Here are the warning signs to watch for and what to do about them.',
    date: 'March 15, 2024',
    readTime: '5 min read',
  },
  {
    slug: 'furnace-maintenance-checklist-for-central-valley-homes',
    title: 'Furnace Maintenance Checklist for Central Valley Homes',
    excerpt: 'Keep your furnace running efficiently all winter with this comprehensive maintenance checklist. Learn what to check and when to call a professional.',
    date: 'October 10, 2023',
    readTime: '7 min read',
  },
  {
    slug: 'heat-pump-vs-traditional-hvac-which-is-right-for-fresno',
    title: 'Heat Pump vs Traditional HVAC: Which is Right for Fresno?',
    excerpt: 'Comparing heat pumps and traditional HVAC systems for Central Valley homes. Learn about efficiency, costs, and which option works best for Fresno\'s climate.',
    date: 'February 20, 2024',
    readTime: '8 min read',
  },
]

export default function BlogPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              HVAC Blog
            </h1>
            <p className="text-xl md:text-2xl text-blue-100">
              Tips, advice, and insights for homeowners in Fresno and the Central Valley.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {blogPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-accent hover:shadow-lg transition-all group"
                >
                  <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-accent transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                </Link>
              ))}
            </div>

            <div className="bg-gray-50 rounded-lg p-8 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Need HVAC Help?
              </h2>
              <p className="text-gray-700 mb-6">
                If you're experiencing HVAC issues or need professional service, we're here to help.
              </p>
              <Link href="/contact" className="btn-primary">
                Request Service
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

