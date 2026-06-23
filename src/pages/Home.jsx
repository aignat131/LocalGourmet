import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import MenuCard from '../components/MenuCard'
import { useFeaturedMenu } from '../hooks/useMenu'
import { useAnalytics } from '../hooks/useAnalytics'

export default function Home() {
  const { items, loading } = useFeaturedMenu()
  const { trackPageView } = useAnalytics()

  useEffect(() => { trackPageView('Home') }, [])

  return (
    <>
      <Hero />

      {/* Featured Items Section */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <p className="text-amber-500 font-semibold tracking-widest uppercase text-sm mb-2">
            Our Favorites
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-stone-900">
            Featured Items
          </h2>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-100 animate-pulse">
                <div className="h-48 bg-stone-200" />
                <div className="p-5 space-y-3">
                  <div className="h-5 bg-stone-200 rounded w-3/4" />
                  <div className="h-4 bg-stone-100 rounded w-full" />
                  <div className="h-4 bg-stone-100 rounded w-1/2" />
                  <div className="flex justify-between items-center pt-2">
                    <div className="h-6 bg-stone-200 rounded w-16" />
                    <div className="h-9 bg-stone-200 rounded-full w-24" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map(item => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <Link
            to="/menu"
            className="inline-block border-2 border-amber-500 text-amber-600 hover:bg-amber-500 hover:text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 hover:scale-105"
          >
            See Full Menu
          </Link>
        </div>
      </section>

      {/* About snippet */}
      <section className="bg-stone-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">
            Why Local<span className="text-amber-400">Gourmet</span>?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
            <div>
              <div className="text-4xl mb-4">&#127813;</div>
              <h3 className="font-bold text-lg mb-2">Fresh Ingredients</h3>
              <p className="text-stone-400 text-sm">Locally sourced produce and premium meats, delivered fresh every morning.</p>
            </div>
            <div>
              <div className="text-4xl mb-4">&#128293;</div>
              <h3 className="font-bold text-lg mb-2">Made to Order</h3>
              <p className="text-stone-400 text-sm">Every pizza and burger is crafted when you order. No heat lamps, no shortcuts.</p>
            </div>
            <div>
              <div className="text-4xl mb-4">&#10084;&#65039;</div>
              <h3 className="font-bold text-lg mb-2">Community First</h3>
              <p className="text-stone-400 text-sm">We support local farmers and give back to our neighborhood with every meal.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
