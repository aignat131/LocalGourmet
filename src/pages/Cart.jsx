import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAnalytics } from '../hooks/useAnalytics'
import { useToast } from '../context/ToastContext'
import { submitOrder } from '../hooks/useOrders'
import { useMenu } from '../hooks/useMenu'
import CartItem from '../components/CartItem'
import MenuCard from '../components/MenuCard'

const TAX_RATE = 0.08

export default function Cart() {
  const { cartItems, cartTotal, clearCart } = useCart()
  const { trackBeginCheckout, trackPurchase } = useAnalytics()
  const toast = useToast()
  const navigate = useNavigate()
  const { items: allItems } = useMenu()

  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [orderError, setOrderError] = useState(null)
  const [formErrors, setFormErrors] = useState({})

  const tax = cartTotal * TAX_RATE
  const total = cartTotal + tax

  // Recommend items not in cart, preferring popular ones
  const cartIds = new Set(cartItems.map(i => i.id))
  const recommendations = allItems
    .filter(i => !cartIds.has(i.id))
    .sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0))
    .slice(0, 4)

  useEffect(() => {
    if (cartItems.length > 0) {
      trackBeginCheckout(cartItems, cartTotal)
    }
  }, [])

  function validate() {
    const errors = {}
    if (!customerName.trim()) errors.name = 'Name is required'
    if (!customerPhone.trim()) errors.phone = 'Phone number is required'
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  async function handlePlaceOrder() {
    if (!validate()) return

    setIsSubmitting(true)
    setOrderError(null)

    try {
      const orderId = await submitOrder({
        items: cartItems.map(i => ({
          id: i.id,
          name: i.name,
          price: i.price,
          quantity: i.quantity,
          selectedSize: i.selectedSize || null,
        })),
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        subtotal: cartTotal,
        tax,
        total,
      })

      trackPurchase(orderId, total)
      toast.success('Order placed successfully!')
      clearCart()
      navigate(`/order-confirmation/${orderId}`)
    } catch (err) {
      console.error('Order failed:', err)
      setOrderError('Failed to place order. Please try again.')
      setIsSubmitting(false)
    }
  }

  return (
    <section className="pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-10">
          <p className="text-amber-500 font-semibold tracking-widest uppercase text-sm mb-2">
            Review & Checkout
          </p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-stone-900">
            Your Cart
          </h1>
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-6">&#128722;</div>
            <p className="text-stone-500 text-lg mb-6">Your cart is empty</p>
            <Link
              to="/menu"
              className="inline-block bg-amber-500 hover:bg-amber-600 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 hover:scale-105"
            >
              Browse Menu
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map(item => (
                <CartItem key={item.cartId} item={item} />
              ))}
              <button
                onClick={clearCart}
                className="text-sm text-stone-400 hover:text-red-500 transition-colors mt-2"
              >
                Clear Cart
              </button>
            </div>

            {/* Checkout sidebar */}
            <div className="space-y-4">
              {/* Customer info */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100">
                <h3 className="text-lg font-bold text-stone-900 mb-4">Your Info</h3>
                <div className="space-y-3">
                  <div>
                    <input
                      type="text"
                      placeholder="Your name"
                      value={customerName}
                      onChange={(e) => { setCustomerName(e.target.value); setFormErrors(p => ({...p, name: null})) }}
                      className={`w-full px-4 py-2.5 rounded-lg border bg-white text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 transition-all ${
                        formErrors.name ? 'border-red-400 focus:ring-red-400/20' : 'border-stone-200 focus:border-amber-400 focus:ring-amber-400/20'
                      }`}
                    />
                    {formErrors.name && <p className="text-red-500 text-xs mt-1">{formErrors.name}</p>}
                  </div>
                  <div>
                    <input
                      type="tel"
                      placeholder="Phone number"
                      value={customerPhone}
                      onChange={(e) => { setCustomerPhone(e.target.value); setFormErrors(p => ({...p, phone: null})) }}
                      className={`w-full px-4 py-2.5 rounded-lg border bg-white text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 transition-all ${
                        formErrors.phone ? 'border-red-400 focus:ring-red-400/20' : 'border-stone-200 focus:border-amber-400 focus:ring-amber-400/20'
                      }`}
                    />
                    {formErrors.phone && <p className="text-red-500 text-xs mt-1">{formErrors.phone}</p>}
                  </div>
                </div>
              </div>

              {/* Order summary */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100 sticky top-24">
                <h3 className="text-lg font-bold text-stone-900 mb-4">Order Summary</h3>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-stone-600">
                    <span>Subtotal</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-stone-600">
                    <span>Tax (8%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-stone-100 pt-3 flex justify-between text-lg font-bold text-stone-900">
                    <span>Total</span>
                    <span className="text-amber-600">${total.toFixed(2)}</span>
                  </div>
                </div>

                {orderError && (
                  <p className="text-red-500 text-sm mt-3">{orderError}</p>
                )}

                <button
                  onClick={handlePlaceOrder}
                  disabled={isSubmitting}
                  className="w-full mt-6 bg-amber-500 hover:bg-amber-600 disabled:bg-amber-300 text-white font-semibold py-3.5 rounded-full transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-amber-500/25 disabled:hover:scale-100 disabled:hover:shadow-none flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Placing Order...
                    </>
                  ) : (
                    'Place Order'
                  )}
                </button>

                <p className="text-xs text-stone-400 text-center mt-3">
                  This is a demo. No real payment will be processed.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* You might also like */}
        {cartItems.length > 0 && recommendations.length > 0 && (
          <div className="mt-16">
            <h2 className="text-xl font-bold text-stone-900 mb-6 text-center">You might also like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {recommendations.map(item => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
