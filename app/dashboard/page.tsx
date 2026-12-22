import type { Metadata } from 'next'
import Link from 'next/link'
import { connection } from 'next/server'
import { DemoNotice } from '@/components/demo-notice'
import { AppointmentsTable } from '@/components/dashboard/appointments-table'
import { SpecialtyDemand } from '@/components/dashboard/specialty-demand'
import { doctors, specialties } from '@/lib/data'
import { todayIso } from '@/lib/dates'
import { type AppointmentStatus, listAppointments } from '@/lib/store'
import { card } from '@/lib/styles'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Doctor dashboard',
  description: 'Manage appointment requests, confirmations and completed visits.',
}

const statusFilters: { id: 'all' | AppointmentStatus; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'pending', label: 'Pending' },
  { id: 'confirmed', label: 'Confirmed' },
  { id: 'completed', label: 'Completed' },
  { id: 'cancelled', label: 'Cancelled' },
]

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ doctor?: string; status?: string }>
}) {
  await connection()
  const { doctor = 'all', status = 'all' } = await searchParams
  const today = todayIso()

  const all = listAppointments()
  const scoped = doctor === 'all' ? all : all.filter((a) => a.doctorId === doctor)
  const visible = status === 'all' ? scoped : scoped.filter((a) => a.status === status)

  const kpis = [
    { label: 'Today', value: scoped.filter((a) => a.date === today && a.status !== 'cancelled').length },
    { label: 'Pending requests', value: scoped.filter((a) => a.status === 'pending').length },
    { label: 'Upcoming confirmed', value: scoped.filter((a) => a.status === 'confirmed' && a.date >= today).length },
    { label: 'Completed', value: scoped.filter((a) => a.status === 'completed').length },
  ]

  const demand = specialties
    .map((s) => ({
      name: s.name,
      count: all.filter((a) => a.status !== 'cancelled' && doctors.find((d) => d.id === a.doctorId)?.specialtyId === s.id).length,
    }))
    .filter((s) => s.count > 0)
    .sort((a, b) => b.count - a.count)

  const href = (params: { doctor?: string; status?: string }) => {
    const next = new URLSearchParams({ doctor, status, ...params })
    if (next.get('doctor') === 'all') next.delete('doctor')
    if (next.get('status') === 'all') next.delete('status')
    const qs = next.toString()
    return qs ? `/dashboard?${qs}` : '/dashboard'
  }

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 md:px-6">
      <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-extrabold">Doctor dashboard</h1>
          <p className="text-muted-foreground">Review requests, confirm visits and track completed appointments.</p>
        </div>
        <form action="/dashboard" className="flex items-center gap-2">
          {status !== 'all' && <input type="hidden" name="status" value={status} />}
          <label htmlFor="doctor-filter" className="text-sm font-medium">Doctor</label>
          <select
            id="doctor-filter"
            name="doctor"
            defaultValue={doctor}
            className="rounded-xl border border-input bg-card px-3 py-2 text-sm"
          >
            <option value="all">All doctors</option>
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>
          <button type="submit" className="rounded-xl bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground">
            Apply
          </button>
        </form>
      </header>

      <DemoNotice>
        Demo mode: this dashboard is open to anyone and uses sample patients. Add a database and doctor login before
        using it with real patient data.
      </DemoNotice>

      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className={cn(card, 'flex flex-col gap-1 p-5')}>
            <dt className="text-sm text-muted-foreground">{kpi.label}</dt>
            <dd className="font-heading text-3xl font-extrabold">{kpi.value}</dd>
          </div>
        ))}
      </dl>

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_18rem]">
        <section aria-labelledby="appointments-title" className={cn(card, 'flex flex-col gap-4 p-5')}>
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <h2 id="appointments-title" className="text-lg font-extrabold">Appointments</h2>
            <nav aria-label="Filter by status" className="-mx-1 flex gap-1 overflow-x-auto px-1">
              {statusFilters.map((f) => (
                <Link
                  key={f.id}
                  href={href({ status: f.id })}
                  aria-current={status === f.id ? 'page' : undefined}
                  className={cn(
                    'shrink-0 rounded-full px-3 py-1.5 text-sm font-medium',
                    status === f.id ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted',
                  )}
                >
                  {f.label}
                </Link>
              ))}
            </nav>
          </div>
          <AppointmentsTable
            appointments={visible}
            doctorNames={Object.fromEntries(doctors.map((d) => [d.id, d.name]))}
            today={today}
          />
        </section>

        <SpecialtyDemand items={demand} />
      </div>
    </div>
  )
}
