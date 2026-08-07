import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import SectionHeader from '../components/ui/SectionHeader'
import API from '../utils/api'

const samplePosts = [
  { _id: '1', slug: 'top-destination-wedding-venues', title: '10 Most Breathtaking Destination Wedding Venues in India', category: 'Destinations', excerpt: 'From Udaipur\'s lake palaces to Goa\'s sun-kissed shores, discover the venues that are setting new standards in luxury weddings.', coverImage: 'https://images.unsplash.com/photo-1612534840956-7c3e1ea78dc7?w=600&q=80', createdAt: '2024-02-15' },
  { _id: '2', slug: 'wedding-hospitality-tips', title: 'The Art of Wedding Hospitality: Making Every Guest Feel Special', category: 'Hospitality', excerpt: 'A truly great wedding is not just about the couple — it\'s about the experience of every single guest who attends.', coverImage: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600&q=80', createdAt: '2024-01-28' },
  { _id: '3', slug: 'wedding-decor-trends-2024', title: 'Wedding Decor Trends Dominating 2024', category: 'Decor', excerpt: 'Floral installations, midnight-bloom palettes, and sustainable luxury — the decor trends redefining Indian weddings.', coverImage: 'https://images.unsplash.com/photo-1525438160292-a4a860951216?w=600&q=80', createdAt: '2024-01-10' },
]

export default function Blog() {
  const [posts, setPosts] = useState(samplePosts)
  const [search, setSearch] = useState('')

  const filtered = posts.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <Helmet><title>Blog | Priority Events</title></Helmet>
      <section className="relative h-64 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1920&q=80" alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-charcoal/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="section-eyebrow text-blush/80 mb-3">Wedding Inspiration</p>
          <h1 className="font-playfair text-4xl text-white">Our Journal</h1>
        </div>
      </section>
      <section className="section-pad bg-ivory">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex justify-center mb-10">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles..."
              className="luxury-input max-w-sm"
            />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((post, i) => (
              <motion.div
                key={post._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1 }}
              >
                <Link to={`/blog/${post.slug}`} className="luxury-card group block overflow-hidden">
                  <div className="overflow-hidden">
                    <img src={post.coverImage} alt={post.title} className="w-full h-44 object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <span className="font-cormorant text-xs italic text-champagne uppercase tracking-widest">{post.category}</span>
                    <h2 className="font-playfair text-lg text-charcoal mt-2 mb-3 group-hover:text-rose-gold transition-colors leading-snug">{post.title}</h2>
                    <p className="font-poppins text-xs text-charcoal/55 leading-relaxed">{post.excerpt}</p>
                    <p className="font-cormorant text-xs italic text-rose-gold mt-4">{new Date(post.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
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
