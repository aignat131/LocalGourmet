import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&h=900&fit=crop)',
        }}
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-stone-900/90" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-3xl">
        <p className="text-amber-400 font-semibold tracking-widest uppercase text-sm mb-4 animate-fade-in">
          Welcome to LocalGourmet
        </p>
        <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
          Handcrafted{' '}
          <span className="text-amber-400">Pizza</span>
          {' & '}
          <span className="text-amber-400">Burgers</span>
        </h1>
        <p className="text-lg md:text-xl text-stone-300 mb-10 max-w-xl mx-auto">
          Made fresh daily with locally sourced ingredients. Bold flavors, honest food.
        </p>
        <Link
          to="/menu"
          className="inline-block bg-amber-500 hover:bg-amber-600 text-white font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-amber-500/25"
        >
          View Our Menu
        </Link>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}
