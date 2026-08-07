import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiX } from 'react-icons/hi'
import API from '../../utils/api'

export default function InquiryPopup() {
  const [open, setOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', eventType: '' })

  useEffect(() => {
    const dismissed = sessionStorage.getItem('inquiry_dismissed')
    if (!dismissed) {
      const timer = setTimeout(() => setOpen(true), 8000)
      return () => clearTimeout(timer)
    }
  }, [])

  const dismiss = () => {
    setOpen(false)
    sessionStorage.setItem('inquiry_dismissed', '1')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await API.post('/leads', { ...form, source: 'popup' })
      setSubmitted(true)
      setTimeout(dismiss, 2500)
    } catch {
      // fail silently
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          style={{ background: 'rgba(44,44,44,0.6)', backdropFilter: 'blur(4px)' }}
          onClick={dismiss}
        >
          <motion.div
            initial={{ scale: 0.85, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-ivory max-w-md w-full relative overflow-hidden"
          >
            {/* Decorative top */}
            <div className="h-2 bg-gradient-to-r from-rose-gold via-champagne to-rose-gold" />

            <button
              onClick={dismiss}
              className="absolute top-4 right-4 text-charcoal/40 hover:text-charcoal transition-colors"
            >
              <HiX size={20} />
            </button>

            <div className="px-8 py-8">
              {submitted ? (
                <div className="text-center py-4">
                  <div className="text-4xl mb-3">✿</div>
                  <h3 className="font-playfair text-xl text-charcoal mb-2">Thank You!</h3>
                  <p className="font-cormorant text-base text-rose-gold italic">
                    We'll reach out within 24 hours.
                  </p>
                </div>
              ) : (
                <>
                  <p className="section-eyebrow text-center mb-2">Exclusive Offer</p>
                  <h3 className="font-playfair text-2xl text-charcoal text-center mb-1">
                    Plan Your Dream Wedding
                  </h3>
                  <p className="font-cormorant text-base text-rose-gold italic text-center mb-6">
                    Get a free consultation with our experts
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-3">
                    <input
                      required
                      className="luxury-input"
                      placeholder="Your Name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                    <input
                      required
                      type="email"
                      className="luxury-input"
                      placeholder="Email Address"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                    <input
                      className="luxury-input"
                      placeholder="Phone Number"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                    <select
                      className="luxury-input"
                      value={form.eventType}
                      onChange={(e) => setForm({ ...form, eventType: e.target.value })}
                    >
                      <option value="">Event Type</option>
                      <option>Wedding</option>
                      <option>Destination Wedding</option>
                      <option>Reception</option>
                      <option>Engagement</option>
                      <option>Corporate Event</option>
                    </select>
                    <button type="submit" className="btn-rose w-full justify-center mt-2">
                      <span>Request Free Consultation</span>
                    </button>
                  </form>

                  <p className="font-poppins text-xs text-charcoal/40 text-center mt-4">
                    No spam. Unsubscribe anytime.
                  </p>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
