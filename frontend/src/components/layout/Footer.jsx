import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaInstagram, FaFacebookF, FaPinterestP, FaYoutube, FaWhatsapp } from 'react-icons/fa'
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi'

const socials = [
  { icon: FaInstagram, href: '#', label: 'Instagram' },
  { icon: FaFacebookF, href: '#', label: 'Facebook' },
  { icon: FaPinterestP, href: '#', label: 'Pinterest' },
  { icon: FaYoutube, href: '#', label: 'YouTube' },
  { icon: FaWhatsapp, href: 'https://wa.me/919311763711?text=Hello%2C%20I%27m%20interested%20in%20Priority%20Events!', label: 'WhatsApp' },
]

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white/80">
      {/* CTA Banner */}
      <div
        className="py-16 px-6 text-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #B76E79 0%, #8B4A53 50%, #6B2D38 100%)' }}
      >
        <div className="absolute inset-0 opacity-10">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute text-4xl opacity-30 select-none"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                transform: `rotate(${Math.random() * 360}deg)`,
              }}
            >
              ✿
            </div>
          ))}
        </div>
        <div className="relative z-10 max-w-2xl mx-auto">
          <p className="font-cormorant text-sm tracking-[0.3em] uppercase text-blush/80 mb-3">Begin Your Journey</p>
          <h2 className="font-playfair text-3xl md:text-4xl text-white mb-4">
            Let's Create Something Extraordinary
          </h2>
          <p className="font-poppins text-sm text-white/70 mb-8">
            Your dream celebration is just one conversation away.
          </p>
          <Link to="/contact" className="btn-gold inline-flex">
            <span>Start Planning Today</span>
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <h3 className="font-playfair text-xl text-white mb-1">Priority Events</h3>
          <p className="font-cormorant text-sm text-champagne italic tracking-widest mb-5">New Delhi, India</p>
          <p className="font-poppins text-xs leading-relaxed text-white/60 mb-6">
            Turning Celebrations Into Timeless Memories. Luxury wedding planning and destination wedding specialists for discerning couples across India.
          </p>
          <div className="flex gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-8 h-8 border border-white/20 flex items-center justify-center hover:border-champagne hover:text-champagne transition-colors duration-300"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-cormorant text-base tracking-widest uppercase text-champagne mb-5">Quick Links</h4>
          <ul className="space-y-2.5">
            {['About Us', 'Services', 'Portfolio', 'Destination Weddings', 'Gallery', 'Blog', 'Contact'].map((item) => (
              <li key={item}>
                <Link
                  to={`/${item.toLowerCase().replace(/ /g, '-').replace('about-us', 'about').replace('destination-weddings', 'destination-weddings')}`}
                  className="font-poppins text-xs text-white/60 hover:text-champagne transition-colors duration-300 flex items-center gap-2"
                >
                  <span className="w-4 h-px bg-rose-gold inline-block" />
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-cormorant text-base tracking-widest uppercase text-champagne mb-5">Our Services</h4>
          <ul className="space-y-2.5">
            {['Wedding Planning', 'Destination Weddings', 'Wedding Hospitality', 'RSVP Management', 'Decor & Design', 'Artist Booking', 'Corporate Events'].map((s) => (
              <li key={s}>
                <Link
                  to="/services"
                  className="font-poppins text-xs text-white/60 hover:text-champagne transition-colors duration-300 flex items-center gap-2"
                >
                  <span className="w-4 h-px bg-rose-gold inline-block" />
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-cormorant text-base tracking-widest uppercase text-champagne mb-5">Get In Touch</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <HiLocationMarker className="text-rose-gold mt-0.5 flex-shrink-0" size={16} />
              <span className="font-poppins text-xs text-white/60 leading-relaxed">
                South Ex Part 1, New Delhi
              </span>
            </li>
            <li className="flex items-center gap-3">
              <HiPhone className="text-rose-gold flex-shrink-0" size={16} />
              <a href="tel:+919311763711" className="font-poppins text-xs text-white/60 hover:text-champagne transition-colors">
                +91 93117 63711
              </a>
            </li>
            <li className="flex items-center gap-3">
              <HiMail className="text-rose-gold flex-shrink-0" size={16} />
              <a href="mailto:eventspriority@gmail.com" className="font-poppins text-xs text-white/60 hover:text-champagne transition-colors">
                eventspriority@gmail.com
              </a>
            </li>
          </ul>

          {/* Newsletter */}
          <div className="mt-6">
            <p className="font-cormorant text-sm text-white/60 italic mb-3">Subscribe for inspiration</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-white/10 border border-white/20 px-3 py-2.5 text-xs font-poppins text-white placeholder:text-white/40 outline-none focus:border-champagne/60 transition-colors"
              />
              <button className="px-4 py-2.5 bg-rose-gold text-white text-xs font-poppins hover:bg-opacity-90 transition-colors">
                ✦
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-poppins text-xs text-white/40">
            © {new Date().getFullYear()} Priority Events. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Sitemap'].map((item) => (
              <a key={item} href="#" className="font-poppins text-xs text-white/40 hover:text-white/70 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
