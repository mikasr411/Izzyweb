export default function WhyChoose() {
  const reasons = [
    {
      title: 'Upfront, Honest Pricing',
      description: 'No hidden fees or surprise charges. We provide clear estimates before any work begins, so you know exactly what to expect.',
      icon: '💰',
    },
    {
      title: 'Highly Trained Technicians',
      description: 'Our team is certified, experienced, and continuously trained on the latest HVAC technology and best practices.',
      icon: '🎓',
    },
    {
      title: 'Family-Owned Local Company',
      description: 'We\'re not a franchise. We\'re a local family business that cares about our community and stands behind our work.',
      icon: '👨‍👩‍👧‍👦',
    },
    {
      title: 'Respect for Your Home',
      description: 'We treat your home like our own. Clean work areas, shoe covers, and clear communication throughout the service.',
      icon: '🏠',
    },
  ]

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Torres HVAC?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We believe in doing things the right way—honest, reliable, and focused on your comfort.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <div key={index} className="text-center">
              <div className="text-5xl mb-4">{reason.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {reason.title}
              </h3>
              <p className="text-gray-600">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

