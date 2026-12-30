import { CONFIG } from '../config.js'

export default function EntryPopup({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-sm text-center shadow-xl">
        <div className="text-2xl mb-2">🎉</div>
        <h2 className="text-lg font-bold text-navy">Join the Partner Group</h2>
        <p className="text-sm text-gray-500 mt-2">
          Get campaign updates, new advert slots and partner announcements.
        </p>
        <a
          href={CONFIG.partnerGroupUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-5 block w-full bg-navy text-white rounded-xl py-3 font-semibold"
        >
          Join Group
        </a>
        <button
          onClick={onClose}
          className="mt-3 w-full text-sm text-gray-500 py-2"
        >
          Maybe later
        </button>
      </div>
    </div>
  )
}
