import { createContext, useContext, useState } from 'react'

const AdminContext = createContext()
const ADMIN_PIN = '1234'
const STORAGE_KEY = 'localgourmet-admin'

export function AdminProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem(STORAGE_KEY) === 'true'
  )

  const login = (pin) => {
    if (pin === ADMIN_PIN) {
      setIsAuthenticated(true)
      sessionStorage.setItem(STORAGE_KEY, 'true')
      return true
    }
    return false
  }

  const logout = () => {
    setIsAuthenticated(false)
    sessionStorage.removeItem(STORAGE_KEY)
  }

  return (
    <AdminContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  const context = useContext(AdminContext)
  if (!context) throw new Error('useAdmin must be used within an AdminProvider')
  return context
}
