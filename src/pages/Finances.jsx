import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, Clock, Sparkles, TrendingUp, Users, Calendar } from 'lucide-react'
import { EmptyState } from '../components/ui'
import { FinancesSkeleton } from '../components/ui/Skeletons'
import { DirectionalSlide, StaggerItem, StaggerList } from '../components/motion/MotionPrimitives'
import { useCollection } from '../hooks/useCollection'
import { useStaff } from '../hooks/useStaff'
import { addMonths, formatMonthTitle, isSameMonth } from '../lib/dates'
import { computeMonthlyFinances } from '../lib/finance'
import { formatMoney } from '../lib/money'

export function Finances() {
  const { items: appointments, loading } = useCollection('appointments', 'startAt', 'asc')
  const { staff } = useStaff()
  const [selectedMonth, setSelectedMonth] = useState(() => new Date())
  const [monthDirection, setMonthDirection] = useState(0)
  const [selectedDayKey, setSelectedDayKey] = useState(null)

  const metrics = useMemo(
    () => computeMonthlyFinances(appointments, selectedMonth, staff),
    [appointments, selectedMonth, staff],
  )

  const monthTitle = formatMonthTitle(selectedMonth)
  const isCurrentMonth = isSameMonth(selectedMonth, new Date())
  const monthKey = `${selectedMonth.getFullYear()}-${selectedMonth.getMonth()}`

  function shiftMonth(direction) {
    setMonthDirection(direction)
    setSelectedMonth((prev) => addMonths(prev, direction))
    setSelectedDayKey(null)
  }

  // Día activo en la gráfica: el que tocó la usuaria o, por defecto, el día pico del mes
  const activeWeekday = useMemo(() => {
    if (selectedDayKey) {
      return metrics.strongDays.find((d) => d.key === selectedDayKey) || null
    }
    return metrics.strongDays.find((d) => d.isPeak) || null
  }, [metrics.strongDays, selectedDayKey])

  const maxServiceRevenue = metrics.topServices[0]?.revenue || 0

  return (
    <div className="space-y-5 px-5 pt-3 pb-6">
      {/* Selector de Periodo (Cabecera estilo Agenda) */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => shiftMonth(-1)}
          className="grid h-11 w-11 place-items-center rounded-full bg-nude text-ink active:scale-95 transition-transform"
          aria-label="Mes anterior"
        >
          <ChevronLeft size={20} />
        </button>

        <div className="text-center">
          <p className="font-display text-2xl capitalize text-ink">{monthTitle}</p>
          {!isCurrentMonth ? (
            <button
              type="button"
              onClick={() => {
                setSelectedMonth(new Date())
                setSelectedDayKey(null)
              }}
              className="text-xs font-medium text-rose"
            >
              Ir a este mes
            </button>
          ) : (
            <p className="text-[11px] font-medium text-muted/80">Mes actual</p>
          )}
        </div>

        <button
          type="button"
          onClick={() => shiftMonth(1)}
          className="grid h-11 w-11 place-items-center rounded-full bg-nude text-ink active:scale-95 transition-transform"
          aria-label="Mes siguiente"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Contenido del mes con transición direccional */}
      {loading ? (
        <FinancesSkeleton />
      ) : (
        <DirectionalSlide key={monthKey} direction={monthDirection}>
          <StaggerList className="space-y-5">
            {/* Tarjeta Principal de Resumen del Mes */}
            <StaggerItem>
              <section className="relative overflow-hidden rounded-3xl border border-nude bg-gradient-to-br from-white via-white to-[#faf1ec] p-5 shadow-[0_12px_32px_rgba(61,43,36,0.06)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blush/35 blur-2xl"
                />

                <div className="relative">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-gold uppercase">
                    Ingresos confirmados
                  </p>
                  <p className="mt-2 font-display text-[44px] leading-none font-semibold tracking-tight text-ink">
                    {formatMoney(metrics.confirmedRevenue)}
                  </p>

                  {/* Bloque de citas por concluir y proyección de cierre */}
                  {metrics.pendingCount > 0 ? (
                    <div className="mt-4 rounded-2xl border border-sand/80 bg-[#faf4ee] px-3.5 py-2.5">
                      <div className="flex items-center justify-between gap-2 text-[13px]">
                        <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                          <Clock size={14} className="shrink-0 text-gold" />
                          <span>
                            {metrics.pendingCount}{' '}
                            {metrics.pendingCount === 1 ? 'cita pendiente' : 'citas pendientes'}
                          </span>
                        </span>
                        <span className="shrink-0 font-semibold text-rose-deep">
                          +{formatMoney(metrics.pendingRevenue)}
                        </span>
                      </div>
                      <div className="mt-1.5 flex items-center justify-between border-t border-sand/60 pt-1.5 text-[12px] text-muted">
                        <span>Proyección de cierre</span>
                        <span className="font-semibold text-ink">{formatMoney(metrics.projectedTotal)}</span>
                      </div>
                    </div>
                  ) : null}

                  <div className="mt-4 grid grid-cols-2 divide-x divide-nude/80 rounded-2xl border border-nude/70 bg-pearl/80 py-3">
                    <div className="px-3.5">
                      <p className="text-[11px] font-medium text-muted">Citas finalizadas</p>
                      <p className="mt-0.5 text-[20px] font-semibold tracking-tight text-ink">
                        {metrics.finishedCount}
                      </p>
                    </div>
                    <div className="px-3.5">
                      <p className="text-[11px] font-medium text-muted">Ticket promedio</p>
                      <p className="mt-0.5 text-[20px] font-semibold tracking-tight text-ink">
                        {formatMoney(metrics.averageTicket)}
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            </StaggerItem>

            {metrics.finishedCount === 0 ? (
              <StaggerItem>
                <EmptyState
                  icon={TrendingUp}
                  title="Sin ingresos finalizados"
                  text="Cuando marques citas como finalizadas en este mes, aquí verás tus ingresos, rendimiento del equipo y servicios estrella."
                />
              </StaggerItem>
            ) : (
              <>
                {/* Desglose por Equipo */}
                <StaggerItem>
                  <section className="space-y-2.5">
            <div className="flex items-end justify-between px-1">
              <div>
                <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-gold uppercase">
                  <Users size={13} />
                  Equipo
                </p>
                <p className="mt-0.5 text-[11px] text-muted/80">Basado en citas finalizadas</p>
              </div>
              <span className="text-[11px] font-medium text-muted">
                {metrics.teamBreakdown.length}{' '}
                {metrics.teamBreakdown.length === 1 ? 'integrante' : 'integrantes'}
              </span>
            </div>

            <div className="divide-y divide-nude/70 overflow-hidden rounded-3xl border border-nude bg-white/85 shadow-[0_8px_24px_rgba(61,43,36,0.04)]">
              {metrics.teamBreakdown.map((member) => {
                const initial = (member.name || '?').slice(0, 1).toUpperCase()
                return (
                  <div key={member.id} className="p-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="grid h-11 w-11 shrink-0 place-items-center rounded-full font-display text-xl font-semibold text-ink"
                        style={{
                          backgroundColor: `${member.color}24`,
                          color: member.color,
                        }}
                      >
                        {initial}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <p className="truncate text-[15px] font-semibold text-ink">{member.name}</p>
                          <p className="shrink-0 text-[15px] font-semibold text-ink">
                            {formatMoney(member.revenue)}
                          </p>
                        </div>
                        <div className="mt-0.5 flex items-center justify-between gap-2 text-xs text-muted">
                          <span>
                            {member.count} {member.count === 1 ? 'cita realizada' : 'citas realizadas'}
                          </span>
                          <span className="font-semibold text-rose-deep">{member.percentage}%</span>
                        </div>
                      </div>
                    </div>

                    {/* Barra de progreso horizontal pastel */}
                    <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-nude/70">
                      <div
                        className="h-full rounded-full transition-all duration-500 ease-out"
                        style={{
                          width: `${Math.max(member.percentage, member.revenue > 0 ? 4 : 0)}%`,
                          backgroundColor: member.color || '#c97b84',
                        }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        </StaggerItem>

          {/* Gráfica de Días Fuertes (Lunes a Domingo) */}
          <StaggerItem>
            <section className="space-y-2.5">
            <div className="flex items-end justify-between px-1">
              <div>
                <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-gold uppercase">
                  <Calendar size={13} />
                  Días fuertes
                </p>
                <p className="mt-0.5 text-[11px] text-muted/80">Basado en citas finalizadas</p>
              </div>
              <span className="text-[11px] text-muted">Toca una barra</span>
            </div>

            <div className="rounded-3xl border border-nude bg-white/85 p-4 shadow-[0_8px_24px_rgba(61,43,36,0.04)]">
              {/* Detalle del día seleccionado / pico */}
              {activeWeekday ? (
                <div className="mb-4 flex items-center justify-between rounded-2xl bg-pearl px-3.5 py-2.5 border border-nude/70">
                  <div>
                    <p className="text-xs font-medium text-muted">
                      {activeWeekday.fullLabel}
                      {activeWeekday.isPeak ? (
                        <span className="ml-1.5 inline-flex items-center rounded-full bg-blush/90 px-2 py-0.5 text-[10px] font-semibold text-rose-deep">
                          Día pico
                        </span>
                      ) : null}
                    </p>
                    <p className="mt-0.5 text-xs text-muted/80">
                      {activeWeekday.count}{' '}
                      {activeWeekday.count === 1 ? 'cita finalizada' : 'citas finalizadas'}
                    </p>
                  </div>
                  <p className="font-display text-2xl font-semibold text-ink">
                    {formatMoney(activeWeekday.revenue)}
                  </p>
                </div>
              ) : null}

              {/* Barras verticales Lunes a Domingo */}
              <div className="grid h-44 grid-cols-7 items-end gap-2 pt-4">
                {metrics.strongDays.map((day) => {
                  const isSelected = activeWeekday?.key === day.key
                  const barHeight = day.revenue > 0 ? Math.max(day.heightPercent, 10) : 4
                  return (
                    <button
                      key={day.key}
                      type="button"
                      onClick={() => setSelectedDayKey(day.key)}
                      className="group flex h-full flex-col items-center justify-end gap-2 transition-transform duration-150 active:scale-[0.95] focus:outline-none"
                      aria-label={`${day.fullLabel}: ${formatMoney(day.revenue)}`}
                    >
                      <div className="flex w-full flex-1 items-end justify-center">
                        <div
                          className={`w-full max-w-[30px] rounded-t-xl transition-all duration-300 ease-out ${
                            day.isPeak
                              ? 'bg-rose-deep shadow-[0_6px_16px_rgba(179,101,112,0.32)]'
                              : isSelected
                                ? 'bg-rose/80'
                                : day.revenue > 0
                                  ? 'bg-sand group-active:bg-rose/60'
                                  : 'bg-nude/60'
                          } ${isSelected ? 'ring-2 ring-rose/30 ring-offset-2 ring-offset-white' : ''}`}
                          style={{ height: `${barHeight}%` }}
                        />
                      </div>
                      <span
                        className={`text-[11px] font-medium transition-colors ${
                          day.isPeak || isSelected ? 'font-semibold text-rose-deep' : 'text-muted'
                        }`}
                      >
                        {day.label}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </section>
          </StaggerItem>

          {/* Ranking de Servicios Más Solicitados */}
          {metrics.topServices.length > 0 ? (
            <StaggerItem>
              <section className="space-y-2.5">
              <div className="flex items-end justify-between px-1">
                <div>
                  <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-gold uppercase">
                    <Sparkles size={13} />
                    Servicios más solicitados
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted/80">Basado en citas finalizadas</p>
                </div>
                <span className="text-[11px] text-muted">Top {metrics.topServices.length}</span>
              </div>

              <div className="divide-y divide-nude/70 overflow-hidden rounded-3xl border border-nude bg-white/85 shadow-[0_8px_24px_rgba(61,43,36,0.04)]">
                {metrics.topServices.map((service, idx) => {
                  const pct =
                    maxServiceRevenue > 0 ? Math.round((service.revenue / maxServiceRevenue) * 100) : 0
                  return (
                    <div key={service.key} className="p-4">
                      <div className="flex items-center gap-3">
                        <span
                          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-semibold ${
                            idx === 0
                              ? 'bg-blush text-rose-deep'
                              : 'bg-nude/80 text-muted'
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="truncate text-[15px] font-medium text-ink">{service.name}</p>
                            <p className="shrink-0 text-[15px] font-semibold text-ink">
                              {formatMoney(service.revenue)}
                            </p>
                          </div>
                          <p className="mt-0.5 text-xs text-muted">
                            {service.count} {service.count === 1 ? 'vez realizado' : 'veces realizado'}
                          </p>
                        </div>
                      </div>
                      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-nude/60">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            idx === 0 ? 'bg-rose' : 'bg-gold/70'
                          }`}
                          style={{ width: `${Math.max(pct, 6)}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>
            </StaggerItem>
          ) : null}
              </>
            )}
          </StaggerList>
        </DirectionalSlide>
      )}
    </div>
  )
}
