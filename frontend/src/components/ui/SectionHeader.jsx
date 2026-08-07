import { motion } from 'framer-motion'

export default function SectionHeader({ eyebrow, title, subtitle, center = true, light = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className={`mb-14 ${center ? 'text-center' : ''}`}
    >
      {eyebrow && (
        <p className={`section-eyebrow mb-3 ${light ? 'text-blush/80' : 'text-rose-gold'}`}>
          {eyebrow}
        </p>
      )}
      <div className={`floral-divider ${center ? '' : 'justify-start'}`}>
        <span className="text-champagne text-xl">✿</span>
      </div>
      <h2
        className={`font-playfair text-3xl md:text-4xl lg:text-5xl mt-3 leading-tight ${
          light ? 'text-white' : 'text-charcoal'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`font-cormorant text-lg italic mt-4 max-w-2xl ${center ? 'mx-auto' : ''} ${
            light ? 'text-white/70' : 'text-charcoal/60'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
