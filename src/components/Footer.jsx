import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-400 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-extrabold text-white tracking-tight mb-2">
              Local<span className="text-amber-500">Gourmet</span>
            </h3>
            <p className="text-sm">
              Handcrafted pizza & burgers made fresh daily with locally sourced ingredients.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-amber-500 transition-colors">Home</Link></li>
              <li><Link to="/menu" className="hover:text-amber-500 transition-colors">Menu</Link></li>
              <li><Link to="/cart" className="hover:text-amber-500 transition-colors">Cart</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Hours</h4>
            <ul className="space-y-1 text-sm">
              <li>Mon - Fri: 11am - 10pm</li>
              <li>Sat - Sun: 10am - 11pm</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-800 mt-8 pt-6 flex items-center justify-between text-sm">
          <p>&copy; {new Date().getFullYear()} LocalGourmet. All rights reserved.</p>
          <Link to="/admin" className="text-stone-600 hover:text-stone-400 transition-colors text-xs">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  )
}
