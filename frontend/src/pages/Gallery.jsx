// Gallery Page
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import SectionHeader from '../components/ui/SectionHeader'

const realImages = [
  '/images/welcome-desk.jpg',
  '/images/floral-table-decor.jpg',
  '/images/sangeet-stage.jpg',
  '/images/bride-lehenga.jpg',
  '/images/floral-pathway.jpg',
  '/images/event-venue.jpg',
  '/images/team-photo.jpg',
  '/images/itinerary-card.jpg',
  '/images/room-key-card.jpg',
  '/images/welcome-booklet.jpg',
  '/images/brand-flyer.jpg',
  '/images/brochure-services.jpg',
  '/images/brochure-about.jpg',
  '/images/brochure-why-us.jpg',
  '/images/room-key-cover.jpg',
  '/images/welcome-desk.jpg',
  '/images/floral-table-decor.jpg',
  '/images/floral-pathway.jpg',
]

const sampleImages = realImages.map((src, i) => ({
  id: i + 1,
  src,
  alt: `Priority Events – photo ${i + 1}`,
}))

export default function Gallery() {
  return (
    <>
      <Helmet><title>Gallery | Priority Events</title></Helmet>
      <section className="relative h-64 overflow-hidden">
        <img src="/images/sangeet-stage.jpg" alt="Priority Events – Spectacular Stage" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-charcoal/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="section-eyebrow text-blush/80 mb-3">Our Work</p>
          <h1 className="font-playfair text-4xl text-white">Gallery</h1>
        </div>
      </section>
      <section className="section-pad bg-ivory">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader eyebrow="Captured Moments" title="Beauty in Every Frame" />
          <div className="masonry-grid">
            {sampleImages.map((img, i) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 6) * 0.07 }}
                className="masonry-item group relative overflow-hidden cursor-pointer"
              >
                <img src={img.src} alt={img.alt} className="w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 bg-rose-gold/30 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
