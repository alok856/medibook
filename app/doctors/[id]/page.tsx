import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import { ArrowLeft, GraduationCap, Languages, MapPin, Star, Video } from 'lucide-react'
import { BookingForm } from '@/components/booking-form'
import { DemoNotice } from '@/components/demo-notice'
import { getDoctor, getSpecialty, initials } from '@/lib/data'
import { upcomingDays } from '@/lib/dates'
import { bookedSlots } from '@/lib/store'
import { card } from '@/lib/styles'
import { cn } from '@/lib/utils'

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const doctor = getDoctor(id)
  return doctor
    ? { title: `Book ${doctor.name}`, description: `${doctor.title} in ${doctor.location}. ${doctor.bio}` }
    : { title: 'Doctor not found' }
}

export default async function DoctorPage({ params }: { params: Promise<{ id: string }> }) {
  await connection()
  const { id } = await params
  const doctor = getDoctor(id)
  if (!doctor) notFound()

  const specialty = getSpecialty(doctor.specialtyId)
  const days = upcomingDays().filter((day) => doctor.workingDays.includes(day.dow))
  const booked = bookedSlots(doctor.id)

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 md:px-6">
      <Link href="/doctors" className="flex w-fit items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" aria-hidden="true" /> All doctors
      </Link>

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_1.4fr]">
        <aside className={cn(card, 'flex flex-col gap-5 p-6 lg:sticky lg:top-24')}>
          <div className="flex items-center gap-4">
            <div
              aria-hidden="true"
              className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-secondary font-heading text-xl font-extrabold text-primary"
            >
              {initials(doctor.name)}
            </div>
            <div className="flex flex-col gap-0.5">
              <h1 className="text-2xl font-extrabold">{doctor.name}</h1>
              <p className="text-sm font-medium text-primary">{specialty?.name} · {doctor.title}</p>
            </div>
          </div>

          <p className="leading-relaxed text-muted-foreground">{doctor.bio}</p>

          <dl className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-muted p-3">
              <dt className="text-xs text-muted-foreground">Experience</dt>
              <dd className="font-heading text-lg font-extrabold">{doctor.experience} yrs</dd>
            </div>
            <div className="rounded-xl bg-muted p-3">
              <dt className="text-xs text-muted-foreground">Rating</dt>
              <dd className="flex items-center justify-center gap-1 font-heading text-lg font-extrabold">
                <Star className="size-4 fill-accent text-accent" aria-hidden="true" />
                {doctor.rating}
              </dd>
            </div>
            <div className="rounded-xl bg-muted p-3">
              <dt className="text-xs text-muted-foreground">Fee</dt>
              <dd className="font-heading text-lg font-extrabold">{'₹'}{doctor.fee}</dd>
            </div>
          </dl>

          <ul className="flex flex-col gap-2.5 text-sm">
            <li className="flex items-center gap-2.5"><MapPin className="size-4 text-primary" aria-hidden="true" />{doctor.location}</li>
            <li className="flex items-center gap-2.5"><GraduationCap className="size-4 text-primary" aria-hidden="true" />{doctor.education}</li>
            <li className="flex items-center gap-2.5"><Languages className="size-4 text-primary" aria-hidden="true" />{doctor.languages.join(', ')}</li>
            <li className="flex items-center gap-2.5">
              <Video className="size-4 text-primary" aria-hidden="true" />
              {doctor.videoConsult ? 'Video consultations available' : 'In-person visits only'}
            </li>
          </ul>
        </aside>

        <section aria-labelledby="book-title" className={cn(card, 'flex flex-col gap-5 p-6')}>
          <div className="flex flex-col gap-1">
            <h2 id="book-title" className="text-xl font-extrabold">Book an appointment</h2>
            <p className="text-sm text-muted-foreground">Choose a date and time, then add your details.</p>
          </div>
          <BookingForm
            doctor={{ id: doctor.id, name: doctor.name, fee: doctor.fee, slots: doctor.slots, videoConsult: doctor.videoConsult }}
            days={days}
            booked={booked}
          />
          <DemoNotice>Demo mode: bookings are kept in server memory and reset when the server restarts.</DemoNotice>
        </section>
      </div>
    </div>
  )
}
