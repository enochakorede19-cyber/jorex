import { createContext, useContext, useState, useEffect } from 'react'
import { supabase } from '../lib/supabase.js'

const AppContext = createContext(null)

function maskPhone(phone) {
  if (!phone) return ''
  return phone.replace(/(\d{3})\d+(\d{4})/, '$1***$2')
}

export function AppProvider({ children }) {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  // Load session on first load
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      const sessionUser = data.session?.user || null
      setUser(sessionUser)
      if (sessionUser) loadProfile(sessionUser.id)
      setLoading(false)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      const sessionUser = session?.user || null
      setUser(sessionUser)
      if (sessionUser) loadProfile(sessionUser.id)
      else setProfile(null)
    })

    return () => listener.subscription.unsubscribe()
  }, [])

  async function loadProfile(userId) {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()
    setProfile(data)
  }

  // Sign up / sign in with phone + password (phone mapped to fake email for Supabase)
  async function login({ phone, password, mode = 'signin' }) {
    const email = `${phone.replace(/\D/g, '')}@jorex.local`

    let result
    if (mode === 'signup') {
      result = await supabase.auth.signUp({ email, password })
    } else {
      result = await supabase.auth.signInWithPassword({ email, password })
    }

    if (result.error) throw result.error

    const sessionUser = result.data.user
    setUser(sessionUser)

    if (mode === 'signup') {
      await supabase.from('profiles').upsert({
        id: sessionUser.id,
        phone,
        user_code: sessionUser.id.slice(0, 6).toUpperCase(),
      })
    }

    await loadProfile(sessionUser.id)
    return result.data
  }

  async function logout() {
    await supabase.auth.signOut()
    setUser(null)
    setProfile(null)
  }

  // Refresh profile after balance changes
  async function refreshProfile() {
    if (user) await loadProfile(user.id)
  }

  const balance = Number(profile?.balance || 0)
  const totalIncome = Number(profile?.total_income || 0)
  const totalDeposit = Number(profile?.total_deposit || 0)

  const displayUser = user
    ? {
        id: profile?.user_code || user.id.slice(0, 6).toUpperCase(),
        maskedPhone: maskPhone(profile?.phone || ''),
        vip: profile?.vip_level || 'VIP0',
      }
    : null

  const value = {
    user,
    profile,
    displayUser,
    loading,
    login,
    logout,
    refreshProfile,
    balance,
    totalIncome,
    totalDeposit,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  return useContext(AppContext)
}
