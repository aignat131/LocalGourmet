import { createContext, useContext, useReducer, useEffect } from 'react'

const CartContext = createContext()

const STORAGE_KEY = 'localgourmet-cart'

function getCartId(item) {
  return item.selectedSize ? `${item.id}-${item.selectedSize}` : item.id
}

function getInitialState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const items = JSON.parse(saved)
      // Migrate old items that lack cartId
      return { items: items.map(i => ({ ...i, cartId: i.cartId || getCartId(i) })) }
    }
  } catch {}
  return { items: [] }
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const cartId = getCartId(action.item)
      const existing = state.items.find(i => i.cartId === cartId)
      if (existing) {
        return {
          items: state.items.map(i =>
            i.cartId === cartId ? { ...i, quantity: i.quantity + 1 } : i
          )
        }
      }
      return { items: [...state.items, { ...action.item, cartId, quantity: 1 }] }
    }
    case 'REMOVE_ITEM':
      return { items: state.items.filter(i => i.cartId !== action.cartId) }
    case 'UPDATE_QUANTITY':
      if (action.quantity <= 0) {
        return { items: state.items.filter(i => i.cartId !== action.cartId) }
      }
      return {
        items: state.items.map(i =>
          i.cartId === action.cartId ? { ...i, quantity: action.quantity } : i
        )
      }
    case 'CLEAR_CART':
      return { items: [] }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, null, getInitialState)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items))
  }, [state.items])

  const addToCart = (item) => dispatch({ type: 'ADD_ITEM', item })
  const removeFromCart = (cartId) => dispatch({ type: 'REMOVE_ITEM', cartId })
  const updateQuantity = (cartId, quantity) => dispatch({ type: 'UPDATE_QUANTITY', cartId, quantity })
  const clearCart = () => dispatch({ type: 'CLEAR_CART' })

  const cartCount = state.items.reduce((sum, i) => sum + i.quantity, 0)
  const cartTotal = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0)

  return (
    <CartContext.Provider value={{
      cartItems: state.items,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartCount,
      cartTotal
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within a CartProvider')
  return context
}
