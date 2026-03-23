'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Premium background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-bg.jpg"
          alt="Luxury salon interior"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        {/* Sophisticated gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-accent font-medium text-sm uppercase tracking-widest mb-4">
            Premium Salon Services
          </p>
          
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-lg">
            Panache
          </h1>

          <p className="text-xl sm:text-2xl text-white/90 mb-8 font-body leading-relaxed max-w-2xl mx-auto drop-shadow">
            Experience luxury salon services crafted for the discerning. Specializing in premium chemical treatments, styling, and personalized beauty solutions.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link
              href="/booking"
              className="px-8 py-4 bg-accent text-primary rounded-lg hover:bg-white hover:shadow-xl transition-all duration-300 font-bold text-lg"
            >
              Book an Appointment
            </Link>
            <Link
              href="/services"
              className="px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white hover:text-primary transition-all duration-300 font-bold text-lg"
            >
              Explore Services
            </Link>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center text-sm text-white/80 backdrop-blur-sm bg-black/20 rounded-lg p-4">
            <div className="flex items-center gap-2 justify-center">
              <span className="text-accent">📍</span>
              <span>ASTC Complex, Abhayapuri, Assam</span>
            </div>
            <div className="flex items-center gap-2 justify-center">
              <span className="text-accent">📞</span>
              <a href="tel:+918822882266" className="hover:text-accent transition-colors">
                +91 8822882266
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-20">
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}
