export function AppointmentListSkeleton({ count = 3 }) {
  return (
    <div className="space-y-3 px-5 pb-6" aria-busy="true" aria-label="Cargando citas">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse rounded-[24px] border border-nude/80 bg-white/80 p-4 shadow-[0_6px_20px_rgba(61,43,36,0.03)]"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-2">
              <div className="h-7 w-20 rounded-xl bg-nude/80" />
              <div className="h-3.5 w-16 rounded-full bg-blush/40" />
            </div>
            <div className="h-6 w-20 rounded-full bg-nude/70" />
          </div>
          <div className="mt-3.5 space-y-2">
            <div className="h-4 w-40 rounded-lg bg-nude/80" />
            <div className="h-3.5 w-52 rounded-lg bg-nude/55" />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <div className="h-11 rounded-2xl bg-blush/35" />
            <div className="h-11 rounded-2xl bg-nude/60" />
          </div>
        </div>
      ))}
    </div>
  )
}

export function ClientListSkeleton({ count = 4 }) {
  return (
    <div className="space-y-3" aria-busy="true" aria-label="Cargando clientas">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse flex items-center gap-3 rounded-[22px] border border-nude/80 bg-white/80 p-4"
        >
          <div className="h-12 w-12 shrink-0 rounded-2xl bg-blush/40" />
          <div className="min-w-0 flex-1 space-y-2">
            <div className="h-4 w-36 rounded-lg bg-nude/85" />
            <div className="h-3.5 w-28 rounded-lg bg-nude/55" />
            <div className="h-3 w-20 rounded-full bg-nude/45" />
          </div>
        </div>
      ))}
    </div>
  )
}

export function ServiceListSkeleton({ count = 2 }) {
  return (
    <div className="space-y-5" aria-busy="true" aria-label="Cargando servicios">
      {Array.from({ length: count }).map((_, groupIndex) => (
        <div
          key={groupIndex}
          className="animate-pulse overflow-hidden rounded-[22px] border border-nude/80 bg-white/85"
        >
          <div className="flex items-center gap-3 px-3.5 py-3.5">
            <div className="h-7 w-7 rounded-xl bg-blush/45" />
            <div className="space-y-1.5 flex-1">
              <div className="h-4 w-32 rounded-lg bg-nude/85" />
              <div className="h-3 w-20 rounded-full bg-nude/55" />
            </div>
          </div>
          {[0, 1].map((row) => (
            <div key={row} className="flex items-center gap-3 border-t border-nude/60 px-3.5 py-3">
              <div className="h-9 w-9 rounded-xl bg-nude/65" />
              <div className="space-y-1.5 flex-1">
                <div className="h-4 w-36 rounded-lg bg-nude/80" />
                <div className="h-3 w-24 rounded-lg bg-nude/50" />
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

export function FinancesSkeleton() {
  return (
    <div className="space-y-5" aria-busy="true" aria-label="Cargando finanzas">
      <div className="animate-pulse rounded-3xl border border-nude/80 bg-white/85 p-5">
        <div className="h-3 w-36 rounded-full bg-nude/80" />
        <div className="mt-3 h-11 w-44 rounded-2xl bg-blush/45" />
        <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-pearl p-3.5">
          <div className="space-y-1.5">
            <div className="h-3 w-24 rounded-full bg-nude/70" />
            <div className="h-6 w-12 rounded-lg bg-nude/90" />
          </div>
          <div className="space-y-1.5">
            <div className="h-3 w-24 rounded-full bg-nude/70" />
            <div className="h-6 w-20 rounded-lg bg-nude/90" />
          </div>
        </div>
      </div>

      <div className="animate-pulse rounded-3xl border border-nude/80 bg-white/85 p-4 space-y-4">
        {[0, 1].map((item) => (
          <div key={item} className="space-y-2.5">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-full bg-blush/45" />
              <div className="flex-1 space-y-1.5">
                <div className="h-4 w-28 rounded-lg bg-nude/80" />
                <div className="h-3 w-20 rounded-lg bg-nude/55" />
              </div>
              <div className="h-4 w-16 rounded-lg bg-nude/80" />
            </div>
            <div className="h-2 w-full rounded-full bg-nude/60" />
          </div>
        ))}
      </div>

      <div className="animate-pulse rounded-3xl border border-nude/80 bg-white/85 p-4">
        <div className="h-14 w-full rounded-2xl bg-nude/55" />
        <div className="mt-4 grid h-36 grid-cols-7 items-end gap-2">
          {[35, 55, 45, 75, 95, 60, 40].map((h, i) => (
            <div key={i} className="flex h-full flex-col items-center justify-end gap-2">
              <div className="w-full max-w-[28px] rounded-t-xl bg-nude/70" style={{ height: `${h}%` }} />
              <div className="h-2.5 w-6 rounded-full bg-nude/60" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
