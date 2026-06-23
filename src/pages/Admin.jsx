import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useAdmin } from '../context/AdminContext'
import { useOrders, updateOrderStatus } from '../hooks/useOrders'
import OrderCard from '../components/OrderCard'

const STATUS_TABS = [
  { key: null, label: 'All' },
  { key: 'pending', label: 'Pending' },
  { key: 'preparing', label: 'Preparing' },
  { key: 'ready', label: 'Ready' },
  { key: 'completed', label: 'Completed' },
]

function PinGate({ onLogin }) {
  const [pin, setPin] = useState('')
  const [error, setError] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    const success = onLogin(pin)
    if (!success) {
      setError(true)
      setPin('')
      setTimeout(() => setError(false), 600)
    }
  }

  return (
    <div className="min-h-screen bg-stone-950 flex items-center justify-center px-4">
      <form onSubmit={handleSubmit} className="text-center">
        <div className="bg-stone-900 rounded-2xl p-8 border border-stone-800 w-80">
          <div className="text-3xl mb-4">&#128274;</div>
          <h1 className="text-xl font-bold text-white mb-1">Admin Access</h1>
          <p className="text-stone-500 text-sm mb-6">Enter your PIN to continue</p>

          <input
            type="password"
            maxLength={4}
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
            placeholder="----"
            className={`w-full text-center text-2xl tracking-[0.5em] px-4 py-3 rounded-xl bg-stone-800 border text-white placeholder-stone-600 focus:outline-none focus:ring-2 transition-all ${
              error
                ? 'border-red-500 focus:ring-red-500/20 animate-shake'
                : 'border-stone-700 focus:border-amber-500 focus:ring-amber-500/20'
            }`}
            autoFocus
          />

          {error && (
            <p className="text-red-400 text-sm mt-2">Incorrect PIN</p>
          )}

          <button
            type="submit"
            className="w-full mt-4 bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 rounded-xl transition-colors"
          >
            Enter
          </button>
        </div>

        <Link to="/" className="text-stone-600 text-sm mt-6 block hover:text-stone-400 transition-colors">
          Back to site
        </Link>
      </form>
    </div>
  )
}

function StatCard({ label, value, sub, icon, color }) {
  return (
    <div className="bg-stone-800 rounded-xl p-4 border border-stone-700">
      <div className="flex items-center justify-between mb-2">
        <span className="text-stone-400 text-sm">{label}</span>
        <span className={`text-xl ${color}`}>{icon}</span>
      </div>
      <p className="text-2xl font-extrabold text-white">{value}</p>
      {sub && <p className="text-xs text-stone-500 mt-1">{sub}</p>}
    </div>
  )
}

function Dashboard({ onLogout }) {
  const [statusFilter, setStatusFilter] = useState(null)
  const { orders, loading } = useOrders(null) // Always fetch all for stats
  const prevCountRef = useRef(0)

  // Play notification sound on new pending order
  useEffect(() => {
    const pendingCount = orders.filter(o => o.status === 'pending').length
    if (pendingCount > prevCountRef.current && prevCountRef.current > 0) {
      try {
        const ctx = new AudioContext()
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.frequency.value = 800
        gain.gain.value = 0.3
        osc.start()
        osc.stop(ctx.currentTime + 0.15)
        setTimeout(() => {
          const osc2 = ctx.createOscillator()
          const gain2 = ctx.createGain()
          osc2.connect(gain2)
          gain2.connect(ctx.destination)
          osc2.frequency.value = 1000
          gain2.gain.value = 0.3
          osc2.start()
          osc2.stop(ctx.currentTime + 0.15)
        }, 150)
      } catch {}
    }
    prevCountRef.current = pendingCount
  }, [orders])

  // Compute stats
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const todayOrders = orders.filter(o => o.createdAt && o.createdAt >= today)
  const todayRevenue = todayOrders.reduce((sum, o) => sum + (o.total || 0), 0)
  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0)
  const pendingCount = orders.filter(o => o.status === 'pending').length
  const preparingCount = orders.filter(o => o.status === 'preparing').length
  const readyCount = orders.filter(o => o.status === 'ready').length
  const avgOrderValue = orders.length > 0 ? totalRevenue / orders.length : 0

  // Filter for display
  const displayOrders = statusFilter
    ? orders.filter(o => o.status === statusFilter)
    : orders

  return (
    <div className="min-h-screen bg-stone-950">
      {/* Header */}
      <header className="bg-stone-900 border-b border-stone-800 px-4 py-4 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="text-xl font-extrabold text-white tracking-tight">
              Local<span className="text-amber-500">Gourmet</span>
            </Link>
            <span className="text-stone-700 hidden sm:inline">|</span>
            <span className="text-stone-400 font-medium hidden sm:inline">Admin</span>
            <span className="flex items-center gap-1.5 text-xs text-green-400">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Live
            </span>
          </div>
          <div className="flex items-center gap-4">
            {pendingCount > 0 && (
              <span className="bg-yellow-500/20 text-yellow-300 text-sm font-semibold px-3 py-1 rounded-full animate-pulse">
                {pendingCount} new
              </span>
            )}
            <button
              onClick={onLogout}
              className="text-stone-500 hover:text-stone-300 text-sm transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          <StatCard
            label="Today's Revenue"
            value={`$${todayRevenue.toFixed(2)}`}
            sub={`${todayOrders.length} orders today`}
            icon="$"
            color="text-green-400"
          />
          <StatCard
            label="Total Revenue"
            value={`$${totalRevenue.toFixed(2)}`}
            sub={`${orders.length} total orders`}
            icon="&#128200;"
            color="text-amber-400"
          />
          <StatCard
            label="Active Orders"
            value={pendingCount + preparingCount}
            sub={`${pendingCount} pending, ${preparingCount} preparing`}
            icon="&#128293;"
            color="text-orange-400"
          />
          <StatCard
            label="Avg Order Value"
            value={`$${avgOrderValue.toFixed(2)}`}
            sub={`${readyCount} ready for pickup`}
            icon="&#128202;"
            color="text-blue-400"
          />
        </div>

        {/* Status filter */}
        <div className="flex gap-2 flex-wrap mb-6">
          {STATUS_TABS.map(tab => {
            let count = 0
            if (tab.key === null) count = orders.length
            else count = orders.filter(o => o.status === tab.key).length

            return (
              <button
                key={tab.label}
                onClick={() => setStatusFilter(tab.key)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  statusFilter === tab.key
                    ? 'bg-amber-500 text-white shadow-md'
                    : 'bg-stone-800 text-stone-400 border border-stone-700 hover:border-stone-600 hover:text-stone-300'
                }`}
              >
                {tab.label}
                <span className="ml-1.5 text-xs opacity-70">({count})</span>
              </button>
            )
          })}
        </div>

        {/* Orders grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-stone-800 rounded-2xl p-5 border border-stone-700 animate-pulse">
                <div className="h-4 bg-stone-700 rounded w-20 mb-2" />
                <div className="h-5 bg-stone-700 rounded w-32 mb-4" />
                <div className="space-y-2">
                  <div className="h-3 bg-stone-700 rounded w-full" />
                  <div className="h-3 bg-stone-700 rounded w-3/4" />
                </div>
              </div>
            ))}
          </div>
        ) : displayOrders.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">&#128203;</div>
            <p className="text-stone-500 text-lg">
              {statusFilter ? `No ${statusFilter} orders` : 'No orders yet'}
            </p>
            <p className="text-stone-600 text-sm mt-1">Orders will appear here in real-time</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {displayOrders.map(order => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function Admin() {
  const { isAuthenticated, login, logout } = useAdmin()

  if (!isAuthenticated) {
    return <PinGate onLogin={login} />
  }

  return <Dashboard onLogout={logout} />
}
