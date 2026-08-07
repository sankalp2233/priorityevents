import { useState } from 'react'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import SectionHeader from '../components/ui/SectionHeader'
import { FaMapMarkerAlt } from 'react-icons/fa'
import { HiCheckCircle } from 'react-icons/hi'

const destinations = [
  {
    name: 'Udaipur',
    subtitle: 'The Venice of the East',
    img: 'https://images.unsplash.com/photo-1612534840956-7c3e1ea78dc7?w=700&q=80',
    highlight: 'Lake palace ceremonies, royal havelis',
  },
  {
    name: 'Jaipur',
    subtitle: 'The Pink City',
    img: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=700&q=80',
    highlight: 'Fort weddings, desert sunsets',
  },
  {
    name: 'Goa',
    subtitle: 'Beaches & Portuguese Charm',
    img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=700&q=80',
    highlight: 'Beachfront ceremonies, colonial villas',
  },
  {
    name: 'Rishikesh',
    subtitle: 'Himalayan Serenity',
    img: 'https://images.unsplash.com/photo-1523995462485-3d171b5c8fa9?w=700&q=80',
    highlight: 'Riverside rituals, mountain views',
  },
  {
    name: 'Mussoorie',
    subtitle: 'Queen of Hill Stations',
    img: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=700&q=80',
    highlight: 'Colonial hotels, mist-wrapped valleys',
  },
  {
    name: 'Shimla',
    subtitle: 'Crown of the Himalayas',
    img: 'https://images.unsplash.com/photo-1597040663342-45b6af3d91a5?w=700&q=80',
    highlight: 'Victorian architecture, snow-capped peaks',
  },
]

const packages = [
  {
    name: 'Silver',
    price: '₹15 – 25 Lakhs',
    features: ['Up to 150 guests', 'Venue selection & booking', '2-day event coordination', 'Basic decor package', 'RSVP management'],
  },
  {
    name: 'Gold',
    price: '₹25 – 50 Lakhs',
    features: ['Up to 300 guests', 'Everything in Silver', 'Luxury decor & florals', 'Entertainment booking', 'Dedicated hospitality team', 'Guest welcome kits'],
    featured: true,
  },
  {
    name: 'Diamond',
    price: '₹50 Lakhs+',
    features: ['Unlimited guests', 'Everything in Gold', 'Full destination logistics', 'Bridal suite coordination', 'International vendors', 'Personal wedding concierge'],
  },
]

export default function DestinationWeddings() {
  return (
    <>
      <Helmet><title>Destination Weddings | Priority Events</title></Helmet>

      {/* Hero */}
      <section className="relative h-[70vh] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80" alt="Destination" className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(44,44,44,0.3), rgba(183,110,121,0.3), rgba(44,44,44,0.6))' }} />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="font-cormorant text-sm tracking-[0.4em] uppercase text-blush/90 mb-4">
            ✦ Your World, Your Wedding ✦
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="font-playfair text-4xl md:text-6xl text-white leading-tight max-w-3xl">
            Destination Weddings
            <span className="block italic text-champagne">Across India's Most Beautiful Locations</span>
          </motion.h1>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="mt-8">
            <Link to="/contact" className="btn-rose px-10 py-4">
              <span>Plan My Destination Wedding</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Destinations */}
      <section className="section-pad bg-ivory">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader eyebrow="Choose Your Stage" title="Where Dreams Come True" subtitle="Each destination offers a unique backdrop for your love story." />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((dest, i) => (
              <motion.div
                key={dest.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="luxury-card group overflow-hidden cursor-pointer"
              >
                <div className="overflow-hidden relative">
                  <img src={dest.img} alt={dest.name} className="w-full h-56 object-cover transition-transform duration-600 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <h3 className="font-playfair text-xl text-white">{dest.name}</h3>
                    <p className="font-cormorant text-sm italic text-champagne">{dest.subtitle}</p>
                  </div>
                </div>
                <div className="p-4 flex items-center gap-2">
                  <FaMapMarkerAlt className="text-rose-gold" size={12} />
                  <p className="font-poppins text-xs text-charcoal/60">{dest.highlight}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="section-pad bg-cream">
        <div className="max-w-5xl mx-auto px-6">
          <SectionHeader eyebrow="Investment" title="Destination Wedding Packages" subtitle="Transparent pricing, exceptional value." />

          <div className="grid md:grid-cols-3 gap-6">
            {packages.map((pkg, i) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`relative p-8 ${pkg.featured ? 'border-2 border-champagne bg-white shadow-xl' : 'luxury-card bg-white'}`}
              >
                {pkg.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-champagne text-charcoal px-4 py-1 font-poppins text-xs tracking-widest uppercase">
                    Most Popular
                  </div>
                )}
                <h3 className="font-playfair text-2xl text-charcoal mb-1">{pkg.name}</h3>
                <p className="font-cormorant text-lg italic text-rose-gold mb-5">{pkg.price}</p>
                <ul className="space-y-2.5 mb-7">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <HiCheckCircle className="text-champagne mt-0.5 flex-shrink-0" size={14} />
                      <span className="font-poppins text-xs text-charcoal/65">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className={pkg.featured ? 'btn-rose w-full justify-center block text-center py-3' : 'btn-gold w-full justify-center block text-center py-3'}>
                  <span>Get Started</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-pad bg-ivory">
        <div className="max-w-4xl mx-auto px-6">
          <SectionHeader eyebrow="How It Works" title="Our Planning Process" />
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-blush/50 hidden md:block" />
            {[
              { step: '01', title: 'Initial Consultation', desc: 'We understand your vision, budget, and dream destination in a free 1-hour consultation.' },
              { step: '02', title: 'Destination Scouting', desc: 'Our team visits and curates the finest venues matching your aesthetic and requirements.' },
              { step: '03', title: 'Design & Planning', desc: 'Full event design, vendor sourcing, timeline creation, and guest logistics mapped out.' },
              { step: '04', title: 'Execution & Hospitality', desc: 'Our on-ground team manages every detail so you can be fully present on your day.' },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="flex gap-8 mb-10 relative"
              >
                <div className="w-12 h-12 bg-rose-gold text-white flex items-center justify-center font-playfair text-sm font-semibold flex-shrink-0 z-10">
                  {item.step}
                </div>
                <div className="pt-2">
                  <h3 className="font-playfair text-lg text-charcoal mb-1">{item.title}</h3>
                  <p className="font-poppins text-sm text-charcoal/60 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
