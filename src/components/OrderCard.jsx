import { updateOrderStatus } from '../hooks/useOrders'

const STATUS_FLOW = ['pending', 'preparing', 'ready', 'completed']

const STATUS_STYLES = {
  pending: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  preparing: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  ready: 'bg-green-500/20 text-green-300 border-green-500/30',
  completed: 'bg-stone-500/20 text-stone-400 border-stone-500/30',
}

const NEXT_LABELS = {
  pending: 'Start Preparing',
  preparing: 'Mark Ready',
  ready: 'Complete Order',
}

export default function OrderCard({ order }) {
  const nextStatus = STATUS_FLOW[STATUS_FLOW.indexOf(order.status) + 1]

  async function handleAdvance() {
    if (!nextStatus) return
    try {
      await updateOrderStatus(order.id, nextStatus)
    } catch (err) {
      console.error('Failed to update order:', err)
    }
  }

  return (
    <div className="bg-stone-800 rounded-2xl p-5 border border-stone-700">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-xs text-stone-500 font-mono">#{order.id.slice(0, 8)}</p>
          <p className="text-white font-bold text-lg">{order.customerName}</p>
          <p className="text-stone-400 text-sm">{order.customerPhone}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize border ${STATUS_STYLES[order.status]}`}>
          {order.status}
        </span>
      </div>

      {/* Items */}
      <div className="border-t border-stone-700 pt-3 mb-4 space-y-1.5">
        {order.items?.map((item, i) => (
          <div key={i} className="flex justify-between text-sm">
            <span className="text-stone-300">
              {item.quantity}x {item.name}
              {item.selectedSize && (
                <span className="text-stone-500 capitalize"> ({item.selectedSize})</span>
              )}
            </span>
            <span className="text-stone-400">${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="border-t border-stone-700 pt-3 flex justify-between items-center">
        <div>
          <span className="text-stone-500 text-xs">Total</span>
          <p className="text-amber-400 font-extrabold text-lg">${order.total?.toFixed(2)}</p>
        </div>
        <div className="text-right">
          <p className="text-stone-500 text-xs">
            {order.createdAt?.toLocaleString(undefined, {
              month: 'short', day: 'numeric',
              hour: '2-digit', minute: '2-digit',
            }) || 'Just now'}
          </p>
        </div>
      </div>

      {/* Advance button */}
      {nextStatus && (
        <button
          onClick={handleAdvance}
          className={`w-full mt-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 ${
            order.status === 'pending'
              ? 'bg-yellow-500 hover:bg-yellow-600 text-stone-900'
              : order.status === 'preparing'
              ? 'bg-blue-500 hover:bg-blue-600 text-white'
              : 'bg-green-500 hover:bg-green-600 text-white'
          }`}
        >
          {NEXT_LABELS[order.status]}
        </button>
      )}
    </div>
  )
}
