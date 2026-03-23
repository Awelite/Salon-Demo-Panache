'use client'

import { useEffect, useState } from 'react'

const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    text: 'Panache transformed my hair completely. The keratin treatment is worth every penny. The team is so professional and welcoming.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Amit Patel',
    text: 'Best salon experience I\'ve had. They understand what you want and deliver beyond expectations. Highly recommend!',
    rating: 5,
  },
  {
    id: 3,
    name: 'Neha Gupta',
    text: 'Got my bridal makeup done here and felt like a queen. Every detail was perfect. Thank you, Panache!',
    rating: 5,
  },
  {
    id: 4,
    name: 'Rahul Singh',
    text: 'The hair coloring service is exceptional. They use premium products and the results are stunning. Worth the visit!',
    rating: 5,
  },
]

interface TestimonialCardProps {
  testimonial: typeof testimonials[0]
  isActive: boolean
}

function TestimonialCard({ testimonial, isActive }: TestimonialCardProps) {
  return (
    <div
      className={`transition-all duration-700 ${
        isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <div className="bg-white rounded-lg p-8 border border-border shadow-lg hover:shadow-xl transition-shadow duration-300">
        {/* Quote icon */}
        <div className="text-5xl text-accent mb-4 opacity-30">
          "
        </div>
        
        {/* Stars */}
        <div className="flex gap-1 mb-6">
          {Array(testimonial.rating)
            .fill(null)
            .map((_, i) => (
              <span key={i} className="text-accent text-lg">
                ★
              </span>
            ))}
        </div>
        
        {/* Review text */}
        <p className="text-lg text-foreground mb-6 font-body leading-relaxed italic">
          "{testimonial.text}"
        </p>
        
        {/* Author */}
        <div className="flex items-center gap-3 pt-4 border-t border-border">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
            <span className="text-primary font-bold text-sm">
              {testimonial.name.charAt(0)}
            </span>
          </div>
          <div>
            <p className="font-serif font-bold text-foreground text-sm">{testimonial.name}</p>
            <p className="text-xs text-muted-foreground">Salon Client</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-20 sm:py-28 bg-gradient-to-b from-background via-white/50 to-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="absolute top-20 left-10 w-96 h-96 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-secondary rounded-full blur-3xl" />
      </div>
      
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-muted-foreground font-body">
            Trusted by beauty enthusiasts across Assam
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              isActive={index === activeIndex}
            />
          ))}

          {/* Navigation Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`rounded-full transition-all duration-300 ${
                  index === activeIndex ? 'bg-accent w-8 h-2' : 'w-2 h-2 bg-border hover:bg-secondary'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
