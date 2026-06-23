import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../firebase'
import { useAnalytics } from '../hooks/useAnalytics'

export default function OrderConfirmation() {
  const { orderId } = useParams()
  const { trackPageView } = useAnalytics()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => { trackPageView('OrderConfirmation') }, [])

  useEffect(() => {
    async function fetchOrder() {
      try {
        const snap = await getDoc(doc(db, 'orders', orderId))
        if (snap.exists()) {
          setOrder({ id: snap.id, ...snap.data() })
        }
      } catch (err) {
        console.error('Error fetching order:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchOrder()
  }, [orderId])

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    preparing: 'bg-blue-100 text-blue-800',
    ready: 'bg-green-100 text-green-800',
    completed: 'bg-stone-100 text-stone-600',
  }

  return (
    <section className="pt-24 pb-20 min-h-screen">
      <div className="max-w-lg mx-auto px-4">
        {/* Success header */}
        <div className="text-center mb-10">
          <div className="text-6xl mb-4">&#127881;</div>
          <h1 className="text-3xl font-extrabold text-stone-900 mb-2">Order Placed!</h1>
          <p className="text-stone-500">
            Thank you for your order. Your delicious food is being prepared!
          </p>
        </div>

        {/* Order details card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs text-stone-400 uppercase tracking-wider">Order ID</p>
              <p className="text-sm font-mono font-semibold text-stone-700">{orderId.slice(0, 12)}...</p>
            </div>
            {order && (
              <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${statusColors[order.status] || statusColors.pending}`}>
                {order.status}
              </span>
            )}
          </div>

          {loading ? (
            <div className="space-y-3 animate-pulse">
              <div className="h-4 bg-stone-100 rounded w-3/4" />
              <div className="h-4 bg-stone-100 rounded w-1/2" />
              <div className="h-4 bg-stone-100 rounded w-2/3" />
            </div>
          ) : order ? (
            <>
              <div className="border-t border-stone-100 pt-4 mb-4">
                <p className="text-sm text-stone-500 mb-1">
                  <span className="font-semibold text-stone-700">Name:</span> {order.customerName}
                </p>
                <p className="text-sm text-stone-500">
                  <span className="font-semibold text-stone-700">Phone:</span> {order.customerPhone}
                </p>
              </div>

              <div className="border-t border-stone-100 pt-4 space-y-2">
                {order.items?.map((item, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-stone-600">
                      {item.name}
                      {item.selectedSize && <span className="text-stone-400 capitalize"> ({item.selectedSize})</span>}
                      <span className="text-stone-400"> x{item.quantity}</span>
                    </span>
                    <span className="text-stone-700 font-medium">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-stone-100 mt-4 pt-4 space-y-1 text-sm">
                <div className="flex justify-between text-stone-500">
                  <span>Subtotal</span>
                  <span>${order.subtotal?.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-stone-500">
                  <span>Tax</span>
                  <span>${order.tax?.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-stone-900 text-base pt-1">
                  <span>Total</span>
                  <span className="text-amber-600">${order.total?.toFixed(2)}</span>
                </div>
              </div>
            </>
          ) : (
            <p className="text-stone-500 text-sm">Could not load order details.</p>
          )}
        </div>

        {/* Estimated time */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-center mb-8">
          <p className="text-amber-800 font-semibold">Estimated Time</p>
          <p className="text-2xl font-extrabold text-amber-600">15 - 20 min</p>
        </div>

        {/* Actions */}
        <div className="flex gap-4 justify-center">
          <Link
            to="/menu"
            className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-6 py-3 rounded-full transition-all duration-300 hover:scale-105"
          >
            Order More
          </Link>
          <Link
            to="/"
            className="border-2 border-stone-300 text-stone-600 hover:border-stone-400 font-semibold px-6 py-3 rounded-full transition-all duration-300"
          >
            Back Home
          </Link>
        </div>
      </div>
    </section>
  )
}
