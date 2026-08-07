import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function AdminLogin() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await login(form.email, form.password)
      navigate('/admin')
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-ivory flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <h1 className="font-playfair text-3xl text-charcoal">Priority Events</h1>
          <p className="font-cormorant text-sm italic text-rose-gold mt-1">Admin Dashboard</p>
          <div className="floral-divider mt-4"><span className="text-champagne">✿</span></div>
        </div>

        <form onSubmit={handleSubmit} className="bg-white border border-blush/30 p-8 shadow-sm space-y-5">
          <h2 className="font-playfair text-xl text-charcoal mb-2">Sign In</h2>
          <div>
            <label className="font-cormorant text-xs uppercase tracking-widest text-rose-gold block mb-1.5">Email</label>
            <input
              type="email"
              required
              className="luxury-input"
              placeholder="admin@priorityevents.in"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div>
            <label className="font-cormorant text-xs uppercase tracking-widest text-rose-gold block mb-1.5">Password</label>
            <input
              type="password"
              required
              className="luxury-input"
              placeholder="••••••••"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>
          {error && <p className="font-poppins text-xs text-red-500">{error}</p>}
          <button type="submit" disabled={loading} className="btn-rose w-full justify-center py-3 mt-2">
            <span>{loading ? 'Signing in...' : 'Sign In'}</span>
          </button>
        </form>
      </div>
    </div>
  )
}
