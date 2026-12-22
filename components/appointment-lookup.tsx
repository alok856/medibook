'use client'

import { useActionState, useState, useTransition } from 'react'
import { CalendarDays, Clock, Loader2, Video } from 'lucide-react'
import { cancelOwnAppointment, lookupAppointment, type LookupState } from '@/app/actions'
import { StatusBadge } from '@/components/status-badge'
import { formatDate, formatTime } from '@/lib/dates'
import { btn, card, field } from '@/lib/styles'
import { cn } from '@/lib/utils'

const initialState: LookupState = { status: 'idle' }

export function AppointmentLookup({ doctorNames }: { doctorNames: Record<string, string> }) {
  const [state, formAction, pending] = useActionState(lookupAppointment, initialState)
  const [cancelResult, setCancelResult] = useState<LookupState | null>(null)
  const [cancelling, startCancel] = useTransition()

  const current = cancelResult?.status === 'found' ? cancelResult : state
  const cancelError = cancelResult?.status === 'error' ? cancelResult.message : null

  return (
    <div className="flex flex-col gap-6">
      <form
        action={(formData) => {
          setCancelResult(null)
          formAction(formData)
        }}
        className={cn(card, 'grid gap-4 p-6 sm:grid-cols-2')}
      >
        <div className="flex flex-col gap-1.5">
          <label htmlFor="reference" className={field.label}>Booking reference</label>
          <input id="reference" name="reference" placeholder="MB-XXXXXX" required maxLength={12} className={cn(field.input, 'uppercase')} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="lookup-email" className={field.label}>Email</label>
          <input id="lookup-email" name="email" type="email" autoComplete="email" required maxLength={120} className={field.input} />
        </div>
        <button type="submit" disabled={pending} className={cn(btn.base, btn.primary, 'sm:col-span-2')}>
          {pending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
          Find appointment
        </button>
        {state.status === 'error' && (
          <p role="alert" className="text-sm font-medium text-destructive sm:col-span-2">{state.message}</p>
        )}
      </form>

      {current.status === 'found' && (
        <article className={cn(card, 'flex flex-col gap-4 p-6')} aria-live="polite">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs text-muted-foreground">Reference {current.appointment.reference}</p>
              <h2 className="text-xl font-extrabold">{doctorNames[current.appointment.doctorId]}</h2>
              <p className="text-sm text-muted-foreground">for {current.appointment.patientName}</p>
            </div>
            <StatusBadge status={current.appointment.status} />
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <li className="flex items-center gap-1.5"><CalendarDays className="size-4 text-primary" aria-hidden="true" />{formatDate(current.appointment.date)}</li>
            <li className="flex items-center gap-1.5"><Clock className="size-4 text-primary" aria-hidden="true" />{formatTime(current.appointment.time)}</li>
            <li className="flex items-center gap-1.5">
              <Video className="size-4 text-primary" aria-hidden="true" />
              {current.appointment.visitType === 'video' ? 'Video consult' : 'In-person'}
            </li>
          </ul>
          {current.appointment.reason && (
            <p className="rounded-xl bg-muted px-4 py-3 text-sm leading-relaxed">{current.appointment.reason}</p>
          )}
          {cancelError && <p role="alert" className="text-sm font-medium text-destructive">{cancelError}</p>}
          {(current.appointment.status === 'pending' || current.appointment.status === 'confirmed') && (
            <button
              type="button"
              disabled={cancelling}
              className={cn(btn.base, btn.danger, 'w-fit')}
              onClick={() =>
                startCancel(async () => {
                  setCancelResult(await cancelOwnAppointment(current.appointment.reference, current.email))
                })
              }
            >
              {cancelling && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
              Cancel appointment
            </button>
          )}
        </article>
      )}
    </div>
  )
}
