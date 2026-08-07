import { useState } from 'react'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { HiPhone, HiMail, HiLocationMarker, HiCheckCircle } from 'react-icons/hi'
import { FaWhatsapp } from 'react-icons/fa'
import API from '../utils/api'

export default function Contact() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', eventType: '', eventDate: '', budget: '', message: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await API.post('/leads', { ...form, source: 'contact_page' })
      setSubmitted(true)
    } catch {
      setError('Something went wrong. Please try again or reach us on WhatsApp.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Helmet><title>Contact Us | Priority Events</title></Helmet>

      {/* Hero */}
      <section className="relative h-64 md:h-80 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1920&q=80" alt="Contact" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-charcoal/55" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="section-eyebrow text-blush/80 mb-3">Let's Connect</p>
          <h1 className="font-playfair text-4xl md:text-5xl text-white">Plan Your Dream Event</h1>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Info panel */}
            <div className="lg:col-span-1 space-y-6">
              <div>
                <p className="section-eyebrow mb-2">Reach Us</p>
                <div className="floral-divider justify-start"><span className="text-champagne">✿</span></div>
                <h2 className="font-playfair text-2xl text-charcoal mt-3">We'd Love to Hear From You</h2>
                <p className="font-cormorant text-base italic text-charcoal/60 mt-2">
                  Every great wedding starts with a conversation.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  { icon: HiLocationMarker, label: 'Location', value: 'South Ex Part 1, New Delhi' },
                  { icon: HiPhone, label: 'Phone', value: '+91 93117 63711', href: 'tel:+919311763711' },
                  { icon: HiMail, label: 'Email', value: 'eventspriority@gmail.com', href: 'mailto:eventspriority@gmail.com' },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-3">
                    <div className="w-9 h-9 bg-blush/40 flex items-center justify-center flex-shrink-0">
                      <Icon className="text-rose-gold" size={16} />
                    </div>
                    <div>
                      <p className="font-cormorant text-xs text-rose-gold uppercase tracking-widest">{label}</p>
                      {href ? (
                        <a href={href} className="font-poppins text-sm text-charcoal hover:text-rose-gold transition-colors">{value}</a>
                      ) : (
                        <p className="font-poppins text-sm text-charcoal">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <a
                href="https://wa.me/919311763711?text=Hello%2C%20I%27d%20like%20to%20enquire%20about%20event%20planning%20with%20Priority%20Events."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-[#25D366] text-white px-5 py-3 font-poppins text-sm hover:bg-opacity-90 transition-colors"
              >
                <FaWhatsapp size={20} />
                Chat on WhatsApp
              </a>

              {/* Map placeholder */}
              <div className="w-full h-48 bg-blush/20 border border-blush/40 flex items-center justify-center">
                <p className="font-cormorant italic text-charcoal/40">Google Maps Embed</p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white border border-blush/30 p-12 text-center h-full flex flex-col items-center justify-center"
                >
                  <HiCheckCircle className="text-rose-gold mb-4" size={52} />
                  <h3 className="font-playfair text-2xl text-charcoal mb-2">Thank You!</h3>
                  <p className="font-cormorant text-lg italic text-rose-gold">Your inquiry has been received.</p>
                  <p className="font-poppins text-sm text-charcoal/60 mt-3 max-w-xs">
                    Our team will reach out within 24 hours to discuss your dream celebration.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-white border border-blush/30 p-8 space-y-5">
                  <h3 className="font-playfair text-xl text-charcoal mb-6">Tell Us About Your Event</h3>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="font-cormorant text-xs uppercase tracking-widest text-rose-gold block mb-1.5">Your Name *</label>
                      <input name="name" required value={form.name} onChange={handleChange} className="luxury-input" placeholder="Full name" />
                    </div>
                    <div>
                      <label className="font-cormorant text-xs uppercase tracking-widest text-rose-gold block mb-1.5">Email *</label>
                      <input name="email" type="email" required value={form.email} onChange={handleChange} className="luxury-input" placeholder="your@email.com" />
                    </div>
                    <div>
                      <label className="font-cormorant text-xs uppercase tracking-widest text-rose-gold block mb-1.5">Phone</label>
                      <input name="phone" value={form.phone} onChange={handleChange} className="luxury-input" placeholder="+91 XXXXX XXXXX" />
                    </div>
                    <div>
                      <label className="font-cormorant text-xs uppercase tracking-widest text-rose-gold block mb-1.5">Event Type</label>
                      <select name="eventType" value={form.eventType} onChange={handleChange} className="luxury-input">
                        <option value="">Select event type</option>
                        <option>Wedding</option>
                        <option>Destination Wedding</option>
                        <option>Reception</option>
                        <option>Engagement</option>
                        <option>Mehendi</option>
                        <option>Sangeet</option>
                        <option>Corporate Event</option>
                        <option>Birthday</option>
                        <option>Anniversary</option>
                      </select>
                    </div>
                    <div>
                      <label className="font-cormorant text-xs uppercase tracking-widest text-rose-gold block mb-1.5">Event Date</label>
                      <input name="eventDate" type="date" value={form.eventDate} onChange={handleChange} className="luxury-input" />
                    </div>
                    <div>
                      <label className="font-cormorant text-xs uppercase tracking-widest text-rose-gold block mb-1.5">Approximate Budget</label>
                      <select name="budget" value={form.budget} onChange={handleChange} className="luxury-input">
                        <option value="">Select budget range</option>
                        <option>₹5 – 10 Lakhs</option>
                        <option>₹10 – 25 Lakhs</option>
                        <option>₹25 – 50 Lakhs</option>
                        <option>₹50 Lakhs – 1 Crore</option>
                        <option>₹1 Crore+</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="font-cormorant text-xs uppercase tracking-widest text-rose-gold block mb-1.5">Your Vision</label>
                    <textarea
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      className="luxury-input resize-none"
                      placeholder="Tell us about your dream celebration..."
                    />
                  </div>

                  {error && <p className="font-poppins text-xs text-red-500">{error}</p>}

                  <button type="submit" disabled={loading} className="btn-rose w-full justify-center py-4">
                    <span>{loading ? 'Sending...' : 'Send My Inquiry'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
