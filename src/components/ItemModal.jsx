import { useState, useEffect } from 'react'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { useAnalytics } from '../hooks/useAnalytics'

export default function ItemModal({ item, onClose }) {
  const { addToCart } = useCart()
  const toast = useToast()
  const { trackAddToCart } = useAnalytics()
  const [selectedSize, setSelectedSize] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    if (item?.sizes) {
      setSelectedSize('medium')
    } else {
      setSelectedSize(null)
    }
    setQuantity(1)
    setAdded(false)
  }, [item])

  useEffect(() => {
    const handleEscape = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [onClose])

  // Lock body scroll when modal is open
  useEffect(() => {
    if (item) {
      document.body.style.overflow = 'hidden'
      return () => { document.body.style.overflow = '' }
    }
  }, [item])

  if (!item) return null

  const currentPrice = selectedSize && item.sizes
    ? item.sizes[selectedSize]
    : item.price

  function handleAdd() {
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: item.id,
        name: item.name,
        price: currentPrice,
        image: item.image,
        selectedSize: selectedSize,
      })
    }
    trackAddToCart(item)
    toast.success(`${quantity}x ${item.name} added to cart`)
    setAdded(true)
    setTimeout(() => { setAdded(false); onClose() }, 800)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl overflow-hidden max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image */}
        <div className="relative h-56 sm:h-64">
          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="absolute top-3 left-3 flex gap-2">
            <span className="bg-stone-900/75 text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
              {item.category}
            </span>
            {item.popular && (
              <span className="bg-amber-500 text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                Popular
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h2 className="text-2xl font-extrabold text-stone-900 mb-2">{item.name}</h2>
          <p className="text-stone-500 leading-relaxed mb-5">
            {item.longDescription || item.description}
          </p>

          {/* Size selector */}
          {item.sizes && (
            <div className="mb-5">
              <p className="text-sm font-semibold text-stone-700 mb-2">Choose size:</p>
              <div className="flex gap-2">
                {Object.entries(item.sizes).map(([size, price]) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                      selectedSize === size
                        ? 'bg-amber-500 text-white shadow-md'
                        : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                    }`}
                  >
                    <span className="capitalize">{size}</span>
                    <span className="block text-xs mt-0.5 opacity-80">${price.toFixed(2)}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity selector */}
          <div className="mb-5">
            <p className="text-sm font-semibold text-stone-700 mb-2">Quantity:</p>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="w-10 h-10 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-lg transition-colors flex items-center justify-center"
              >
                -
              </button>
              <span className="w-10 text-center font-bold text-lg text-stone-900">{quantity}</span>
              <button
                onClick={() => setQuantity(q => Math.min(10, q + 1))}
                className="w-10 h-10 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-lg transition-colors flex items-center justify-center"
              >
                +
              </button>
            </div>
          </div>

          {/* Price + Add to Cart */}
          <div className="flex items-center justify-between pt-4 border-t border-stone-100">
            <div>
              <span className="text-2xl font-extrabold text-amber-600">
                ${(currentPrice * quantity).toFixed(2)}
              </span>
              {quantity > 1 && (
                <span className="text-xs text-stone-400 block">${currentPrice.toFixed(2)} each</span>
              )}
            </div>
            <button
              onClick={handleAdd}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                added
                  ? 'bg-green-500 text-white scale-95'
                  : 'bg-amber-500 hover:bg-amber-600 text-white hover:scale-105'
              }`}
            >
              {added ? 'Added!' : `Add ${quantity > 1 ? quantity + ' ' : ''}to Cart`}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
