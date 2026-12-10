import { motion } from 'framer-motion'
import { CalendarDays, Scissors, Settings, TrendingUp, Users } from 'lucide-react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import logoBlessing from '../assets/logoBlessing.png'
import { IOS_EASE, TAB_SPRING } from './motion/MotionPrimitives'
import { useAuth } from '../context/AuthContext'

const tabs = [
  { to: '/', label: 'Agenda', icon: CalendarDays, end: true },
  { to: '/servicios', label: 'Servicios', icon: Scissors },
  { to: '/clientas', label: 'Clientas', icon: Users },
  { to: '/finanzas', label: 'Finanzas', icon: TrendingUp },
  { to: '/ajustes', label: 'Ajustes', icon: Settings },
]

export function Layout() {
  const { profile, authError } = useAuth()
  const location = useLocation()

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col bg-pearl">
      <header className="sticky top-0 z-20 border-b border-nude/80 bg-pearl/85 px-5 pt-[max(12px,env(safe-area-inset-top))] pb-3 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-nude/80 bg-white/85 p-1 shadow-[0_4px_14px_rgba(201,123,132,0.12)]">
            <img
              src={logoBlessing}
              alt="Blessing"
              className="h-full w-full object-contain mix-blend-multiply select-none"
              draggable={false}
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[10.5px] font-semibold tracking-[0.22em] text-gold uppercase">Estudio</p>
            <h1 className="truncate font-display text-[30px] leading-none text-ink">
              {profile?.businessName || 'Blessing'}
            </h1>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-x-hidden pb-28">
        {authError ? (
          <p className="mx-5 mt-3 rounded-2xl bg-blush/80 px-3 py-2 text-sm text-rose-deep">{authError}</p>
        ) : null}
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: IOS_EASE }}
        >
          <Outlet />
        </motion.div>
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-20 mx-auto max-w-md border-t border-nude/80 bg-pearl/92 px-2 pt-2 pb-[max(16px,calc(env(safe-area-inset-bottom)+10px))] backdrop-blur-md">
        <div className="grid grid-cols-5 gap-0.5">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <NavLink
                key={tab.to}
                to={tab.to}
                end={tab.end}
                className={({ isActive }) =>
                  `relative flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl px-1 text-[10.5px] font-medium tracking-tight transition-transform duration-150 active:scale-[0.97] ${
                    isActive ? 'text-rose-deep' : 'text-muted'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive ? (
                      <motion.span
                        layoutId="activeTab"
                        transition={TAB_SPRING}
                        className="absolute inset-0 rounded-2xl bg-blush/85 shadow-[0_4px_14px_rgba(201,123,132,0.16)]"
                      />
                    ) : null}
                    <Icon size={20} className="relative z-10" />
                    <span className="relative z-10 truncate">{tab.label}</span>
                  </>
                )}
              </NavLink>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
