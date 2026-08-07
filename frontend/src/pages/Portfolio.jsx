import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import SectionHeader from '../components/ui/SectionHeader'

const categories = ['All', 'Weddings', 'Destination', 'Reception', 'Mehendi', 'Haldi', 'Sangeet', 'Hospitality', 'Corporate']

const items = [
  { id: 1, cat: 'Weddings', title: 'Priya & Arjun', sub: 'Udaipur, 2024', img: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80' },
  { id: 2, cat: 'Destination', title: 'Meera & Rohan', sub: 'Jaipur, 2024', img: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&q=80' },
  { id: 3, cat: 'Reception', title: 'Ananya & Dev', sub: 'New Delhi, 2024', img: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&q=80' },
  { id: 4, cat: 'Mehendi', title: 'Sunita & Vikram', sub: 'Goa, 2023', img: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600&q=80' },
  { id: 5, cat: 'Sangeet', title: 'Ria & Kabir', sub: 'Mumbai, 2023', img: 'https://images.unsplash.com/photo-1525438160292-a4a860951216?w=600&q=80' },
  { id: 6, cat: 'Weddings', title: 'Kavya & Aryan', sub: 'Mussoorie, 2024', img: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80' },
  { id: 7, cat: 'Hospitality', title: 'The Sharma Wedding', sub: 'Delhi, 2024', img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80' },
  { id: 8, cat: 'Corporate', title: 'TechCorp Annual Gala', sub: 'Delhi, 2024', img: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&q=80' },
  { id: 9, cat: 'Haldi', title: 'Nisha & Raj', sub: 'Rishikesh, 2023', img: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=600&q=80' },
]

export default function Portfolio() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? items : items.filter(i => i.cat === active)

  return (
    <>
      <Helmet><title>Portfolio | Priority Events</title></Helmet>

      <section className="relative h-72 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80" alt="Portfolio" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-charcoal/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="section-eyebrow text-blush/80 mb-3">Our Work</p>
          <h1 className="font-playfair text-4xl md:text-5xl text-white">Portfolio</h1>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader eyebrow="Real Celebrations" title="Stories We've Had the Honour to Tell" />

          {/* Filter tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-2 font-poppins text-xs tracking-widest uppercase transition-all duration-300 border ${
                  active === cat
                    ? 'bg-rose-gold text-white border-rose-gold'
                    : 'border-blush/50 text-charcoal/60 hover:border-rose-gold hover:text-rose-gold'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry grid */}
          <div className="masonry-grid">
            <AnimatePresence>
              {filtered.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="masonry-item group relative overflow-hidden cursor-pointer"
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-5">
                    <h3 className="font-playfair text-white text-lg">{item.title}</h3>
                    <p className="font-cormorant text-sm italic text-champagne">{item.sub}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  )
}
