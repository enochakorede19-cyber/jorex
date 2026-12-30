import { useApp } from '../context/AppContext.jsx'

export default function Team() {
  const { displayUser } = useApp()
  if (!displayUser) return null
  const link = `${window.location.origin}/auth?ref=${displayUser.id}`
  return (
    <div className="px-4 pt-6">
      <h2 className="text-lg font-bold text-navy mb-2">My Team</h2>
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <div className="text-xs text-gray-500">Referral link</div>
        <div className="text-sm break-all text-navy font-medium mt-1">{link}</div>
        <button
          onClick={() => navigator.clipboard.writeText(link)}
          className="mt-3 bg-navy text-white text-xs font-semibold px-4 py-2 rounded-lg"
        >
          Copy link
        </button>
      </div>
      <div className="mt-4 bg-white rounded-2xl p-4 shadow-sm text-sm text-gray-500">
        No referrals yet.
      </div>
    </div>
  )
}
