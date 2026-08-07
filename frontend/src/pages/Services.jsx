import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import SectionHeader from '../components/ui/SectionHeader'
import { HiArrowRight } from 'react-icons/hi'

const services = [
  { slug: 'wedding-planning', title: 'Wedding Planning', icon: '💍', desc: 'Comprehensive end-to-end planning for every aspect of your dream wedding.', img: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80' },
  { slug: 'destination-weddings', title: 'Destination Weddings', icon: '✈️', desc: 'Breathtaking locations, seamless logistics, unforgettable celebrations.', img: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&q=80' },
  { slug: 'wedding-hospitality', title: 'Wedding Hospitality', icon: '🌸', desc: 'Bespoke guest management from arrival to departure.', img: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600&q=80' },
  { slug: 'rsvp-management', title: 'RSVP Management', icon: '📋', desc: 'Digital RSVP systems with real-time tracking and guest insights.', img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80' },
  { slug: 'decor-design', title: 'Decor & Design', icon: '🌺', desc: 'Stunning floral installations, lighting, and thematic decor.', img: 'https://images.unsplash.com/photo-1525438160292-a4a860951216?w=600&q=80' },
  { slug: 'venue-selection', title: 'Venue Selection', icon: '🏛️', desc: 'Access to exclusive venues across India\'s most iconic locations.', img: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80' },
  { slug: 'entertainment', title: 'Entertainment', icon: '🎵', desc: 'Curated entertainment from classical ensembles to Bollywood performers.', img: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&q=80' },
  { slug: 'artist-booking', title: 'Artist Booking', icon: '🎤', desc: 'Access to India\'s top performers and international talent.', img: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=600&q=80' },
  { slug: 'corporate-events', title: 'Corporate Events', icon: '🏢', desc: 'Polished corporate celebrations and high-impact product launches.', img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80' },
  { slug: 'birthday-celebrations', title: 'Birthday Celebrations', icon: '🎂', desc: 'Bespoke birthday parties from intimate dinners to grand galas.', img: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80' },
  { slug: 'anniversary-celebrations', title: 'Anniversaries', icon: '🥂', desc: 'Renew your vows or celebrate milestones in style.', img: 'https://images.unsplash.com/photo-1525772764200-be829a350797?w=600&q=80' },
]

export default function Services() {
  return (
    <>
      <Helmet><title>Services | Priority Events</title></Helmet>

      {/* Hero */}
      <section className="relative h-72 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1920&q=80" alt="Services" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-charcoal/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="section-eyebrow text-blush/80 mb-3">What We Offer</p>
          <h1 className="font-playfair text-4xl md:text-5xl text-white">Our Services</h1>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            eyebrow="Tailored to You"
            title="Everything Your Celebration Needs"
            subtitle="From intimate ceremonies to grand celebrations — we do it all with equal love."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              >
                <Link to={`/services/${service.slug}`} className="luxury-card group block overflow-hidden">
                  <div className="overflow-hidden">
                    <img
                      src={service.img}
                      alt={service.title}
                      className="w-full h-44 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-2xl">{service.icon}</span>
                      <h3 className="font-playfair text-lg text-charcoal group-hover:text-rose-gold transition-colors">{service.title}</h3>
                    </div>
                    <p className="font-poppins text-xs text-charcoal/55 leading-relaxed mb-4">{service.desc}</p>
                    <div className="flex items-center gap-2 text-champagne">
                      <span className="font-cormorant text-sm italic">Learn More</span>
                      <HiArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
