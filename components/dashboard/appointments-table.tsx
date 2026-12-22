import { StatusBadge } from '@/components/status-badge'
import { StatusActions } from '@/components/dashboard/status-actions'
import { formatDate, formatTime } from '@/lib/dates'
import type { Appointment } from '@/lib/store'

export function AppointmentsTable({
  appointments,
  doctorNames,
  today,
}: {
  appointments: Appointment[]
  doctorNames: Record<string, string>
  today: string
}) {
  if (appointments.length === 0) {
    return <p className="rounded-xl bg-muted p-8 text-center text-muted-foreground">No appointments match this filter.</p>
  }

  return (
    <div className="-mx-5 overflow-x-auto">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead className="border-y border-border bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
          <tr>
            <th scope="col" className="px-5 py-2.5 font-semibold">Patient</th>
            <th scope="col" className="px-3 py-2.5 font-semibold">Doctor</th>
            <th scope="col" className="px-3 py-2.5 font-semibold">When</th>
            <th scope="col" className="px-3 py-2.5 font-semibold">Status</th>
            <th scope="col" className="px-5 py-2.5 text-right font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {appointments.map((a) => (
            <tr key={a.id} className="align-top">
              <td className="px-5 py-3.5">
                <p className="font-semibold">{a.patientName}</p>
                <p className="max-w-56 truncate text-muted-foreground" title={a.reason}>{a.reason || 'No reason given'}</p>
              </td>
              <td className="px-3 py-3.5">{doctorNames[a.doctorId]}</td>
              <td className="px-3 py-3.5">
                <p className="font-medium">{a.date === today ? 'Today' : formatDate(a.date)}</p>
                <p className="text-muted-foreground">
                  {formatTime(a.time)} · {a.visitType === 'video' ? 'Video' : 'In-person'}
                </p>
              </td>
              <td className="px-3 py-3.5"><StatusBadge status={a.status} /></td>
              <td className="px-5 py-3.5">
                <StatusActions id={a.id} status={a.status} patientName={a.patientName} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
