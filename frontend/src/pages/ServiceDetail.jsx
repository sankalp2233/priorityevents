import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { HiCheckCircle } from 'react-icons/hi'

const serviceData = {
  'wedding-planning': {
    title: 'Wedding Planning',
    subtitle: 'End-to-end elegance, from first consultation to final farewell.',
    img: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80',
    features: ['Venue selection and booking', 'Full vendor management', 'Design & decor direction', 'Budget management', 'Day-of coordination', 'Guest management'],
    process: [
      { step: '01', title: 'Consultation', desc: 'We spend time getting to know you, your partner, and your vision.' },
      { step: '02', title: 'Concept Design', desc: 'We create a bespoke concept tailored to your aesthetic and budget.' },
      { step: '03', title: 'Vendor Curation', desc: 'We connect you with our exclusive network of trusted professionals.' },
      { step: '04', title: 'Execution', desc: 'Our team is present on your day, handling every last detail.' },
    ],
    faqs: [
      { q: 'How far in advance should I book?', a: 'We recommend booking at least 9-12 months before your wedding date, especially for peak season.' },
      { q: 'Do you handle all vendor payments?', a: 'Yes — we manage all vendor communications and can handle payments on your behalf.' },
    ],
  },
}

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = serviceData[slug] || { title: slug.replace(/-/g, ' '), img: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1920&q=80', features: [], process: [], faqs: [] }

  return (
    <>
      <Helmet><title>{service.title} | Priority Events</title></Helmet>
      <section className="relative h-72 overflow-hidden">
        <img src={service.img} alt={service.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-charcoal/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="section-eyebrow text-blush/80 mb-3">Our Services</p>
          <h1 className="font-playfair text-4xl text-white capitalize">{service.title}</h1>
          {service.subtitle && <p className="font-cormorant text-lg italic text-white/70 mt-2">{service.subtitle}</p>}
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="max-w-4xl mx-auto px-6 space-y-16">
          {/* Features */}
          {service.features.length > 0 && (
            <div>
              <h2 className="font-playfair text-2xl text-charcoal mb-6">What's Included</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {service.features.map((f) => (
                  <div key={f} className="flex items-center gap-3">
                    <HiCheckCircle className="text-champagne flex-shrink-0" size={16} />
                    <span className="font-poppins text-sm text-charcoal/70">{f}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Process */}
          {service.process.length > 0 && (
            <div>
              <h2 className="font-playfair text-2xl text-charcoal mb-6">Our Process</h2>
              <div className="space-y-5">
                {service.process.map((p) => (
                  <div key={p.step} className="flex gap-5">
                    <div className="w-10 h-10 bg-rose-gold text-white flex items-center justify-center font-playfair text-sm font-semibold flex-shrink-0">{p.step}</div>
                    <div>
                      <h3 className="font-playfair text-base text-charcoal mb-0.5">{p.title}</h3>
                      <p className="font-poppins text-xs text-charcoal/60">{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* FAQs */}
          {service.faqs.length > 0 && (
            <div>
              <h2 className="font-playfair text-2xl text-charcoal mb-6">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {service.faqs.map((faq) => (
                  <div key={faq.q} className="border border-blush/40 p-5">
                    <h3 className="font-playfair text-sm text-charcoal mb-2">{faq.q}</h3>
                    <p className="font-poppins text-xs text-charcoal/60">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="text-center pt-4">
            <Link to="/contact" className="btn-rose inline-flex">
              <span>Inquire About This Service</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
