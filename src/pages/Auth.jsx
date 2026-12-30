import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'

export default function Auth() {
  const { login } = useApp()
  const navigate = useNavigate()
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!phone || !password) return
    login({ phone })
    navigate('/')
  }

  return (
    <div className="min-h-screen flex flex-col justify-center px-6 bg-white">
      <h1 className="text-2xl font-bold text-navy text-center">Welcome</h1>
      <p className="text-center text-gray-500 text-sm mt-1 mb-8">
        Sign in or create an account with your phone number
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="tel"
          placeholder="Phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-navy"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-navy"
        />
        <button
          type="submit"
          className="w-full bg-navy text-white rounded-xl py-3 font-semibold"
        >
          Continue
        </button>
      </form>
    </div>
  )
}
