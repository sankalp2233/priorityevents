import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { HiStar } from 'react-icons/hi'
import SectionHeader from '../components/ui/SectionHeader'

const testimonials = [
  { name: 'Priya & Arjun Sharma', event: 'Destination Wedding, Udaipur', text: 'Priority Events transformed our dream into reality. Every detail was perfection. Our guests still talk about it.', rating: 5 },
  { name: 'Meera & Rohan Kapoor', event: 'Grand Wedding, New Delhi', text: 'The hospitality team was exceptional. 400 guests welcomed with such warmth — it felt like a 5-star hotel.', rating: 5 },
  { name: 'Ananya & Dev Malhotra', event: 'Destination Wedding, Jaipur', text: 'From the first meeting to the last goodbye, we felt like royalty. Worth every rupee.', rating: 5 },
  { name: 'Sunita & Vikram Nair', event: 'Beach Wedding, Goa', text: 'The most magical evening of our lives. Flawless execution and breathtaking decor.', rating: 5 },
  { name: 'Kavya & Aryan Mehta', event: 'Hill Wedding, Mussoorie', text: 'We had so many worries about a destination wedding but the team handled everything seamlessly.', rating: 5 },
  { name: 'Ria & Kabir Singh', event: 'River Wedding, Rishikesh', text: 'A spiritual, beautiful, perfectly executed ceremony. We could not have asked for more.', rating: 5 },
]

export default function Testimonials() {
  return (
    <>
      <Helmet><title>Testimonials | Priority Events</title></Helmet>
      <section className="relative h-64 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80" alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-charcoal/55" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="section-eyebrow text-blush/80 mb-3">Love Letters</p>
          <h1 className="font-playfair text-4xl text-white">What Our Couples Say</h1>
        </div>
      </section>
      <section className="section-pad bg-ivory">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader eyebrow="Real Stories" title="Celebrations That Left a Mark" subtitle="Our greatest honour is a couple's joy." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.12 }}
                className="luxury-card p-7"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => <HiStar key={j} className="text-champagne" size={16} />)}
                </div>
                <p className="font-cormorant text-lg italic text-charcoal/75 leading-relaxed mb-5">"{t.text}"</p>
                <div className="border-t border-blush/40 pt-4">
                  <p className="font-playfair text-sm text-charcoal">{t.name}</p>
                  <p className="font-cormorant text-xs text-rose-gold italic mt-0.5">{t.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
