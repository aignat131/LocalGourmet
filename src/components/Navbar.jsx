import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { cartCount } = useCart()

  const linkClass = ({ isActive }) =>
    `transition-colors duration-200 ${
      isActive ? 'text-amber-500 font-semibold' : 'text-stone-600 hover:text-amber-500'
    }`

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-extrabold tracking-tight text-stone-900">
          Local<span className="text-amber-500">Gourmet</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/" className={linkClass} end>Home</NavLink>
          <NavLink to="/menu" className={linkClass}>Menu</NavLink>
          <NavLink to="/cart" className={linkClass}>
            <span className="relative">
              Cart
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-5 bg-amber-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center animate-bounce-in">
                  {cartCount}
                </span>
              )}
            </span>
          </NavLink>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 text-stone-600 hover:text-amber-500"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-stone-200 px-4 pb-4 space-y-3">
          <NavLink to="/" className={linkClass} end onClick={() => setMobileOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/menu" className="block" onClick={() => setMobileOpen(false)}>
            Menu
          </NavLink>
          <NavLink to="/cart" className="block" onClick={() => setMobileOpen(false)}>
            Cart {cartCount > 0 && `(${cartCount})`}
          </NavLink>
        </div>
      )}
    </nav>
  )
}
