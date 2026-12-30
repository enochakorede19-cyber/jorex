import { NavLink } from 'react-router-dom'

const items = [
  { to: '/', label: 'Home', icon: '🏠' },
  { to: '/tasks', label: 'Task', icon: '📋' },
  { to: '/team', label: 'Team', icon: '👥' },
  { to: '/profile', label: 'My', icon: '👤' },
]

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-200 flex justify-around items-center py-2 z-40">
      {items.map((it) => (
        <NavLink
          key={it.to}
          to={it.to}
          className={({ isActive }) =>
            `flex flex-col items-center text-xs ${
              isActive ? 'text-navy font-semibold' : 'text-gray-400'
            }`
          }
        >
          <span className="text-lg">{it.icon}</span>
          {it.label}
        </NavLink>
      ))}
      <a
        href="https://wa.me/"
        target="_blank"
        rel="noreferrer"
        className="flex flex-col items-center text-xs text-gray-400"
      >
        <span className="text-lg">🎧</span>
        Contact
      </a>
    </nav>
  )
}
