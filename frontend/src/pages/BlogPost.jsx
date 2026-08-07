// BlogPost.jsx
import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

export function BlogPost() {
  const { slug } = useParams()
  return (
    <>
      <Helmet><title>Blog | Priority Events</title></Helmet>
      <section className="relative h-64 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1612534840956-7c3e1ea78dc7?w=1920&q=80" alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-charcoal/55" />
      </section>
      <section className="max-w-3xl mx-auto px-6 py-20">
        <Link to="/blog" className="font-cormorant text-sm italic text-rose-gold mb-6 inline-block">← Back to Journal</Link>
        <p className="section-eyebrow mb-3">Wedding Inspiration</p>
        <h1 className="font-playfair text-3xl md:text-4xl text-charcoal mb-6 leading-tight">
          Blog Post: {slug.replace(/-/g, ' ')}
        </h1>
        <div className="font-poppins text-sm text-charcoal/65 leading-relaxed space-y-4">
          <p>This article is dynamically loaded from the CMS. Manage blog content from the Admin Panel.</p>
          <p className="font-cormorant text-lg italic text-charcoal/70">
            "The secret of a beautiful wedding lies in the harmony of every detail — from the flowers to the final farewell."
          </p>
          <p>Content managed via the Priority Events admin dashboard. Rich text articles with full media support are available in the CMS.</p>
        </div>
      </section>
    </>
  )
}

export default BlogPost
