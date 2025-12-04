import Link from 'next/link'
import { notFound } from 'next/navigation'
import { generateMetadata as generatePageMetadata } from '@/lib/seo'
import { BUSINESS } from '@/lib/constants'

// In a real app, this would come from a CMS or database
const blogPosts: Record<string, {
  title: string
  date: string
  readTime: string
  content: string[]
}> = {
  '5-signs-you-need-ac-repair-before-summer-in-fresno': {
    title: '5 Signs You Need AC Repair Before Summer in Fresno',
    date: 'March 15, 2024',
    readTime: '5 min read',
    content: [
      'Summer in Fresno can be brutal, with temperatures regularly reaching over 100°F. The last thing you want is for your air conditioning to fail when you need it most. Here are five warning signs that your AC needs attention before the heat hits.',
      '1. Warm Air Coming from Vents',
      'If your AC is running but blowing warm or room-temperature air, it\'s a clear sign something is wrong. This could indicate a refrigerant leak, compressor issue, or airflow problem. Don\'t wait—get it checked before summer arrives.',
      '2. Strange Noises',
      'Grinding, squealing, banging, or rattling sounds are never normal. These noises often signal mechanical problems that will only get worse over time. Addressing them early can prevent costly repairs or system failure.',
      '3. High Energy Bills',
      'If your electricity bills have been climbing without a clear reason, your AC might be working harder than it should. An inefficient system uses more energy to cool your home, driving up costs.',
      '4. Frequent Cycling',
      'Your AC should run in relatively consistent cycles. If it\'s turning on and off repeatedly, it could be a thermostat issue, dirty filter, or refrigerant problem. This constant cycling also wastes energy and puts extra wear on your system.',
      '5. Weak Airflow',
      'Poor airflow can indicate a clogged filter, blocked ductwork, or a failing blower motor. Reduced airflow means your AC can\'t effectively cool your home, leading to hot spots and discomfort.',
      'What to Do',
      'If you notice any of these signs, don\'t wait. Schedule a professional AC inspection and tune-up before summer arrives. Early detection and repair can save you from a breakdown during the hottest days of the year.',
      'At Torres HVAC, we offer comprehensive AC tune-ups that include cleaning, inspection, and system optimization. We\'ll identify any issues and fix them before they become major problems. Call us today to schedule your pre-summer AC service.',
    ],
  },
  'furnace-maintenance-checklist-for-central-valley-homes': {
    title: 'Furnace Maintenance Checklist for Central Valley Homes',
    date: 'October 10, 2023',
    readTime: '7 min read',
    content: [
      'Regular furnace maintenance is essential for keeping your home warm and safe during Fresno\'s winter months. Here\'s a comprehensive checklist to help you maintain your furnace and know when to call a professional.',
      'Monthly Tasks',
      '• Check and replace air filters if dirty (every 1-3 months depending on usage)',
      '• Listen for unusual noises like banging, rattling, or squealing',
      '• Check that all vents are open and unobstructed',
      '• Monitor your energy bills for unexpected increases',
      'Before Winter',
      '• Schedule a professional tune-up (ideally in fall)',
      '• Test your thermostat to ensure it\'s working properly',
      '• Check that your carbon monoxide detector is working',
      '• Inspect the area around your furnace for clutter or flammable materials',
      '• Check the pilot light (if you have an older furnace) - it should be blue, not yellow',
      'What Professionals Check',
      'During a professional tune-up, our technicians will:',
      '• Clean and inspect burners',
      '• Check the heat exchanger for cracks or damage',
      '• Test safety controls and switches',
      '• Inspect flue and venting for blockages',
      '• Check blower motor and belt',
      '• Test ignition system',
      '• Lubricate moving parts',
      '• Check gas connections and pressure',
      'When to Call a Professional',
      'Call us immediately if you notice:',
      '• Yellow or flickering pilot light (could indicate carbon monoxide risk)',
      '• Strange odors, especially gas smells',
      '• No heat when the furnace is running',
      '• Frequent cycling on and off',
      '• Unusual noises',
      '• High energy bills',
      'Regular maintenance not only keeps your furnace running efficiently but also extends its life and ensures your family\'s safety. Join our Torres Comfort Club for annual maintenance that includes both spring AC and fall furnace tune-ups.',
    ],
  },
  'heat-pump-vs-traditional-hvac-which-is-right-for-fresno': {
    title: 'Heat Pump vs Traditional HVAC: Which is Right for Fresno?',
    date: 'February 20, 2024',
    readTime: '8 min read',
    content: [
      'When it\'s time to replace your HVAC system, you have more options than ever. One of the biggest decisions is whether to go with a heat pump or a traditional furnace and AC combination. Here\'s what you need to know for Fresno\'s climate.',
      'What is a Heat Pump?',
      'A heat pump is a single system that provides both heating and cooling by transferring heat. In summer, it moves heat from inside your home to outside (cooling). In winter, it reverses the process, extracting heat from the outside air (even when it\'s cold) to warm your home.',
      'Traditional HVAC Systems',
      'Traditional systems use separate components: a furnace (typically gas) for heating and an air conditioner for cooling. These systems work independently and are the most common setup in many homes.',
      'Heat Pumps for Fresno Climate',
      'Fresno\'s moderate climate makes it ideal for heat pumps. Our winters are relatively mild, and heat pumps work efficiently in temperatures down to about 30-40°F. For most Fresno winters, a heat pump can handle your heating needs without a backup system.',
      'Advantages of Heat Pumps',
      '• Energy Efficiency: Can be 2-3 times more efficient than traditional systems',
      '• Lower Operating Costs: Significant savings on energy bills',
      '• Single System: One system for both heating and cooling',
      '• Environmentally Friendly: Uses electricity instead of burning fuel',
      '• Rebates Available: California offers rebates up to $3,000+ for heat pump installations',
      'Advantages of Traditional Systems',
      '• Proven Technology: Well-established and widely understood',
      '• Lower Upfront Cost: Typically less expensive to install initially',
      '• Works in Extreme Cold: Gas furnaces work well even in very cold weather',
      '• Familiar to Technicians: Most HVAC techs are very familiar with traditional systems',
      'Which Should You Choose?',
      'For most Fresno homes, a heat pump is an excellent choice, especially if you\'re looking to reduce energy costs and take advantage of rebates. However, traditional systems may be better if:',
      '• You have existing gas lines and prefer gas heating',
      '• Your home is very large and needs powerful heating',
      '• You want the lowest upfront cost',
      'The best way to decide is to have a professional assessment of your home. We can evaluate your home\'s size, insulation, existing ductwork, and your comfort preferences to recommend the best system for you.',
      'At Torres HVAC, we install both heat pumps and traditional systems. We\'ll help you understand your options, calculate potential savings, and guide you through available rebates. Contact us for a free consultation.',
    ],
  },
}

export async function generateStaticParams() {
  return Object.keys(blogPosts).map((slug) => ({
    slug,
  }))
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts[params.slug]

  if (!post) {
    notFound()
  }

  return (
    <>
      <article className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <Link
              href="/blog"
              className="text-accent hover:underline mb-6 inline-block"
            >
              ← Back to Blog
            </Link>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {post.title}
            </h1>

            <div className="flex items-center gap-4 text-gray-600 mb-8">
              <span>{post.date}</span>
              <span>•</span>
              <span>{post.readTime}</span>
            </div>

            <div className="prose prose-lg max-w-none">
              {post.content.map((paragraph, index) => {
                // Simple formatting: if it starts with a number or bullet, treat as list item
                if (paragraph.match(/^[\d•]/)) {
                  return (
                    <p key={index} className="text-gray-700 mb-4 ml-4">
                      {paragraph}
                    </p>
                  )
                }
                // If it's a heading (all caps or starts with "What", "When", etc.)
                if (paragraph.match(/^[A-Z][A-Z\s]+$/) || paragraph.match(/^(What|When|Why|How|Which|Advantages|Disadvantages)/)) {
                  return (
                    <h2 key={index} className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                      {paragraph}
                    </h2>
                  )
                }
                return (
                  <p key={index} className="text-gray-700 mb-4 text-lg leading-relaxed">
                    {paragraph}
                  </p>
                )
              })}
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <div className="bg-primary text-white rounded-lg p-8 text-center">
                <h2 className="text-2xl font-bold mb-4">
                  Need HVAC Service?
                </h2>
                <p className="text-blue-100 mb-6">
                  If you're experiencing HVAC issues or need professional service, we're here to help.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/contact" className="btn-secondary bg-accent hover:bg-accent-dark">
                    Request Service
                  </Link>
                  <a
                    href={`tel:${BUSINESS.phone}`}
                    className="btn-outline border-white text-white hover:bg-white hover:text-primary"
                  >
                    Call {BUSINESS.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  )
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = blogPosts[params.slug]
  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }
  return generatePageMetadata({
    title: `${post.title} | Torres HVAC Blog`,
    description: post.content[0]?.substring(0, 160) || 'Read our latest HVAC tips and advice.',
    path: `/blog/${params.slug}`,
  })
}

