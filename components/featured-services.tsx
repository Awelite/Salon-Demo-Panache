'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

const services = [
  {
    id: 1,
    title: 'Hair Coloring',
    description: 'Premium chemical treatments using international brands for vibrant, long-lasting color.',
    image: '/lifestyle-1.jpg',
  },
  {
    id: 2,
    title: 'Keratin Treatment',
    description: 'Smooth, silky hair with our advanced keratin therapy treatments.',
    image: '/treatment-feature.jpg',
  },
  {
    id: 3,
    title: 'Hair Styling',
    description: 'Expert styling for any occasion with attention to detail and personal flair.',
    image: '/lifestyle-2.jpg',
  },
  {
    id: 4,
    title: 'Men\'s Grooming',
    description: 'Premium grooming and styling for the modern gentleman.',
    image: '/lifestyle-3.jpg',
  },
]

interface ServiceCardProps {
  service: typeof services[0]
  index: number
}

function ServiceCard({ service, index }: ServiceCardProps) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 }
    )
    
    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`group relative transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: isVisible ? `${index * 100}ms` : '0ms' }}
    >
      <div className="relative h-96 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
        {/* Premium background image */}
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
        
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        
        {/* Content overlay */}
        <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
          <h3 className="text-3xl font-serif font-bold mb-3 drop-shadow-lg">
            {service.title}
          </h3>
          <p className="text-white/90 font-body leading-relaxed drop-shadow mb-4">
            {service.description}
          </p>
          <div className="w-12 h-0.5 bg-accent group-hover:w-16 transition-all duration-300" />
        </div>
      </div>
    </div>
  )
}

export function FeaturedServices() {
  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-4">
            Our Signature Services
          </h2>
          <p className="text-lg text-muted-foreground font-body max-w-2xl mx-auto">
            Discover our curated selection of premium treatments designed to enhance your natural beauty.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/services"
            className="inline-block px-8 py-4 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all duration-300 font-bold text-lg"
          >
            View All Services
          </Link>
        </div>
      </div>
    </section>
  )
}
