import { analytics, logEvent } from '../firebase'

export function useAnalytics() {
  const trackPageView = (pageName) => {
    logEvent(analytics, 'page_view', { page_title: pageName })
  }

  const trackViewItem = (item) => {
    logEvent(analytics, 'view_item', {
      item_id: item.id,
      item_name: item.name,
      item_category: item.category,
      price: item.price,
    })
  }

  const trackAddToCart = (item) => {
    logEvent(analytics, 'add_to_cart', {
      item_id: item.id,
      item_name: item.name,
      price: item.price,
      quantity: 1,
    })
  }

  const trackBeginCheckout = (items, total) => {
    logEvent(analytics, 'begin_checkout', {
      value: total,
      items_count: items.length,
    })
  }

  const trackPurchase = (orderId, total) => {
    logEvent(analytics, 'purchase', {
      transaction_id: orderId,
      value: total,
    })
  }

  return { trackPageView, trackViewItem, trackAddToCart, trackBeginCheckout, trackPurchase }
}
