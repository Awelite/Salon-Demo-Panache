'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'

const galleryImages = [
  {
    id: 1,
    src: '/gallery-1.jpg',
    alt: 'Professional salon haircut and styling',
    category: 'Styling',
  },
  {
    id: 2,
    src: '/gallery-2.jpg',
    alt: 'Vibrant hair coloring transformation',
    category: 'Coloring',
  },
  {
    id: 3,
    src: '/gallery-3.jpg',
    alt: 'Bridal hairstyle and makeup',
    category: 'Bridal',
  },
  {
    id: 4,
    src: '/gallery-4.jpg',
    alt: 'Keratin hair treatment result',
    category: 'Treatment',
  },
  {
    id: 5,
    src: '/gallery-5.jpg',
    alt: 'Men professional haircut',
    category: 'Men',
  },
  {
    id: 6,
    src: '/gallery-6.jpg',
    alt: 'Luxury salon interior',
    category: 'Studio',
  },
]

const categories = ['All', 'Styling', 'Coloring', 'Bridal', 'Treatment', 'Men', 'Studio']

interface GalleryImageProps {
  image: typeof galleryImages[0]
  onOpen: (image: typeof galleryImages[0]) => void
  isVisible: boolean
  index: number
}

function GalleryImage({ image, onOpen, isVisible, index }: GalleryImageProps) {
  return (
    <div
      className={`transition-all duration-700 ${
        isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
      }`}
      style={{ transitionDelay: isVisible ? `${index * 50}ms` : '0ms' }}
    >
      <div
        className="relative h-72 sm:h-80 bg-muted rounded-lg overflow-hidden cursor-pointer group shadow-md hover:shadow-2xl transition-shadow duration-300"
        onClick={() => onOpen(image)}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Soft gradient overlay with smooth transition */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent group-hover:from-black/50 group-hover:via-black/10 transition-all duration-300 flex items-end p-4">
          <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <p className="text-sm font-medium text-accent">{image.category}</p>
            <p className="text-xs text-white/90 font-body">{image.alt}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

interface LightboxProps {
  image: typeof galleryImages[0] | null
  onClose: () => void
}

function Lightbox({ image, onClose }: LightboxProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [onClose])

  if (!image) return null

  return (
    <div
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="relative max-w-4xl w-full h-[70vh]" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-white hover:text-accent transition-colors z-10"
          aria-label="Close lightbox"
        >
          <X className="w-8 h-8" />
        </button>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          className="object-contain"
          sizes="100vw"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6 text-white">
          <p className="text-sm font-medium text-accent mb-1">{image.category}</p>
          <p className="text-lg font-serif font-bold">{image.alt}</p>
        </div>
      </div>
    </div>
  )
}

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null)
  const [visibleImages, setVisibleImages] = useState<Set<number>>(new Set())
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0')
            setVisibleImages((prev) => new Set(prev).add(index))
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = containerRef.current?.querySelectorAll('[data-index]')
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const filteredImages =
    selectedCategory === 'All'
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory)

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Page Header */}
        <section className="relative py-20 sm:py-28 bg-gradient-to-b from-background to-background">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 right-20 w-64 h-64 bg-accent rounded-full blur-3xl" />
          </div>
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl sm:text-6xl font-serif font-bold text-foreground mb-4">
              Gallery
            </h1>
            <p className="text-xl text-muted-foreground font-body max-w-2xl">
              Explore our portfolio of stunning transformations and premium salon services.
            </p>
          </div>
        </section>

        {/* Gallery */}
        <section className="py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-3 mb-12 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-primary text-white'
                      : 'bg-white border-2 border-border text-foreground hover:border-accent'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Gallery Grid */}
            <div ref={containerRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredImages.map((image, index) => (
                <div key={image.id} data-index={index}>
                  <GalleryImage
                    image={image}
                    onOpen={setSelectedImage}
                    isVisible={visibleImages.has(index)}
                    index={index}
                  />
                </div>
              ))}
            </div>

            {filteredImages.length === 0 && (
              <div className="text-center py-16">
                <p className="text-lg text-muted-foreground">
                  No images in this category yet.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-white border-t border-border py-16 sm:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-4">
              Ready for Your Transformation?
            </h2>
            <p className="text-lg text-muted-foreground font-body mb-8">
              Book your appointment today and become part of our gallery of beautiful transformations.
            </p>
            <a
              href="/booking"
              className="inline-block px-8 py-4 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all duration-300 font-bold"
            >
              Book Now
            </a>
          </div>
        </section>
      </main>

      {/* Lightbox */}
      <Lightbox image={selectedImage} onClose={() => setSelectedImage(null)} />

      <Footer />
    </div>
  )
}
