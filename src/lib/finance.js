import { endOfMonth, format, startOfMonth } from 'date-fns'
import { isCancelled, isFinished } from './appointmentStatus'
import { isSameMonth, toDate } from './dates'
import { toNumber } from './money'
import { getAppointmentServices } from './services'
import { resolveStaff } from './staff'

const WEEKDAYS = [
  { key: 'mon', label: 'Lun', fullLabel: 'Lunes', jsDay: 1 },
  { key: 'tue', label: 'Mar', fullLabel: 'Martes', jsDay: 2 },
  { key: 'wed', label: 'Mié', fullLabel: 'Miércoles', jsDay: 3 },
  { key: 'thu', label: 'Jue', fullLabel: 'Jueves', jsDay: 4 },
  { key: 'fri', label: 'Vie', fullLabel: 'Viernes', jsDay: 5 },
  { key: 'sat', label: 'Sáb', fullLabel: 'Sábado', jsDay: 6 },
  { key: 'sun', label: 'Dom', fullLabel: 'Domingo', jsDay: 0 },
]

/**
 * Obtiene el objeto Date de una cita a partir de `date` (YYYY-MM-DD) o `startAt` / `appointmentDate`.
 */
export function getAppointmentDate(appointment) {
  if (!appointment) return null
  if (typeof appointment.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(appointment.date)) {
    const [year, month, day] = appointment.date.split('-').map(Number)
    return new Date(year, month - 1, day, 12, 0, 0)
  }
  return toDate(appointment.startAt || appointment.appointmentDate)
}

/**
 * Verifica si una cita pertenece al mes/año seleccionado usando `date` (YYYY-MM-DD)
 * entre el primer y último día del mes, con respaldo en `startAt`.
 */
export function isAppointmentInMonth(appointment, monthDate) {
  if (!appointment || !monthDate) return false
  const firstDay = format(startOfMonth(monthDate), 'yyyy-MM-dd')
  const lastDay = format(endOfMonth(monthDate), 'yyyy-MM-dd')

  if (typeof appointment.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(appointment.date)) {
    return appointment.date >= firstDay && appointment.date <= lastDay
  }

  const parsed = toDate(appointment.startAt || appointment.appointmentDate)
  return parsed ? isSameMonth(parsed, monthDate) : false
}

/**
 * Obtiene el ingreso real cobrado en una cita.
 */
export function getAppointmentRevenue(appointment) {
  if (!appointment) return 0
  return toNumber(appointment.totalPrice ?? appointment.total)
}

/**
 * Verifica si una cita está pendiente o confirmada (por concluir).
 */
export function isPendingOrConfirmed(status) {
  if (isFinished(status) || isCancelled(status)) return false
  const normalized = String(status || 'pending').toLowerCase()
  return (
    normalized === 'pending' ||
    normalized === 'confirmed' ||
    normalized === 'pendiente' ||
    normalized === 'confirmada'
  )
}

/**
 * Calcula todas las métricas financieras de un mes:
 * - Ingresos confirmados, equipo, días fuertes y top servicios usan ÚNICAMENTE citas finalizadas.
 * - Proyección de cierre suma además las citas pendientes/confirmadas del mismo mes.
 */
export function computeMonthlyFinances(appointments = [], monthDate, staff = []) {
  const monthAppointments = appointments.filter((apt) => isAppointmentInMonth(apt, monthDate))

  const completedAppointments = monthAppointments.filter((apt) => isFinished(apt.status))
  const pendingAppointments = monthAppointments.filter((apt) => isPendingOrConfirmed(apt.status))

  const confirmedRevenue = completedAppointments.reduce((sum, apt) => sum + getAppointmentRevenue(apt), 0)
  const pendingRevenue = pendingAppointments.reduce((sum, apt) => sum + getAppointmentRevenue(apt), 0)
  const projectedTotal = confirmedRevenue + pendingRevenue

  const finishedCount = completedAppointments.length
  const pendingCount = pendingAppointments.length
  const averageTicket = finishedCount > 0 ? confirmedRevenue / finishedCount : 0

  // 1. Desglose por equipo (solo citas finalizadas)
  const staffMap = new Map()
  for (const apt of completedAppointments) {
    const member = resolveStaff(apt, staff)
    const revenue = getAppointmentRevenue(apt)
    const current = staffMap.get(member.id) || {
      id: member.id,
      name: member.name || 'Dueña',
      color: member.color || '#c97b84',
      count: 0,
      revenue: 0,
    }
    current.count += 1
    current.revenue += revenue
    staffMap.set(member.id, current)
  }

  const teamBreakdown = [...staffMap.values()]
    .map((entry) => ({
      ...entry,
      percentage: confirmedRevenue > 0 ? Math.round((entry.revenue / confirmedRevenue) * 100) : 0,
    }))
    .sort((a, b) => b.revenue - a.revenue || b.count - a.count)

  // 2. Días fuertes (Lunes a Domingo, solo citas finalizadas)
  const weekdayTotals = WEEKDAYS.map((day) => ({
    ...day,
    revenue: 0,
    count: 0,
  }))

  for (const apt of completedAppointments) {
    const date = getAppointmentDate(apt)
    if (!date) continue
    const jsDay = date.getDay() // 0 = Dom, 1 = Lun ... 6 = Sáb
    const index = jsDay === 0 ? 6 : jsDay - 1
    weekdayTotals[index].revenue += getAppointmentRevenue(apt)
    weekdayTotals[index].count += 1
  }

  const maxDayRevenue = Math.max(...weekdayTotals.map((d) => d.revenue), 0)
  const strongDays = weekdayTotals.map((day) => ({
    ...day,
    isPeak: maxDayRevenue > 0 && day.revenue === maxDayRevenue,
    heightPercent: maxDayRevenue > 0 ? Math.round((day.revenue / maxDayRevenue) * 100) : 0,
  }))

  // 3. Ranking de servicios más solicitados (top 5 por facturación, solo citas finalizadas)
  const serviceMap = new Map()
  for (const apt of completedAppointments) {
    const items = getAppointmentServices(apt)
    for (const item of items) {
      const displayName = String(item.name || '').trim()
      if (!displayName) continue
      const normalizedKey = displayName.toLowerCase()
      const price = toNumber(item.customPrice ?? item.price)
      const current = serviceMap.get(normalizedKey) || {
        key: normalizedKey,
        name: displayName,
        count: 0,
        revenue: 0,
      }
      current.count += 1
      current.revenue += price
      serviceMap.set(normalizedKey, current)
    }
  }

  const topServices = [...serviceMap.values()]
    .sort((a, b) => b.revenue - a.revenue || b.count - a.count)
    .slice(0, 5)

  return {
    totalRevenue: confirmedRevenue,
    confirmedRevenue,
    pendingRevenue,
    projectedTotal,
    finishedCount,
    pendingCount,
    averageTicket,
    teamBreakdown,
    strongDays,
    topServices,
    maxDayRevenue,
  }
}
