import { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('jorex_user')
    return saved ? JSON.parse(saved) : null
  })

  const [balance, setBalance] = useState(0)
  const [totalIncome, setTotalIncome] = useState(0)

  useEffect(() => {
    if (user) localStorage.setItem('jorex_user', JSON.stringify(user))
  }, [user])

  const login = ({ phone }) => {
    const masked = phone.replace(/(\d{3})\d+(\d{4})/, '$1***$2')
    setUser({
      phone,
      maskedPhone: masked,
      id: '6C5403',
      vip: 'VIP0',
    })
  }

  const logout = () => {
    localStorage.removeItem('jorex_user')
    setUser(null)
  }

  const value = {
    user,
    login,
    logout,
    balance,
    setBalance,
    totalIncome,
    setTotalIncome,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  return useContext(AppContext)
}
