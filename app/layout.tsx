import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'Torres HVAC | Fresno Heating & Cooling Experts',
    template: '%s | Torres HVAC',
  },
  description: 'Family-owned HVAC company serving Fresno, Clovis, and the Central Valley. Expert heating, cooling, heat pump, and air quality services. 24/7 emergency service available.',
  keywords: ['HVAC Fresno', 'AC repair Fresno', 'heating Fresno', 'cooling Fresno', 'Fresno HVAC'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}

