'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { useState } from 'react'
import { Calendar, Clock, User, Mail, Phone } from 'lucide-react'

const services = [
  { id: 'coloring', name: 'Hair Coloring', duration: '2-3 hours', price: '₹2,500+' },
  { id: 'keratin', name: 'Keratin Treatment', duration: '3-4 hours', price: '₹4,000+' },
  { id: 'styling', name: 'Hair Styling', duration: '45 mins - 2 hours', price: '₹600-1,500' },
  { id: 'bridal', name: 'Bridal Services', duration: '1-2 hours', price: '₹2,500+' },
  { id: 'spa', name: 'Hair Spa', duration: '1 hour', price: '₹1,200' },
  { id: 'facial', name: 'Facial', duration: '45 mins - 1 hour', price: '₹1,000' },
]

const timeSlots = [
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '2:00 PM',
  '2:30 PM',
  '3:00 PM',
  '3:30 PM',
  '4:00 PM',
  '4:30 PM',
  '5:00 PM',
  '5:30 PM',
  '6:00 PM',
  '6:30 PM',
  '7:00 PM',
  '7:30 PM',
]

interface FormData {
  name: string
  email: string
  phone: string
  service: string
  date: string
  time: string
  notes: string
}

export default function BookingPage() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    notes: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Here you would typically send the form data to a server
    console.log('Booking submitted:', formData)
    
    setSubmitted(true)
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        date: '',
        time: '',
        notes: '',
      })
      setSubmitted(false)
    }, 3000)
  }

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0]

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Page Header */}
        <section className="bg-white border-b border-border py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl sm:text-6xl font-serif font-bold text-foreground mb-4">
              Book an Appointment
            </h1>
            <p className="text-xl text-muted-foreground font-body max-w-2xl">
              Schedule your personalized salon experience. Our team is ready to make you look and feel your best.
            </p>
          </div>
        </section>

        {/* Booking Form Section */}
        <section className="py-16 sm:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Booking Form */}
              <div className="md:col-span-2">
                {submitted ? (
                  <div className="bg-white rounded-lg border-2 border-accent p-8 text-center animate-fade-in">
                    <div className="text-5xl mb-4">✓</div>
                    <h3 className="text-2xl font-serif font-bold text-foreground mb-2">
                      Booking Confirmed!
                    </h3>
                    <p className="text-muted-foreground font-body mb-4">
                      Thank you for your booking. We've received your request and will confirm your appointment shortly via email and phone.
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Our team will contact you to confirm the exact date and time that works best for you.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Personal Information */}
                    <div className="bg-white rounded-lg p-6 border border-border">
                      <h3 className="text-xl font-serif font-bold text-foreground mb-4">
                        Your Information
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <label className="flex items-center text-sm font-medium text-foreground mb-2">
                            <User className="w-4 h-4 mr-2 text-accent" />
                            Full Name
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                            placeholder="Enter your full name"
                            className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                          />
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label className="flex items-center text-sm font-medium text-foreground mb-2">
                              <Mail className="w-4 h-4 mr-2 text-accent" />
                              Email
                            </label>
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              required
                              placeholder="your@email.com"
                              className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                            />
                          </div>
                          <div>
                            <label className="flex items-center text-sm font-medium text-foreground mb-2">
                              <Phone className="w-4 h-4 mr-2 text-accent" />
                              Phone Number
                            </label>
                            <input
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleInputChange}
                              required
                              placeholder="+91 XXXXX XXXXX"
                              className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Service & DateTime Selection */}
                    <div className="bg-white rounded-lg p-6 border border-border">
                      <h3 className="text-xl font-serif font-bold text-foreground mb-4">
                        Select Your Service
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <label className="text-sm font-medium text-foreground mb-2 block">
                            Service
                          </label>
                          <select
                            name="service"
                            value={formData.service}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all bg-white"
                          >
                            <option value="">Choose a service</option>
                            {services.map((service) => (
                              <option key={service.id} value={service.id}>
                                {service.name} • {service.price}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label className="flex items-center text-sm font-medium text-foreground mb-2">
                              <Calendar className="w-4 h-4 mr-2 text-accent" />
                              Date
                            </label>
                            <input
                              type="date"
                              name="date"
                              value={formData.date}
                              onChange={handleInputChange}
                              required
                              min={today}
                              className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                            />
                          </div>
                          <div>
                            <label className="flex items-center text-sm font-medium text-foreground mb-2">
                              <Clock className="w-4 h-4 mr-2 text-accent" />
                              Time
                            </label>
                            <select
                              name="time"
                              value={formData.time}
                              onChange={handleInputChange}
                              required
                              className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all bg-white"
                            >
                              <option value="">Select time slot</option>
                              {timeSlots.map((slot) => (
                                <option key={slot} value={slot}>
                                  {slot}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Additional Notes */}
                    <div className="bg-white rounded-lg p-6 border border-border">
                      <h3 className="text-xl font-serif font-bold text-foreground mb-4">
                        Additional Information
                      </h3>
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">
                          Notes (Optional)
                        </label>
                        <textarea
                          name="notes"
                          value={formData.notes}
                          onChange={handleInputChange}
                          placeholder="Any special requests or preferences? Let us know..."
                          rows={4}
                          className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all font-body resize-none"
                        />
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full py-4 bg-primary text-white rounded-lg font-bold text-lg hover:bg-primary/90 transition-all duration-300"
                    >
                      Confirm Booking
                    </button>
                  </form>
                )}
              </div>

              {/* Sidebar - Info & Hours */}
              <div className="space-y-6">
                {/* Contact Info */}
                <div className="bg-white rounded-lg p-6 border border-border">
                  <h3 className="text-xl font-serif font-bold text-foreground mb-4">
                    Contact Us
                  </h3>
                  <div className="space-y-4 text-sm text-muted-foreground font-body">
                    <div>
                      <p className="font-medium text-foreground mb-1">Phone</p>
                      <a href="tel:+918822882266" className="hover:text-accent transition-colors">
                        +91 8822882266
                      </a>
                    </div>
                    <div>
                      <p className="font-medium text-foreground mb-1">Email</p>
                      <a href="mailto:info@panachesalon.com" className="hover:text-accent transition-colors break-all">
                        info@panachesalon.com
                      </a>
                    </div>
                    <div>
                      <p className="font-medium text-foreground mb-1">Address</p>
                      <p>ASTC Complex, Abhayapuri, Assam</p>
                    </div>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="bg-white rounded-lg p-6 border border-border">
                  <h3 className="text-xl font-serif font-bold text-foreground mb-4">
                    Business Hours
                  </h3>
                  <ul className="space-y-2 text-sm text-muted-foreground font-body">
                    <li className="flex justify-between">
                      <span>Mon - Fri</span>
                      <span className="font-medium text-foreground">10 AM - 8 PM</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Saturday</span>
                      <span className="font-medium text-foreground">Closed</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Sunday</span>
                      <span className="font-medium text-foreground">10 AM - 8 PM</span>
                    </li>
                  </ul>
                </div>

                {/* Note */}
                <div className="bg-accent/10 rounded-lg p-4 border border-accent/30">
                  <p className="text-sm text-foreground font-medium mb-2">
                    Quick Note:
                  </p>
                  <p className="text-sm text-muted-foreground font-body">
                    We'll confirm your booking and may adjust the time based on availability. You'll receive confirmation details via email.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
