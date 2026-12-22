import Link from 'next/link'
import { MapPin, Star, Video } from 'lucide-react'
import { type Doctor, getSpecialty, initials } from '@/lib/data'
import { btn, card } from '@/lib/styles'
import { cn } from '@/lib/utils'

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  const specialty = getSpecialty(doctor.specialtyId)

  return (
    <article className={cn(card, 'flex flex-col gap-4 p-5 transition-shadow hover:shadow-lg hover:shadow-primary/5')}>
      <div className="flex items-start gap-4">
        <div
          className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-secondary font-heading text-lg font-extrabold text-primary"
          aria-hidden="true"
        >
          {initials(doctor.name)}
        </div>
        <div className="flex min-w-0 flex-col gap-0.5">
          <h3 className="truncate text-base font-bold">{doctor.name}</h3>
          <p className="text-sm font-medium text-primary">{specialty?.name}</p>
          <p className="text-sm text-muted-foreground">{doctor.experience} years experience</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
        <span className="flex items-center gap-1">
          <Star className="size-4 fill-accent text-accent" aria-hidden="true" />
          <span className="font-semibold text-foreground">{doctor.rating}</span>({doctor.reviews})
        </span>
        <span className="flex items-center gap-1">
          <MapPin className="size-4" aria-hidden="true" />
          {doctor.location}
        </span>
        {doctor.videoConsult && (
          <span className="flex items-center gap-1">
            <Video className="size-4" aria-hidden="true" />
            Video
          </span>
        )}
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4">
        <p className="font-heading text-lg font-extrabold">
          {'₹'}
          {doctor.fee}
          <span className="font-sans text-xs font-normal text-muted-foreground"> / visit</span>
        </p>
        <Link href={`/doctors/${doctor.id}`} className={cn(btn.base, btn.primary)}>
          Book now<span className="sr-only"> with {doctor.name}</span>
        </Link>
      </div>
    </article>
  )
}
