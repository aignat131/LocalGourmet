import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { useAnalytics } from '../hooks/useAnalytics'
import { useToast } from '../context/ToastContext'

export default function MenuCard({ item, onViewDetail }) {
  const { addToCart } = useCart()
  const { trackAddToCart } = useAnalytics()
  const toast = useToast()
  const [added, setAdded] = useState(false)

  function handleAdd(e) {
    e.stopPropagation()
    addToCart({ id: item.id, name: item.name, price: item.price, image: item.image })
    trackAddToCart(item)
    toast.success(`${item.name} added to cart`)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <div
      className="bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-100 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 flex flex-col cursor-pointer"
      onClick={() => onViewDetail?.(item)}
    >
      <div className="relative overflow-hidden h-48">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          loading="lazy"
        />
        <span className="absolute top-3 right-3 bg-stone-900/75 text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
          {item.category}
        </span>
        {item.popular && (
          <span className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
            Popular
          </span>
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-lg font-bold text-stone-900 mb-1">{item.name}</h3>
        <p className="text-sm text-stone-500 mb-4 flex-1">{item.description}</p>

        <div className="flex items-center justify-between">
          <span className="text-xl font-extrabold text-amber-600">
            {item.sizes
              ? `From $${Math.min(...Object.values(item.sizes)).toFixed(2)}`
              : `$${item.price.toFixed(2)}`
            }
          </span>
          <button
            onClick={handleAdd}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
              added
                ? 'bg-green-500 text-white scale-95'
                : 'bg-amber-500 hover:bg-amber-600 text-white hover:scale-105'
            }`}
          >
            {added ? 'Added!' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  )
}
