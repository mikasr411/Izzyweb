import { TRUST_BADGES, BUSINESS } from '@/lib/constants'

export default function TrustBadges() {
  return (
    <section className="bg-gray-50 py-12">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {TRUST_BADGES.map((badge, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="text-3xl mb-2">{badge.icon}</span>
              <span className="font-semibold text-gray-800">{badge.text}</span>
              {badge.showLicense && (
                <span className="text-sm text-gray-600 mt-1">License #{BUSINESS.license}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

