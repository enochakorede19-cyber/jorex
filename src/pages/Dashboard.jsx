import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { packages } from '../data/mock.js'
import PackageCard from '../components/PackageCard.jsx'

const actions = [
  { label: 'Deposit', icon: '💳' },
  { label: 'Withdraw', icon: '🏧' },
  { label: 'Transfer wallet', icon: '🔁' },
  { label: 'Service', icon: '🎧' },
  { label: 'Group', icon: '📣' },
]

export default function Dashboard() {
  const { displayUser, balance, totalIncome, totalDeposit } = useApp()
  const [tab, setTab] = useState('standard')

  if (!displayUser) return null

  return (
    <div className="px-4 pt-6">
      <div className="flex items-center gap-3 mb-4">
        <span className="bg-navy text-white text-xs font-bold px-3 py-1.5 rounded-full">
          {displayUser.vip}
        </span>
        <div>
          <div className="text-sm font-semibold">{displayUser.maskedPhone}</div>
          <div className="text-[10px] text-gray-500">ID: {displayUser.id}</div>
        </div>
      </div>

      <div className="bg-navy text-white rounded-2xl grid grid-cols-3 text-center py-3 mb-5">
        <div>
          <div className="text-[10px] opacity-70">Balance</div>
          <div className="font-bold">₦{balance.toLocaleString()}</div>
        </div>
        <div className="border-x border-white/20">
          <div className="text-[10px] opacity-70">Deposit</div>
          <div className="font-bold">₦{totalDeposit.toLocaleString()}</div>
        </div>
        <div>
          <div className="text-[10px] opacity-70">Total Income</div>
          <div className="font-bold">₦{totalIncome.toLocaleString()}</div>
        </div>
      </div>

      <div className="bg-white rounded-2xl grid grid-cols-5 text-center py-4 mb-4 shadow-sm">
        {actions.map((a) =>
          a.label === 'Deposit' ? (
            <Link
              key={a.label}
              to="/deposit"
              className="flex flex-col items-center text-[10px] text-gray-600"
            >
              <span className="text-xl mb-1">{a.icon}</span>
              {a.label}
            </Link>
          ) : (
            <button
              key={a.label}
              type="button"
              className="flex flex-col items-center text-[10px] text-gray-600"
            >
              <span className="text-xl mb-1">{a.icon}</span>
              {a.label}
            </button>
          )
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 mb-5">
        <button className="bg-white rounded-xl py-3 text-sm font-semibold text-navy shadow-sm">
          📅 Check In
        </button>
        <button className="bg-navy text-white rounded-xl py-3 text-sm font-semibold shadow-sm">
          🎯 Spin & Win
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-5">
        <button
          onClick={() => setTab('standard')}
          className={`rounded-xl py-3 text-sm font-semibold shadow-sm ${
            tab === 'standard' ? 'bg-navy text-white' : 'bg-white text-navy'
          }`}
        >
          Standard Package
        </button>
        <button
          onClick={() => setTab('special')}
          className={`rounded-xl py-3 text-sm font-semibold shadow-sm ${
            tab === 'special' ? 'bg-navy text-white' : 'bg-white text-navy'
          }`}
        >
          Special Product
        </button>
      </div>

      <div className="text-center text-sm text-gray-500 mb-1">
        📅 Income Drops at Midnight
      </div>
      <div className="text-sm font-semibold text-navy mb-3">
        📅 6 Days Investment Packages
      </div>

      <div className="space-y-4">
        {packages.map((p) => (
          <PackageCard key={p.id} pkg={p} onBuy={() => alert('Hook to Korapay checkout')} />
        ))}
      </div>
    </div>
  )
}
