import { useApp } from '../context/AppContext.jsx'

export default function Profile() {
  const { displayUser, logout } = useApp()
  if (!displayUser) return null
  return (
    <div className="px-4 pt-6">
      <h2 className="text-lg font-bold text-navy mb-4">My Account</h2>
      <div className="bg-white rounded-2xl p-4 shadow-sm space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-500">Phone</span>
          <span className="font-medium">{displayUser.maskedPhone}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">User ID</span>
          <span className="font-medium">{displayUser.id}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Level</span>
          <span className="font-medium">{displayUser.vip}</span>
        </div>
      </div>
      <button
        onClick={logout}
        className="mt-6 w-full bg-red-50 text-red-600 rounded-xl py-3 font-semibold"
      >
        Log out
      </button>
    </div>
  )
}
