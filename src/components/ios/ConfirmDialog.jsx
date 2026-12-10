import { AnimatePresence, motion } from 'framer-motion'
import { createPortal } from 'react-dom'
import { IOS_EASE, SHEET_SPRING } from '../motion/MotionPrimitives'

export function ConfirmDialog({
  open,
  title,
  message,
  cancelLabel = 'Cancelar',
  confirmLabel = 'Confirmar',
  destructive = false,
  confirmTone = 'primary',
  onCancel,
  onConfirm,
}) {
  if (typeof document === 'undefined') return null

  const isDestructive = destructive || confirmTone === 'destructive'
  const isSage = confirmTone === 'sage' || confirmTone === 'success'

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          key="confirm-dialog-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: IOS_EASE }}
          className="fixed inset-0 z-[100] grid place-items-center bg-black/25 px-6 backdrop-blur-md"
          onClick={onCancel}
        >
          <motion.div
            key="confirm-dialog-card"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="confirm-title"
            aria-describedby="confirm-message"
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={SHEET_SPRING}
            className="w-full max-w-[330px] overflow-hidden rounded-[26px] border border-nude/70 bg-pearl shadow-[0_24px_50px_rgba(61,43,36,0.22)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="px-6 pb-4 pt-6 text-center">
              <h3 id="confirm-title" className="text-[18px] font-semibold leading-tight text-ink">
                {title}
              </h3>
              {message ? (
                <p id="confirm-message" className="mt-2 text-[14px] leading-relaxed text-muted">
                  {message}
                </p>
              ) : null}
            </div>
            <div className="border-t border-nude/80">
              <button
                type="button"
                onClick={onConfirm}
                className={`min-h-12 w-full px-4 py-3 text-[16px] font-semibold transition-all duration-150 active:scale-[0.98] active:bg-nude/40 ${
                  isDestructive
                    ? 'text-[#d32f2f]'
                    : isSage
                      ? 'text-sage'
                      : 'text-rose'
                }`}
              >
                {confirmLabel}
              </button>
              <button
                type="button"
                onClick={onCancel}
                className="min-h-12 w-full border-t border-nude/80 px-4 py-3 text-[16px] font-medium text-[#786b63] transition-all duration-150 active:scale-[0.98] active:bg-nude/40"
              >
                {cancelLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}
