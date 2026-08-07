import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import SectionHeader from '../components/ui/SectionHeader'

const values = [
  { icon: '💎', title: 'Luxury', desc: 'We believe every celebration deserves the finest details.' },
  { icon: '🤝', title: 'Trust', desc: 'Building relationships rooted in transparency and care.' },
  { icon: '✨', title: 'Precision', desc: 'Every timeline, every arrangement — executed flawlessly.' },
  { icon: '❤️', title: 'Passion', desc: 'We love what we do, and it shows in every event.' },
]

const team = [
  { name: 'Ansh Gupta', role: 'Founder & Director', img: '/images/ansh-gupta.jpg' },
]

export default function About() {
  return (
    <>
      <Helmet><title>About Us | Priority Events</title></Helmet>

      {/* Hero */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <img
          src="/images/event-venue.jpg"
          alt="About"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="section-eyebrow text-blush/80 mb-3">Our Story</p>
          <h1 className="font-playfair text-4xl md:text-5xl text-white">About Priority Events</h1>
        </div>
      </section>

      {/* Story */}
      <section className="section-pad bg-ivory">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="section-eyebrow mb-3">Who We Are</p>
              <div className="floral-divider justify-start"><span className="text-champagne">✿</span></div>
              <h2 className="font-playfair text-3xl mt-3 mb-5 text-charcoal">
                Born from a Love of<span className="italic text-rose-gold block">Beautiful Beginnings</span>
              </h2>
              <p className="font-cormorant text-lg italic text-charcoal/70 mb-4 leading-relaxed">
                Priority Events was founded in New Delhi with a singular mission: to make every couple feel like royalty on their most special day.
              </p>
              <p className="font-poppins text-sm text-charcoal/60 leading-relaxed mb-4">
                What started as a small team with a big dream has grown into one of India's most trusted luxury event management companies. With over 500 events executed and a dedicated team of specialists, we bring unparalleled creativity, logistical precision, and heartfelt service to every celebration.
              </p>
              <p className="font-poppins text-sm text-charcoal/60 leading-relaxed">
                From the first consultation to the last dance, we are with you every step of the way, ensuring your celebration is everything you've ever imagined — and more.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <img
                src="/images/floral-table-decor.jpg"
                alt="Our story"
                className="w-full h-80 object-cover object-center"
              />
              <div className="absolute -bottom-5 -right-5 bg-rose-gold p-5 text-white">
                <p className="font-playfair text-3xl font-semibold">10+</p>
                <p className="font-cormorant text-sm italic">Years of Excellence</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad bg-cream">
        <div className="max-w-5xl mx-auto px-6">
          <SectionHeader eyebrow="What Drives Us" title="Our Core Values" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="luxury-card p-6 text-center"
              >
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="font-playfair text-lg text-charcoal mb-2">{v.title}</h3>
                <p className="font-poppins text-xs text-charcoal/55 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="section-pad bg-ivory">
        <div className="max-w-5xl mx-auto px-6">
          <SectionHeader eyebrow="The Person Behind the Magic" title="Meet Our Founder" />
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="luxury-card group overflow-hidden"
            >
              <div className="overflow-hidden aspect-[3/4]">
                <img
                  src="/images/ansh-gupta.jpg"
                  alt="Ansh Gupta"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 text-center">
                <h3 className="font-playfair text-xl text-charcoal">Ansh Gupta</h3>
                <p className="font-cormorant text-base italic text-rose-gold mt-1">Founder &amp; Director</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="section-eyebrow mb-3">Vision &amp; Mission</p>
              <div className="floral-divider justify-start"><span className="text-champagne">✿</span></div>
              <h2 className="font-playfair text-2xl mt-3 mb-5 text-charcoal leading-snug">
                &ldquo;Your Vision,
                <span className="italic text-rose-gold block">Our Priority.&rdquo;</span>
              </h2>
              <p className="font-cormorant text-lg italic text-charcoal/70 mb-4 leading-relaxed">
                At Priority Events, we create memorable experiences through innovative planning, flawless execution, and personalised event management.
              </p>
              <p className="font-poppins text-sm text-charcoal/60 leading-relaxed">
                With a passion for perfection and an eye for detail, Ansh Gupta founded Priority Events with one goal — to turn every celebration into a timeless memory.
              </p>
            </motion.div>
          </div>

          {/* Our Team Photo */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-16"
          >
            <SectionHeader eyebrow="Our Team" title="The Dream Team" subtitle="A dedicated crew committed to making every event extraordinary." />
            <div className="relative overflow-hidden rounded-sm shadow-lg">
              <img
                src="/images/team-photo.jpg"
                alt="Priority Events Team"
                className="w-full h-[600px] object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
              <p className="absolute bottom-5 left-0 right-0 text-center font-cormorant text-xl italic text-white">
                Together, we turn dreams into celebrations.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
