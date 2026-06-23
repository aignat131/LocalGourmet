import { useState, useEffect } from 'react'
import {
  collection, addDoc, updateDoc, doc,
  onSnapshot, query, orderBy, where, serverTimestamp
} from 'firebase/firestore'
import { db } from '../firebase'

export async function submitOrder(orderData) {
  const docRef = await addDoc(collection(db, 'orders'), {
    ...orderData,
    status: 'pending',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
  return docRef.id
}

export async function updateOrderStatus(orderId, newStatus) {
  await updateDoc(doc(db, 'orders', orderId), {
    status: newStatus,
    updatedAt: serverTimestamp(),
  })
}

export function useOrders(statusFilter = null) {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const ordersRef = collection(db, 'orders')
    const constraints = [orderBy('createdAt', 'desc')]

    if (statusFilter) {
      constraints.unshift(where('status', '==', statusFilter))
    }

    const q = query(ordersRef, ...constraints)

    const unsubscribe = onSnapshot(q,
      (snapshot) => {
        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toDate(),
          updatedAt: doc.data().updatedAt?.toDate(),
        }))
        setOrders(data)
        setLoading(false)
      },
      (err) => {
        console.error('Error listening to orders:', err)
        setError(err.message)
        setLoading(false)
      }
    )

    return () => unsubscribe()
  }, [statusFilter])

  return { orders, loading, error }
}
