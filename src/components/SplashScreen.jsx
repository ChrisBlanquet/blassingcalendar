import { AnimatePresence, motion } from 'framer-motion'
import logoBlessing from '../assets/logoBlessing.png'
import { IOS_EASE } from './motion/MotionPrimitives'

export function SplashScreen({ visible }) {
  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="blessing-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.42, ease: IOS_EASE }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#FAF7F5] px-8 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]"
          aria-label="Cargando Blessing"
        >
          {/* Halo radial rosa palo muy sutil detrás del logo */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: [0.96, 1.04, 0.98] }}
            transition={{
              opacity: { duration: 0.5, ease: IOS_EASE },
              scale: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="pointer-events-none absolute h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(244,212,214,0.58)_0%,rgba(243,230,220,0.28)_48%,rgba(250,247,245,0)_74%)] blur-xl"
          />

          {/* Logo principal con entrada escala suave + respiración fina */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.55, ease: IOS_EASE }}
            className="relative flex flex-col items-center"
          >
            <motion.img
              src={logoBlessing}
              alt="Blessing"
              animate={{ opacity: [0.94, 1, 0.94] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="h-44 w-44 object-contain mix-blend-multiply select-none"
              draggable={false}
            />

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.4, ease: IOS_EASE }}
              className="mt-3 flex items-center gap-1.5"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-rose/70" />
              <span
                className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold/70"
                style={{ animationDelay: '180ms' }}
              />
              <span
                className="h-1.5 w-1.5 animate-pulse rounded-full bg-rose/50"
                style={{ animationDelay: '360ms' }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
