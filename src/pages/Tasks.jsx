import { adverts } from '../data/mock.js'

export default function Tasks() {
  return (
    <div className="px-4 pt-6">
      <h2 className="text-lg font-bold text-navy mb-1">Adverts & Tasks</h2>
      <p className="text-xs text-gray-500 mb-4">
        Sponsored posts from partner clients
      </p>
      <div className="space-y-3">
        {adverts.map((ad) => (
          <div key={ad.id} className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="text-[10px] uppercase tracking-wide text-gray-400">
              {ad.sponsor}
            </div>
            <div className="font-semibold text-navy">{ad.title}</div>
            <p className="text-sm text-gray-500 mt-1">{ad.body}</p>
            <a
              href={ad.ctaUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block bg-navy text-white text-xs font-semibold px-4 py-2 rounded-lg"
            >
              {ad.ctaLabel}
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}
