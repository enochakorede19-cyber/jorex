import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'

const presets = [4000, 8000, 15000, 20000]

export default function Deposit() {
  const navigate = useNavigate()
  const { displayUser } = useApp()
  const [amount, setAmount] = useState('')
  const [busy, setBusy] = useState(false)
  const numericAmount = Number(amount)
  const validAmount = Number.isFinite(numericAmount) && numericAmount > 0

  const handleContinue = async (event) => {
    event.preventDefault()
    if (!validAmount || !displayUser) return

    try {
      setBusy(true)
      const reference = 'dep_' + Date.now()
      const email = `${displayUser.maskedPhone.replace(/\D/g, '')}@jorex.local`

      const res = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/korapay-checkout`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            amount: numericAmount,
            email,
            name: displayUser.maskedPhone,
            reference,
            redirect_url: window.location.origin,
          }),
        }
      )
      const json = await res.json()
      if (json?.data?.checkout_url) {
        window.location.href = json.data.checkout_url
      } else {
        alert('Could not start payment: ' + JSON.stringify(json))
      }
    } catch (err) {
      alert('Error: ' + err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="px-4 pt-6">
      <div className="flex items-center gap-3 mb-6">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="w-10 h-10 rounded-full bg-white shadow-sm text-navy text-xl"
          aria-label="Back to dashboard"
        >
          ←
        </button>
        <div>
          <h1 className="text-xl font-bold text-navy">Deposit</h1>
          <p className="text-xs text-gray-500">Add funds to your Jorex wallet</p>
        </div>
      </div>

      <section className="bg-navy text-white rounded-2xl p-5 mb-5">
        <p className="text-xs opacity-75 mb-2">Deposit amount</p>
        <label htmlFor="deposit-amount" className="sr-only">Amount in naira</label>
        <div className="flex items-center gap-2 border-b border-white/25 pb-3">
          <span className="text-2xl font-semibold">₦</span>
          <input
            id="deposit-amount"
            type="number"
            min="1"
            step="1"
            inputMode="numeric"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full bg-transparent text-3xl font-bold outline-none placeholder:text-white/40"
          />
        </div>
        <p className="text-[11px] opacity-65 mt-3">Enter the amount you want to deposit.</p>
      </section>

      <section className="bg-white rounded-2xl p-4 shadow-sm mb-5">
        <h2 className="text-sm font-semibold text-navy mb-3">Quick amounts</h2>
        <div className="grid grid-cols-4 gap-2">
          {presets.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setAmount(String(value))}
              className={`rounded-lg py-2 text-xs font-semibold border ${
                amount === String(value)
                  ? 'bg-navy text-white border-navy'
                  : 'bg-gray-50 text-navy border-gray-100'
              }`}
            >
              ₦{value.toLocaleString('en-NG')}
            </button>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-2xl p-4 shadow-sm mb-5">
        <h2 className="text-sm font-semibold text-navy mb-3">Deposit summary</h2>
        <div className="flex justify-between text-xs text-gray-500">
          <span>Amount</span>
          <span className="font-semibold text-navy">
            ₦{validAmount ? numericAmount.toLocaleString('en-NG') : '0.00'}
          </span>
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-3">
          <span>Payment method</span>
          <span className="font-medium text-navy">Korapay</span>
        </div>
      </section>

      <form onSubmit={handleContinue}>
        <button
          type="submit"
          disabled={!validAmount || busy}
          className="w-full rounded-xl bg-navy text-white py-3.5 text-sm font-semibold disabled:opacity-40"
        >
          {busy ? 'Starting payment...' : 'Continue'}
        </button>
      </form>
    </main>
  )
}
