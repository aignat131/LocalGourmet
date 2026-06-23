import { useState } from 'react'
import { updateOrderStatus } from '../hooks/useOrders'

const STATUS_FLOW = ['pending', 'preparing', 'ready', 'completed']

const STATUS_STYLES = {
  pending: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  preparing: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  ready: 'bg-green-500/20 text-green-300 border-green-500/30',
  completed: 'bg-stone-500/20 text-stone-400 border-stone-500/30',
  cancelled: 'bg-red-500/20 text-red-400 border-red-500/30',
}

const NEXT_LABELS = {
  pending: 'Start Preparing',
  preparing: 'Mark Ready',
  ready: 'Complete Order',
}

const BUTTON_STYLES = {
  pending: 'bg-yellow-500 hover:bg-yellow-600 text-stone-900',
  preparing: 'bg-blue-500 hover:bg-blue-600 text-white',
  ready: 'bg-green-500 hover:bg-green-600 text-white',
}

export default function OrderCard({ order }) {
  const [expanded, setExpanded] = useState(false)
  const nextStatus = STATUS_FLOW[STATUS_FLOW.indexOf(order.status) + 1]
  const isActive = order.status !== 'completed' && order.status !== 'cancelled'

  async function handleAdvance() {
    if (!nextStatus) return
    try {
      await updateOrderStatus(order.id, nextStatus)
    } catch (err) {
      console.error('Failed to update order:', err)
    }
  }

  async function handleCancel() {
    if (!confirm('Cancel this order?')) return
    try {
      await updateOrderStatus(order.id, 'cancelled')
    } catch (err) {
      console.error('Failed to cancel order:', err)
    }
  }

  const timeAgo = order.createdAt ? getTimeAgo(order.createdAt) : 'Just now'

  return (
    <div className={`bg-stone-800 rounded-2xl p-5 border transition-all duration-300 ${
      order.status === 'pending' ? 'border-yellow-500/40 shadow-lg shadow-yellow-500/5' :
      order.status === 'ready' ? 'border-green-500/40' :
      'border-stone-700'
    }`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <p className="text-xs text-stone-500 font-mono">#{order.id.slice(0, 8)}</p>
            <span className="text-xs text-stone-600">{timeAgo}</span>
          </div>
          <p className="text-white font-bold text-lg">{order.customerName}</p>
          <p className="text-stone-400 text-sm">{order.customerPhone}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize border ${STATUS_STYLES[order.status] || STATUS_STYLES.pending}`}>
          {order.status}
        </span>
      </div>

      {/* Items (collapsible on many items) */}
      <div className="border-t border-stone-700 pt-3 mb-3">
        {(expanded ? order.items : order.items?.slice(0, 3))?.map((item, i) => (
          <div key={i} className="flex justify-between text-sm py-0.5">
            <span className="text-stone-300">
              <span className="text-amber-400 font-semibold mr-1">{item.quantity}x</span>
              {item.name}
              {item.selectedSize && (
                <span className="text-stone-500 capitalize text-xs ml-1">({item.selectedSize})</span>
              )}
            </span>
            <span className="text-stone-400">${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
        {!expanded && order.items?.length > 3 && (
          <button
            onClick={() => setExpanded(true)}
            className="text-amber-500 text-xs mt-1 hover:text-amber-400 transition-colors"
          >
            +{order.items.length - 3} more items
          </button>
        )}
        {expanded && order.items?.length > 3 && (
          <button
            onClick={() => setExpanded(false)}
            className="text-stone-500 text-xs mt-1 hover:text-stone-400 transition-colors"
          >
            Show less
          </button>
        )}
      </div>

      {/* Total */}
      <div className="border-t border-stone-700 pt-3 flex justify-between items-center">
        <div>
          <span className="text-stone-500 text-xs block">Total</span>
          <p className="text-amber-400 font-extrabold text-lg">${order.total?.toFixed(2)}</p>
        </div>
        {order.items && (
          <span className="text-stone-500 text-xs">
            {order.items.reduce((sum, i) => sum + i.quantity, 0)} items
          </span>
        )}
      </div>

      {/* Action buttons */}
      {isActive && (
        <div className="mt-4 flex gap-2">
          {nextStatus && (
            <button
              onClick={handleAdvance}
              className={`flex-1 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 ${BUTTON_STYLES[order.status]}`}
            >
              {NEXT_LABELS[order.status]}
            </button>
          )}
          <button
            onClick={handleCancel}
            className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-stone-700 hover:bg-red-600 text-stone-400 hover:text-white transition-all duration-200"
            title="Cancel order"
          >
            &#10005;
          </button>
        </div>
      )}
    </div>
  )
}

function getTimeAgo(date) {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000)
  if (seconds < 60) return 'Just now'
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  return date.toLocaleDateString()
}
