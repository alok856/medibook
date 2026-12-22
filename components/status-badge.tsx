import { cn } from '@/lib/utils'
import type { AppointmentStatus } from '@/lib/store'

const styles: Record<AppointmentStatus, string> = {
  pending: 'bg-accent/20 text-accent-foreground',
  confirmed: 'bg-secondary text-secondary-foreground',
  completed: 'bg-muted text-muted-foreground',
  cancelled: 'bg-destructive/10 text-destructive',
}

export function StatusBadge({ status }: { status: AppointmentStatus }) {
  return (
    <span className={cn('inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize', styles[status])}>
      {status}
    </span>
  )
}
