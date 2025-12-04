// Business information
export const BUSINESS = {
  name: 'Torres HVAC',
  owner: 'Israel "Izzy" Torres',
  phone: '(559) 270-7696',
  email: 'info@torreshvac.com', // UPDATE WITH ACTUAL EMAIL
  license: '108183',
  address: {
    street: '1234 Main Street', // UPDATE WITH ACTUAL ADDRESS
    city: 'Fresno',
    state: 'CA',
    zip: '93701',
  },
  hours: {
    weekdays: 'Monday - Friday: 7:00 AM - 6:00 PM',
    saturday: 'Saturday: 8:00 AM - 4:00 PM',
    sunday: 'Sunday: Emergency Service Only',
  },
  serviceArea: [
    'Fresno',
    'Clovis',
    'Madera',
    'Sanger',
    'Selma',
    'Kingsburg',
    'Central Valley',
  ],
}

export const SERVICES = [
  {
    name: 'Heating',
    slug: '/heating',
    icon: '🔥',
    description: 'Expert furnace repair, installation, and maintenance',
  },
  {
    name: 'Air Conditioning',
    slug: '/air-conditioning',
    icon: '❄️',
    description: 'AC repair, installation, and tune-ups for year-round comfort',
  },
  {
    name: 'Heat Pumps',
    slug: '/heat-pumps',
    icon: '🌡️',
    description: 'Energy-efficient heating and cooling solutions',
  },
  {
    name: 'Mini-Splits',
    slug: '/mini-splits',
    icon: '💨',
    description: 'Ductless mini-split installation and repair',
  },
  {
    name: 'Indoor Air Quality',
    slug: '/indoor-air-quality',
    icon: '🌬️',
    description: 'Air filtration, humidifiers, and duct cleaning',
  },
  {
    name: 'Maintenance',
    slug: '/maintenance',
    icon: '🔧',
    description: 'Preventive maintenance plans to keep your system running',
  },
  {
    name: 'Commercial HVAC',
    slug: '/commercial-hvac',
    icon: '🏢',
    description: 'Commercial heating and cooling solutions',
  },
  {
    name: 'Water Heaters',
    slug: '/water-heaters',
    icon: '💧',
    description: 'Tank and tankless water heater services',
  },
]

export const TRUST_BADGES = [
  { text: 'Licensed & Insured', icon: '✓', showLicense: true },
  { text: 'Family-Owned', icon: '👨‍👩‍👧‍👦' },
  { text: 'Financing Available', icon: '💳' },
  { text: '24/7 Emergency Service', icon: '🚨' },
]

