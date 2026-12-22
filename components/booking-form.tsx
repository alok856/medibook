'use client'

import Link from 'next/link'
import { useActionState, useState } from 'react'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { bookAppointment, type BookingState } from '@/app/actions'
import { type DayOption, formatDate, formatTime } from '@/lib/dates'
import { btn, field } from '@/lib/styles'
import { cn } from '@/lib/utils'

type BookingDoctor = { id: string; name: string; fee: number; slots: string[]; videoConsult: boolean }

const initialState: BookingState = { status: 'idle' }

export function BookingForm({
  doctor,
  days,
  booked,
}: {
  doctor: BookingDoctor
  days: DayOption[]
  booked: Record<string, string[]>
}) {
  const [state, formAction, pending] = useActionState(bookAppointment, initialState)
  const [date, setDate] = useState(days[0]?.iso ?? '')
  const [time, setTime] = useState('')
  const [visitType, setVisitType] = useState<'in-person' | 'video'>('in-person')

  if (state.status === 'success') {
    const a = state.appointment
    return (
      <div className="flex flex-col items-start gap-4 rounded-2xl bg-secondary p-6 text-secondary-foreground" role="status">
        <CheckCircle2 className="size-8 text-primary" aria-hidden="true" />
        <div className="flex flex-col gap-1">
          <h3 className="text-xl font-extrabold">Request sent to {doctor.name}</h3>
          <p className="leading-relaxed">
            {formatDate(a.date)} at {formatTime(a.time)} · {a.visitType === 'video' ? 'Video consult' : 'In-person visit'}
          </p>
        </div>
        <div className="rounded-xl bg-card px-4 py-3 text-foreground">
          <p className="text-xs text-muted-foreground">Booking reference</p>
          <p className="font-heading text-2xl font-extrabold tracking-wider">{a.reference}</p>
        </div>
        <p className="text-sm leading-relaxed">
          Save this reference. Use it with {state.email} to check or cancel your appointment.
        </p>
        <Link href="/appointments" className={cn(btn.base, btn.primary)}>
          View my appointments
        </Link>
      </div>
    )
  }

  const errors = state.status === 'error' ? state.fieldErrors ?? {} : {}
  const takenToday = booked[date] ?? []

  if (days.length === 0) {
    return <p className="text-muted-foreground">No available days in the next two weeks.</p>
  }

  return (
    <form action={formAction} className="flex flex-col gap-6" noValidate>
      <input type="hidden" name="doctorId" value={doctor.id} />
      <input type="hidden" name="date" value={date} />
      <input type="hidden" name="time" value={time} />
      <input type="hidden" name="visitType" value={visitType} />

      <fieldset className="flex flex-col gap-2">
        <legend className={cn(field.label, 'mb-2')}>Date</legend>
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          {days.map((day) => (
            <button
              key={day.iso}
              type="button"
              aria-pressed={date === day.iso}
              onClick={() => {
                setDate(day.iso)
                setTime('')
              }}
              className={cn(
                'flex w-16 shrink-0 flex-col items-center gap-0.5 rounded-xl border py-2.5 text-sm transition-colors',
                date === day.iso
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-input bg-card hover:border-primary',
              )}
            >
              <span className="text-xs opacity-80">{day.weekday}</span>
              <span className="font-heading text-lg font-extrabold leading-none">{day.day}</span>
              <span className="text-xs opacity-80">{day.month}</span>
            </button>
          ))}
        </div>
        {errors.date && <p className={field.error}>{errors.date}</p>}
      </fieldset>

      <fieldset className="flex flex-col gap-2">
        <legend className={cn(field.label, 'mb-2')}>Time</legend>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {doctor.slots.map((slot) => {
            const taken = takenToday.includes(slot)
            return (
              <button
                key={slot}
                type="button"
                disabled={taken}
                aria-pressed={time === slot}
                onClick={() => setTime(slot)}
                className={cn(
                  'rounded-lg border px-2 py-2 text-sm font-medium transition-colors',
                  taken && 'cursor-not-allowed border-border bg-muted text-muted-foreground line-through',
                  !taken && time === slot && 'border-primary bg-primary text-primary-foreground',
                  !taken && time !== slot && 'border-input bg-card hover:border-primary',
                )}
              >
                {formatTime(slot)}
                {taken && <span className="sr-only"> (booked)</span>}
              </button>
            )
          })}
        </div>
        {errors.time && <p className={field.error}>{errors.time}</p>}
      </fieldset>

      <fieldset className="flex flex-col gap-2">
        <legend className={cn(field.label, 'mb-2')}>Visit type</legend>
        <div className="grid grid-cols-2 gap-2">
          {(['in-person', 'video'] as const).map((type) => {
            const unavailable = type === 'video' && !doctor.videoConsult
            return (
              <button
                key={type}
                type="button"
                disabled={unavailable}
                aria-pressed={visitType === type}
                onClick={() => setVisitType(type)}
                className={cn(
                  'rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors',
                  visitType === type ? 'border-primary bg-secondary text-secondary-foreground' : 'border-input bg-card',
                  unavailable && 'cursor-not-allowed opacity-50',
                )}
              >
                {type === 'video' ? (unavailable ? 'Video (unavailable)' : 'Video consult') : 'In-person'}
              </button>
            )
          })}
        </div>
        {errors.visitType && <p className={field.error}>{errors.visitType}</p>}
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label htmlFor="name" className={field.label}>Full name</label>
          <input id="name" name="name" autoComplete="name" required maxLength={80} aria-invalid={!!errors.name} className={field.input} />
          {errors.name && <p className={field.error}>{errors.name}</p>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className={field.label}>Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required maxLength={120} aria-invalid={!!errors.email} className={field.input} />
          {errors.email && <p className={field.error}>{errors.email}</p>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="phone" className={field.label}>Phone</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" required maxLength={20} aria-invalid={!!errors.phone} className={field.input} />
          {errors.phone && <p className={field.error}>{errors.phone}</p>}
        </div>
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label htmlFor="reason" className={field.label}>
            Reason for visit <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <textarea id="reason" name="reason" rows={3} maxLength={500} aria-invalid={!!errors.reason} className={field.input} />
          {errors.reason && <p className={field.error}>{errors.reason}</p>}
        </div>
      </div>

      {state.status === 'error' && (
        <p role="alert" className="rounded-xl bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
          {state.message}
        </p>
      )}

      <div className="flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          {time ? `${formatDate(date)} at ${formatTime(time)}` : 'Select a time to continue'} · {'₹'}
          {doctor.fee}
        </p>
        <button type="submit" disabled={!time || pending} className={cn(btn.base, btn.primary, 'py-3')}>
          {pending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
          {pending ? 'Booking…' : 'Confirm booking'}
        </button>
      </div>
    </form>
  )
}
