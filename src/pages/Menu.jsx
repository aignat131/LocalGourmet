import { useState, useEffect } from 'react'
import CategoryFilter from '../components/CategoryFilter'
import MenuCard from '../components/MenuCard'
import SearchBar from '../components/SearchBar'
import ItemModal from '../components/ItemModal'
import { useMenu } from '../hooks/useMenu'
import { useAnalytics } from '../hooks/useAnalytics'

export default function Menu() {
  const [category, setCategory] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedItem, setSelectedItem] = useState(null)
  const { items, loading, error } = useMenu(category)
  const { trackPageView, trackViewItem } = useAnalytics()

  useEffect(() => { trackPageView('Menu') }, [])

  const filteredItems = items.filter(item => {
    if (!searchQuery) return true
    const q = searchQuery.toLowerCase()
    return item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q)
  })

  function handleViewDetail(item) {
    trackViewItem(item)
    setSelectedItem(item)
  }

  return (
    <section className="pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-amber-500 font-semibold tracking-widest uppercase text-sm mb-2">
            Browse & Order
          </p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-stone-900">
            Our Menu
          </h1>
        </div>

        {/* Search */}
        <div className="mb-6">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>

        {/* Category Filter */}
        <div className="mb-10">
          <CategoryFilter active={category} onChange={setCategory} />
        </div>

        {/* Error state */}
        {error && (
          <div className="text-center py-12">
            <p className="text-red-500 mb-2">Failed to load menu items.</p>
            <p className="text-stone-500 text-sm">Please check your Firebase configuration and try again.</p>
          </div>
        )}

        {/* Loading state */}
        {loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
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
        )}

        {/* Menu grid */}
        {!loading && !error && (
          <>
            {filteredItems.length === 0 ? (
              <p className="text-center text-stone-500 py-12">
                {searchQuery ? `No items matching "${searchQuery}"` : 'No items found.'}
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map(item => (
                  <MenuCard key={item.id} item={item} onViewDetail={handleViewDetail} />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Item detail modal */}
      <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </section>
  )
}
