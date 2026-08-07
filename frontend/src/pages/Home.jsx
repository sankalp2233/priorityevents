import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, EffectFade } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/pagination'
import SectionHeader from '../components/ui/SectionHeader'
import { HiStar, HiArrowRight } from 'react-icons/hi'
import { FaMapMarkerAlt } from 'react-icons/fa'

// Hero images — real Priority Events photos
const heroSlides = [
  {
    img: '/images/bride-lehenga.jpg',
    caption: 'Timeless Elegance'
  },
  {
    img: '/images/floral-table-decor.jpg',
    caption: 'Enchanting Celebrations'
  },
  {
    img: '/images/sangeet-stage.jpg',
    caption: 'Spectacular Moments'
  },
]

const services = [
  { title: 'Wedding Planning', icon: '💍', desc: 'End-to-end planning for the most important day of your life.' },
  { title: 'Destination Weddings', icon: '✈️', desc: 'Exotic locations, seamless logistics, unforgettable memories.' },
  { title: 'Wedding Hospitality', icon: '🌸', desc: 'Bespoke guest management and welcome desk services.' },
  { title: 'RSVP Management', icon: '📋', desc: 'Digital RSVP systems with real-time tracking.' },
  { title: 'Decor & Design', icon: '🌺', desc: 'Floral installations, lighting, and thematic design.' },
  { title: 'Artist Booking', icon: '🎵', desc: 'Curated performances from classical to Bollywood.' },
  { title: 'Corporate Events', icon: '🏛️', desc: 'Premium corporate celebrations and product launches.' },
]

const stats = [
  { num: '500+', label: 'Events Executed' },
  { num: '1000+', label: 'Guests Managed' },
  { num: '100+', label: 'Vendor Partners' },
  { num: '98%', label: 'Client Satisfaction' },
]

const testimonials = [
  {
    name: 'Priya & Arjun Sharma',
    event: 'Destination Wedding, Udaipur',
    text: 'Priority Events transformed our dream into reality. Every detail, from the floral arch to the floating candles, was perfection. Our guests still talk about it.',
    rating: 5,
  },
  {
    name: 'Meera & Rohan Kapoor',
    event: 'Grand Wedding, New Delhi',
    text: 'The hospitality team was exceptional. Our 400 guests were welcomed with such warmth — it felt like a 5-star hotel experience throughout.',
    rating: 5,
  },
  {
    name: 'Ananya & Dev Malhotra',
    event: 'Destination Wedding, Jaipur',
    text: 'From the very first meeting to the last goodbye, Priority Events made us feel like royalty. Worth every single rupee.',
    rating: 5,
  },
]

const FloralPetal = ({ style }) => (
  <div
    className="absolute opacity-40 select-none pointer-events-none text-blush"
    style={{ ...style, fontSize: '1.5rem', animation: `petalFall ${6 + Math.random() * 4}s linear infinite` }}
  >
    ✿
  </div>
)

export default function Home() {
  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 600], [0, 120])

  return (
    <>
      <Helmet>
        <title>Priority Events | Luxury Wedding & Event Management, New Delhi</title>
      </Helmet>

      {/* ── HERO ── */}
      <section className="relative h-screen min-h-[600px] overflow-hidden">
        <motion.div style={{ y: heroY }} className="absolute inset-0">
          <Swiper
            modules={[Autoplay, Pagination, EffectFade]}
            effect="fade"
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            loop
            className="w-full h-full"
          >
            {heroSlides.map((slide, i) => (
              <SwiperSlide key={i}>
                <div className="relative w-full h-screen">
                  <img
                    src={slide.img}
                    alt={slide.caption}
                    className="w-full h-full object-cover"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

        {/* Overlay */}
        <div className="hero-overlay absolute inset-0 z-10" />

        {/* Floating petals */}
        {[...Array(12)].map((_, i) => (
          <FloralPetal
            key={i}
            style={{
              left: `${Math.random() * 100}%`,
              top: `-${Math.random() * 20}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${6 + Math.random() * 5}s`,
            }}
          />
        ))}

        {/* Hero content */}
        <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-cormorant text-sm tracking-[0.4em] uppercase text-blush/90 mb-4"
          >
            ✦ New Delhi's Premier Wedding Planners ✦
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="font-playfair text-4xl md:text-6xl lg:text-7xl text-white leading-tight max-w-5xl"
          >
            Crafting Extraordinary
            <span className="block italic text-champagne">Wedding Experiences</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="font-cormorant text-lg md:text-xl text-white/80 italic mt-5 max-w-2xl"
          >
            From intimate ceremonies to grand destination weddings, Priority Events turns dreams into unforgettable celebrations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="flex flex-col sm:flex-row gap-4 mt-10"
          >
            <Link to="/contact" className="btn-rose px-10 py-4">
              <span>Plan Your Event</span>
            </Link>
            <Link to="/portfolio" className="btn-gold px-10 py-4">
              <span>Explore Portfolio</span>
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        >
          <span className="font-cormorant text-xs text-white/60 tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-10 bg-gradient-to-b from-white/60 to-transparent"
          />
        </motion.div>
      </section>

      {/* ── SERVICES PREVIEW ── */}
      <section className="section-pad bg-ivory">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            eyebrow="What We Do"
            title="Crafted With Love, Executed With Precision"
            subtitle="Every celebration is unique. We tailor every detail to your vision."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <Link to="/services" className="luxury-card group block p-6 h-full">
                  <div className="text-3xl mb-4">{service.icon}</div>
                  <h3 className="font-playfair text-lg text-charcoal mb-2 group-hover:text-rose-gold transition-colors">
                    {service.title}
                  </h3>
                  <p className="font-poppins text-xs text-charcoal/60 leading-relaxed">
                    {service.desc}
                  </p>
                  <div className="mt-5 flex items-center gap-2 text-champagne">
                    <span className="font-cormorant text-sm italic">Explore</span>
                    <HiArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOSPITALITY SECTION ── */}
      <section className="section-pad bg-cream relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-blush/20 -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="section-eyebrow mb-3">Our Signature</p>
              <div className="floral-divider justify-start">
                <span className="text-champagne">✿</span>
              </div>
              <h2 className="font-playfair text-3xl md:text-4xl text-charcoal mt-3 mb-6 leading-tight">
                Hospitality
                <span className="block italic text-rose-gold">Beyond Expectations</span>
              </h2>
              <p className="font-cormorant text-lg italic text-charcoal/60 mb-8">
                Our dedicated hospitality team ensures every guest feels cherished from the moment they arrive.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { icon: '🎀', title: 'Guest Welcome Desks', desc: 'Personalized welcome with names, gifts & seating guidance' },
                  { icon: '🛏️', title: 'Room Allocation', desc: 'Coordinated hotel blocks with priority check-ins' },
                  { icon: '✉️', title: 'RSVP Coordination', desc: 'Digital RSVP with real-time guest tracking dashboard' },
                  { icon: '🚗', title: 'Travel Assistance', desc: 'Airport pickups, shuttle services & local transfers' },
                ].map((item) => (
                  <div key={item.title} className="bg-white p-5 border border-blush/40">
                    <div className="text-2xl mb-2">{item.icon}</div>
                    <h4 className="font-playfair text-sm text-charcoal mb-1">{item.title}</h4>
                    <p className="font-poppins text-xs text-charcoal/55 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative overflow-hidden">
                <img
                   src="/images/welcome-desk.jpg"
                   alt="Priority Events hospitality welcome desk"
                   className="w-full h-96 object-cover"
                 />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
              </div>
              <div
                className="absolute -bottom-6 -left-6 bg-white p-5 shadow-lg border border-blush/30"
                style={{ maxWidth: '200px' }}
              >
                <p className="font-playfair text-3xl text-rose-gold font-semibold">24/7</p>
                <p className="font-cormorant text-sm italic text-charcoal/70">Guest Support on Your Big Day</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FEATURED WEDDINGS ── */}
      <section className="section-pad bg-ivory">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            eyebrow="Featured Celebrations"
            title="Stories Written in Flowers & Light"
            subtitle="A glimpse into the weddings we've had the privilege of crafting."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { img: '/images/floral-pathway.jpg', title: 'Yash & Nimisha', location: 'Lemon Tree Premier, Rishikesh' },
              { img: '/images/event-venue.jpg', title: 'Grand Reception', location: 'New Delhi' },
              { img: '/images/floral-table-decor.jpg', title: 'Elegant Celebration', location: 'Destination Wedding' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="group relative overflow-hidden cursor-pointer img-overlay"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-playfair text-xl text-white">{item.title}</h3>
                  <div className="flex items-center gap-1.5 mt-1">
                    <FaMapMarkerAlt size={10} className="text-champagne" />
                    <p className="font-cormorant text-sm italic text-white/80">{item.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/portfolio" className="btn-gold inline-flex">
              <span>View All Weddings</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section
        className="py-20 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #2C2C2C 0%, #3d2324 100%)' }}
      >
        <div className="absolute inset-0 opacity-5">
          {[...Array(30)].map((_, i) => (
            <div key={i} className="absolute text-3xl text-champagne" style={{ left: `${Math.random()*100}%`, top: `${Math.random()*100}%` }}>✿</div>
          ))}
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-10 text-center">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <p className="font-playfair text-4xl md:text-5xl text-champagne font-semibold">{stat.num}</p>
              <p className="font-cormorant text-base text-white/60 italic mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── DESTINATION TEASER ── */}
      <section className="section-pad bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            eyebrow="Dream Destinations"
            title="Where Will Your Story Begin?"
            subtitle="From Himalayan valleys to desert palaces, we plan weddings in India's most breathtaking locations."
          />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { name: 'Rishikesh', img: 'https://images.unsplash.com/photo-1523995462485-3d171b5c8fa9?w=400&q=80' },
              { name: 'Jaipur', img: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=400&q=80' },
              { name: 'Udaipur', img: 'https://images.unsplash.com/photo-1612534840956-7c3e1ea78dc7?w=400&q=80' },
              { name: 'Goa', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&q=80' },
              { name: 'Mussoorie', img: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=400&q=80' },
              { name: 'Shimla', img: 'https://images.unsplash.com/photo-1597040663342-45b6af3d91a5?w=400&q=80' },
            ].map((dest, i) => (
              <motion.div
                key={dest.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="group relative overflow-hidden cursor-pointer"
              >
                <img
                  src={dest.img}
                  alt={dest.name}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
                <p className="absolute bottom-3 left-0 right-0 text-center font-playfair text-sm text-white font-medium">
                  {dest.name}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/destination-weddings" className="btn-rose inline-flex">
              <span>Explore Destinations</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="section-pad bg-ivory">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            eyebrow="Love Stories"
            title="What Our Couples Say"
            subtitle="The greatest reward is a couple's joy. Here are some of theirs."
          />

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="luxury-card p-7"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <HiStar key={j} className="text-champagne" size={16} />
                  ))}
                </div>
                <p className="font-cormorant text-lg italic text-charcoal/75 leading-relaxed mb-6">
                  "{t.text}"
                </p>
                <div className="border-t border-blush/40 pt-4">
                  <p className="font-playfair text-sm text-charcoal">{t.name}</p>
                  <p className="font-cormorant text-xs text-rose-gold italic mt-0.5">{t.event}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/testimonials" className="btn-gold inline-flex">
              <span>Read More Stories</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── INSTAGRAM GRID ── */}
      <section className="section-pad bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            eyebrow="@priorityevents.in"
            title="Follow Our Journey"
            subtitle="A peek into the beautiful moments we capture every day."
          />

          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {[
              '/images/welcome-desk.jpg',
              '/images/sangeet-stage.jpg',
              '/images/floral-table-decor.jpg',
              '/images/floral-pathway.jpg',
              '/images/event-venue.jpg',
              '/images/team-photo.jpg',
            ].map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="group relative overflow-hidden aspect-square cursor-pointer"
              >
                <img src={src} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-rose-gold/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white text-2xl">✿</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT CTA ── */}
      <section
        className="py-24 px-6 text-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #B76E79 0%, #8B4A53 40%, #6B2D38 100%)' }}
      >
        <div className="absolute inset-0 opacity-10">
          {[...Array(15)].map((_, i) => (
            <div key={i} className="absolute text-5xl" style={{ left: `${Math.random()*100}%`, top: `${Math.random()*100}%`, opacity: 0.3 }}>✿</div>
          ))}
        </div>
        <div className="relative z-10 max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-cormorant text-sm tracking-[0.3em] uppercase text-blush/80 mb-4">Begin Your Story</p>
            <h2 className="font-playfair text-3xl md:text-5xl text-white leading-tight mb-5">
              Start Planning Your
              <span className="block italic"> Dream Wedding</span>
            </h2>
            <p className="font-cormorant text-lg italic text-white/70 mb-10">
              Our team of luxury wedding specialists is ready to bring your vision to life.
            </p>
            <Link to="/contact" className="btn-gold inline-flex text-white border-white/60 hover:text-charcoal">
              <span>Start Planning Today</span>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}
