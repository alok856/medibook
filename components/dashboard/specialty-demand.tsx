import { card } from '@/lib/styles'
import { cn } from '@/lib/utils'

export function SpecialtyDemand({ items }: { items: { name: string; count: number }[] }) {
  const max = Math.max(1, ...items.map((i) => i.count))

  return (
    <section aria-labelledby="demand-title" className={cn(card, 'flex flex-col gap-4 p-5')}>
      <div>
        <h2 id="demand-title" className="text-lg font-extrabold">Demand by specialty</h2>
        <p className="text-sm text-muted-foreground">Active and completed bookings</p>
      </div>
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li key={item.name} className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">{item.name}</span>
              <span className="font-heading font-bold">{item.count}</span>
            </div>
            <div className="h-2 rounded-full bg-muted" aria-hidden="true">
              <div className="h-2 rounded-full bg-primary" style={{ width: `${(item.count / max) * 100}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
