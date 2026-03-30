import type { ReactNode } from 'react'
import { NavLink, Outlet } from 'react-router-dom'

type NavItem = {
  to: string
  label: string
  icon: ReactNode
}

const navItems: NavItem[] = [
  {
    to: '/home',
    label: 'Home',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 10.75 12 4l8 6.75V20a1 1 0 0 1-1 1h-4.75v-5.5h-4.5V21H5a1 1 0 0 1-1-1z" />
      </svg>
    ),
  },
  {
    to: '/calendar',
    label: 'Calendar',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3.5" y="5" width="17" height="15.5" rx="3.5" />
        <path d="M7.5 3.5v3M16.5 3.5v3M3.5 9.5h17M8 13h3M13 13h3M8 17h3" />
      </svg>
    ),
  },
  {
    to: '/health',
    label: 'Health',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 20.25c-4.9-2.92-8-6.4-8-10.16A4.6 4.6 0 0 1 8.68 5.5c1.45 0 2.84.68 3.73 1.83A4.68 4.68 0 0 1 16.14 5.5 4.6 4.6 0 0 1 20 10.09c0 3.76-3.1 7.24-8 10.16Z" />
      </svg>
    ),
  },
]

export function AppShell() {
  return (
    <div className="min-h-screen bg-transparent px-4 py-5 text-text-primary sm:px-6 sm:py-8">
      <div className="relative mx-auto flex min-h-[calc(100vh-2.5rem)] w-full max-w-[420px] flex-col overflow-hidden rounded-[36px] border border-app-border bg-app-bg shadow-[var(--shadow-lg)] backdrop-blur-3xl">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,122,26,0.12),transparent_26%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-36 w-full max-w-[420px] rounded-t-[36px] bg-gradient-to-b from-white/6 to-transparent" />
        <div className="mx-auto mt-3 h-1.5 w-24 rounded-full bg-white/10" />

        <main className="flex-1 overflow-y-auto px-5 pb-32 pt-5">
          <Outlet />
        </main>

        <nav className="sticky bottom-0 mx-4 mb-4 mt-auto rounded-[28px] border border-white/10 bg-white/[0.045] p-2 shadow-[var(--shadow-md)] backdrop-blur-3xl">
          <ul className="grid grid-cols-3 gap-2">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    [
                      'flex min-h-[62px] flex-col items-center justify-center rounded-[22px] px-3 py-2 text-[11px] font-medium tracking-[0.01em] transition-all duration-200',
                      isActive
                        ? 'bg-accent-soft text-accent-strong shadow-[var(--glow-accent)]'
                        : 'text-text-secondary hover:bg-white/[0.05] hover:text-text-primary',
                    ].join(' ')
                  }
                >
                  <span className="mb-1">{item.icon}</span>
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  )
}
