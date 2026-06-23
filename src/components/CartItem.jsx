import { useCart } from '../context/CartContext'

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart()

  return (
    <div className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm border border-stone-100">
      <img
        src={item.image}
        alt={item.name}
        className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
      />

      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-stone-900 truncate">
          {item.name}
          {item.selectedSize && (
            <span className="text-stone-400 font-normal text-sm ml-1 capitalize">
              ({item.selectedSize})
            </span>
          )}
        </h4>
        <p className="text-sm text-stone-500">${item.price.toFixed(2)} each</p>
      </div>

      {/* Quantity controls */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
          className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 flex items-center justify-center font-bold transition-colors"
        >
          -
        </button>
        <span className="w-8 text-center font-semibold text-stone-900">{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
          className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 flex items-center justify-center font-bold transition-colors"
        >
          +
        </button>
      </div>

      {/* Line total */}
      <div className="text-right w-20 flex-shrink-0">
        <p className="font-bold text-amber-600">${(item.price * item.quantity).toFixed(2)}</p>
      </div>

      {/* Remove */}
      <button
        onClick={() => removeFromCart(item.cartId)}
        className="text-stone-400 hover:text-red-500 transition-colors p-1"
        aria-label="Remove item"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  )
}
