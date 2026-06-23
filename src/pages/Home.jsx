import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import MenuCard from '../components/MenuCard'
import ItemModal from '../components/ItemModal'
import { useFeaturedMenu } from '../hooks/useMenu'
import { useAnalytics } from '../hooks/useAnalytics'

const TESTIMONIALS = [
  {
    name: 'Sarah M.',
    text: "Best smash burgers in town, hands down. The bacon deluxe is absolutely incredible. We order every Friday night!",
    rating: 5,
  },
  {
    name: 'James R.',
    text: "The BBQ chicken pizza is a game-changer. Fresh ingredients, perfect crust, and delivered hot. Can't recommend enough.",
    rating: 5,
  },
  {
    name: 'Maria L.',
    text: "Love that everything is made fresh. The buffalo wings and lemonade combo is our go-to. Great for the whole family.",
    rating: 5,
  },
]

export default function Home() {
  const { items, loading } = useFeaturedMenu()
  const { trackPageView, trackViewItem } = useAnalytics()
  const [selectedItem, setSelectedItem] = useState(null)

  useEffect(() => { trackPageView('Home') }, [])

  function handleViewDetail(item) {
    trackViewItem(item)
    setSelectedItem(item)
  }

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
          <p className="text-stone-500 mt-3 max-w-lg mx-auto">
            Hand-picked by our chefs — the dishes our customers can't stop ordering.
          </p>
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
              <MenuCard key={item.id} item={item} onViewDetail={handleViewDetail} />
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

      {/* How it works */}
      <section className="bg-white py-20 border-y border-stone-100">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-amber-500 font-semibold tracking-widest uppercase text-sm mb-2">
              Simple & Easy
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-stone-900">
              How It Works
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center text-2xl font-extrabold mx-auto mb-4">1</div>
              <h3 className="font-bold text-lg mb-2 text-stone-900">Browse Menu</h3>
              <p className="text-stone-500 text-sm">Explore our full menu of pizzas, burgers, sides, and drinks. Filter by category or search.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center text-2xl font-extrabold mx-auto mb-4">2</div>
              <h3 className="font-bold text-lg mb-2 text-stone-900">Add to Cart</h3>
              <p className="text-stone-500 text-sm">Pick your items, choose sizes, and add them to your cart. Customize your order just how you like it.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center text-2xl font-extrabold mx-auto mb-4">3</div>
              <h3 className="font-bold text-lg mb-2 text-stone-900">Place Order</h3>
              <p className="text-stone-500 text-sm">Enter your details, place your order, and we'll have it ready in 15-20 minutes. That's it!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why LocalGourmet */}
      <section className="bg-stone-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">
            Why Local<span className="text-amber-400">Gourmet</span>?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
            <div>
              <div className="w-14 h-14 bg-stone-800 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4">&#127813;</div>
              <h3 className="font-bold text-lg mb-2">Fresh Ingredients</h3>
              <p className="text-stone-400 text-sm">Locally sourced produce and premium meats, delivered fresh every morning.</p>
            </div>
            <div>
              <div className="w-14 h-14 bg-stone-800 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4">&#128293;</div>
              <h3 className="font-bold text-lg mb-2">Made to Order</h3>
              <p className="text-stone-400 text-sm">Every pizza and burger is crafted when you order. No heat lamps, no shortcuts.</p>
            </div>
            <div>
              <div className="w-14 h-14 bg-stone-800 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4">&#9889;</div>
              <h3 className="font-bold text-lg mb-2">Fast & Reliable</h3>
              <p className="text-stone-400 text-sm">Orders ready in 15-20 minutes. Track your order status in real-time.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-amber-500 font-semibold tracking-widest uppercase text-sm mb-2">
              What People Say
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-stone-900">
              Customer Reviews
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100">
                <div className="flex gap-1 mb-3">
                  {[...Array(t.rating)].map((_, j) => (
                    <span key={j} className="text-amber-400 text-lg">&#9733;</span>
                  ))}
                </div>
                <p className="text-stone-600 text-sm leading-relaxed mb-4 italic">"{t.text}"</p>
                <p className="font-semibold text-stone-900 text-sm">{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-amber-500 py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Hungry? Order Now!
          </h2>
          <p className="text-amber-100 mb-8 text-lg">
            Fresh food, ready in minutes. What are you waiting for?
          </p>
          <Link
            to="/menu"
            className="inline-block bg-white text-amber-600 hover:bg-stone-100 font-bold px-10 py-4 rounded-full text-lg transition-all duration-300 hover:scale-105 shadow-lg"
          >
            Order Now
          </Link>
        </div>
      </section>

      <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </>
  )
}
