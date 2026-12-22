'use client'

import { useTransition } from 'react'
import { Loader2 } from 'lucide-react'
import { updateAppointmentStatus } from '@/app/actions'
import type { AppointmentStatus } from '@/lib/store'
import { cn } from '@/lib/utils'

const actions: Record<AppointmentStatus, { next: AppointmentStatus; label: string; tone: 'primary' | 'danger' }[]> = {
  pending: [
    { next: 'confirmed', label: 'Confirm', tone: 'primary' },
    { next: 'cancelled', label: 'Decline', tone: 'danger' },
  ],
  confirmed: [
    { next: 'completed', label: 'Mark done', tone: 'primary' },
    { next: 'cancelled', label: 'Cancel', tone: 'danger' },
  ],
  completed: [],
  cancelled: [],
}

export function StatusActions({ id, status, patientName }: { id: string; status: AppointmentStatus; patientName: string }) {
  const [pending, startTransition] = useTransition()
  const options = actions[status]

  if (options.length === 0) return <p className="text-right text-muted-foreground">—</p>

  return (
    <div className="flex items-center justify-end gap-2">
      {pending && <Loader2 className="size-4 animate-spin text-muted-foreground" aria-label="Updating" />}
      {options.map((option) => (
        <button
          key={option.next}
          type="button"
          disabled={pending}
          onClick={() => startTransition(async () => void (await updateAppointmentStatus(id, option.next)))}
          className={cn(
            'rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors disabled:opacity-50',
            option.tone === 'primary'
              ? 'bg-primary text-primary-foreground hover:bg-primary/90'
              : 'border border-destructive/30 text-destructive hover:bg-destructive/5',
          )}
        >
          {option.label}
          <span className="sr-only"> appointment for {patientName}</span>
        </button>
      ))}
    </div>
  )
}
