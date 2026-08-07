import { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
  HiViewGrid, HiBriefcase, HiPhotograph, HiCollection,
  HiStar, HiUsers, HiNewspaper, HiMail, HiGlobe,
  HiLogout, HiMenu, HiX
} from 'react-icons/hi'

const sidebarLinks = [
  { label: 'Dashboard', path: '/admin', icon: HiViewGrid, end: true },
  { label: 'Leads', path: '/admin/leads', icon: HiMail },
  { label: 'Services', path: '/admin/services', icon: HiBriefcase },
  { label: 'Portfolio', path: '/admin/portfolio', icon: HiCollection },
  { label: 'Gallery', path: '/admin/gallery', icon: HiPhotograph },
  { label: 'Testimonials', path: '/admin/testimonials', icon: HiStar },
  { label: 'Team', path: '/admin/team', icon: HiUsers },
  { label: 'Blogs', path: '/admin/blogs', icon: HiNewspaper },
  { label: 'Packages', path: '/admin/packages', icon: HiGlobe },
]

export default function AdminLayout() {
  const { admin, logout } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 admin-sidebar text-white transform transition-transform duration-300 lg:translate-x-0 lg:static lg:z-auto ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo */}
        <div className="px-6 py-6 border-b border-white/10">
          <h2 className="font-playfair text-lg text-white">Priority Events</h2>
          <p className="font-cormorant text-xs text-champagne italic mt-0.5">Admin Panel</p>
        </div>

        {/* Nav */}
        <nav className="px-3 py-4 flex-1 overflow-y-auto">
          {sidebarLinks.map(({ label, path, icon: Icon, end }) => (
            <NavLink
              key={path}
              to={path}
              end={end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded mb-1 font-poppins text-sm transition-colors ${
                  isActive
                    ? 'bg-rose-gold/20 text-rose-gold border-l-2 border-rose-gold'
                    : 'text-white/60 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* User + logout */}
        <div className="px-4 py-4 border-t border-white/10">
          <p className="font-poppins text-xs text-white/50 mb-3">Signed in as <span className="text-white/80">{admin?.email}</span></p>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-white/60 hover:text-red-400 transition-colors text-sm font-poppins"
          >
            <HiLogout size={15} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4">
          <button
            className="lg:hidden text-gray-500 hover:text-gray-700"
            onClick={() => setSidebarOpen(true)}
          >
            <HiMenu size={22} />
          </button>
          <h1 className="font-poppins text-sm font-medium text-gray-700 ml-auto">
            Welcome back, {admin?.name || 'Admin'}
          </h1>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
