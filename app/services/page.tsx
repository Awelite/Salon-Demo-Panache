'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { useEffect, useRef, useState } from 'react'

const serviceCategories = [
  {
    id: 'hair-coloring',
    title: 'Hair Coloring',
    description: 'Transform your look with our premium hair coloring services using international brands.',
    services: [
      { name: 'Full Head Color', price: 'From ₹2,500', duration: '2-3 hours' },
      { name: 'Roots Touch-up', price: 'From ₹1,500', duration: '1-2 hours' },
      { name: 'Highlights/Balayage', price: 'From ₹3,000', duration: '3-4 hours' },
      { name: 'Ombre/Sombre', price: 'From ₹3,500', duration: '3-4 hours' },
    ],
  },
  {
    id: 'keratin-treatments',
    title: 'Keratin Treatments',
    description: 'Achieve silky, smooth hair with our advanced keratin therapy treatments.',
    services: [
      { name: 'Brazilian Keratin', price: 'From ₹4,000', duration: '3-4 hours' },
      { name: 'Protein Treatment', price: 'From ₹2,000', duration: '1-2 hours' },
      { name: 'Smoothing Treatment', price: 'From ₹3,500', duration: '2-3 hours' },
      { name: 'Deep Conditioning', price: 'From ₹1,500', duration: '1 hour' },
    ],
  },
  {
    id: 'hair-styling',
    title: 'Hair Styling',
    description: 'Expert styling for any occasion with meticulous attention to detail.',
    services: [
      { name: 'Haircut & Style', price: 'From ₹800', duration: '45 mins - 1 hour' },
      { name: 'Blowout/Styling', price: 'From ₹600', duration: '45 mins' },
      { name: 'Party Hairstyle', price: 'From ₹1,500', duration: '1-2 hours' },
      { name: 'Bridal Hairstyle', price: 'From ₹2,500', duration: '1-2 hours' },
    ],
  },
  {
    id: 'spa-treatments',
    title: 'Spa & Care',
    description: 'Luxurious treatments to relax and rejuvenate your mind and body.',
    services: [
      { name: 'Head Massage', price: 'From ₹500', duration: '30 mins' },
      { name: 'Hair Spa', price: 'From ₹1,200', duration: '1 hour' },
      { name: 'Facial', price: 'From ₹1,000', duration: '45 mins - 1 hour' },
      { name: 'Complete Pampering Package', price: 'From ₹3,500', duration: '2 hours' },
    ],
  },
]

interface ServiceItemProps {
  service: typeof serviceCategories[0]['services'][0]
  index: number
  isVisible: boolean
}

function ServiceItem({ service, index, isVisible }: ServiceItemProps) {
  return (
    <div
      className={`transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
      style={{ transitionDelay: isVisible ? `${index * 50}ms` : '0ms' }}
    >
      <div className="flex items-start justify-between p-4 border-b border-border last:border-b-0 hover:bg-background/50 transition-colors">
        <div>
          <h4 className="font-serif font-bold text-foreground">{service.name}</h4>
          <p className="text-sm text-muted-foreground">{service.duration}</p>
        </div>
        <p className="font-bold text-accent whitespace-nowrap ml-4">{service.price}</p>
      </div>
    </div>
  )
}

interface ServiceCategoryProps {
  category: typeof serviceCategories[0]
  index: number
  isVisible: boolean
}

function ServiceCategory({ category, index, isVisible }: ServiceCategoryProps) {
  return (
    <div
      className={`transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: isVisible ? `${index * 100}ms` : '0ms' }}
    >
      <div className="bg-white rounded-lg border border-border overflow-hidden hover:shadow-lg transition-shadow duration-300">
        {/* Category Header */}
        <div className="bg-gradient-to-r from-primary/5 to-accent/5 p-6 border-b border-border">
          <h3 className="text-3xl font-serif font-bold text-foreground mb-2">
            {category.title}
          </h3>
          <p className="text-muted-foreground font-body">{category.description}</p>
        </div>

        {/* Services List */}
        <div className="divide-y divide-border">
          {category.services.map((service, idx) => (
            <ServiceItem key={idx} service={service} index={idx} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function ServicesPage() {
  const [visibleCategories, setVisibleCategories] = useState<Set<number>>(new Set())
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0')
            setVisibleCategories((prev) => new Set(prev).add(index))
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = containerRef.current?.querySelectorAll('[data-index]')
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Page Header */}
        <section className="bg-white border-b border-border py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl sm:text-6xl font-serif font-bold text-foreground mb-4">
              Our Services
            </h1>
            <p className="text-xl text-muted-foreground font-body max-w-2xl">
              Discover our comprehensive range of premium salon services designed to enhance your natural beauty and boost your confidence.
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 sm:py-28">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div ref={containerRef} className="space-y-8">
              {serviceCategories.map((category, index) => (
                <div key={category.id} data-index={index}>
                  <ServiceCategory
                    category={category}
                    index={index}
                    isVisible={visibleCategories.has(index)}
                  />
                </div>
              ))}
            </div>

            {/* Booking CTA */}
            <div className="mt-16 bg-primary rounded-lg p-8 text-center text-white">
              <h2 className="text-3xl font-serif font-bold mb-4">
                Ready to Transform Your Look?
              </h2>
              <p className="text-lg text-white/80 mb-6 font-body">
                Book an appointment today and experience the Panache difference.
              </p>
              <a
                href="/booking"
                className="inline-block px-8 py-3 bg-white text-primary rounded-lg hover:bg-white/90 transition-colors duration-300 font-bold"
              >
                Book Now
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
