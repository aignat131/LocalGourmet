import { useState, useEffect } from 'react'
import { collection, getDocs, query, where } from 'firebase/firestore'
import { db } from '../firebase'

export function useMenu(category = null) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchMenu() {
      setLoading(true)
      setError(null)
      try {
        const menuRef = collection(db, 'menuItems')
        let q = menuRef
        if (category) {
          q = query(menuRef, where('category', '==', category))
        }
        const snapshot = await getDocs(q)
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
        setItems(data)
      } catch (err) {
        console.error('Error fetching menu:', err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchMenu()
  }, [category])

  return { items, loading, error }
}

export function useFeaturedMenu() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchFeatured() {
      try {
        const q = query(
          collection(db, 'menuItems'),
          where('featured', '==', true)
        )
        const snapshot = await getDocs(q)
        setItems(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })))
      } catch (err) {
        console.error('Error fetching featured items:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchFeatured()
  }, [])

  return { items, loading }
}
