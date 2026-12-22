import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, CalendarCheck, ClipboardList, Search } from 'lucide-react'
import { DoctorCard } from '@/components/doctor-card'
import { SpecialtyIcon } from '@/components/specialty-icon'
import { doctors, specialties } from '@/lib/data'
import { btn, card, field } from '@/lib/styles'
import { cn } from '@/lib/utils'

const steps = [
  { icon: Search, title: 'Find a doctor', text: 'Search by specialty, location or name and compare fees and ratings.' },
  { icon: CalendarCheck, title: 'Pick a slot', text: 'See live availability for the next two weeks and choose a time that suits you.' },
  { icon: ClipboardList, title: 'Get confirmed', text: 'Receive a booking reference to track, reschedule or cancel your visit.' },
]

export default function HomePage() {
  const featured = [...doctors].sort((a, b) => b.reviews - a.reviews).slice(0, 3)

  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-2 md:px-6 md:py-20">
        <div className="flex flex-col gap-6">
          <p className="w-fit rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
            In-person and video consultations
          </p>
          <h1 className="text-balance text-4xl font-extrabold leading-tight md:text-5xl">
            See the right doctor, at a time that works for you.
          </h1>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            Discover verified specialists, compare fees and experience, and book an open slot in under a minute.
          </p>
          <form action="/doctors" className="flex flex-col gap-2 sm:flex-row">
            <label htmlFor="hero-search" className="sr-only">
              Search doctors or specialties
            </label>
            <input
              id="hero-search"
              name="q"
              type="search"
              placeholder="Try “cardiology” or “Dr. Priya”"
              className={cn(field.input, 'py-3 sm:flex-1')}
            />
            <button type="submit" className={cn(btn.base, btn.primary, 'py-3')}>
              <Search className="size-4" aria-hidden="true" />
              Search
            </button>
          </form>
        </div>
        <div className="relative">
          <Image
            src="/images/hero.png"
            alt="A doctor smiling while talking with a patient in a bright clinic"
            width={720}
            height={900}
            priority
            className="aspect-[4/5] w-full rounded-3xl object-cover"
          />
          <div className={cn(card, 'absolute -bottom-5 left-4 flex items-center gap-3 px-4 py-3 shadow-lg md:-left-6')}>
            <span className="flex size-10 items-center justify-center rounded-xl bg-secondary text-primary">
              <CalendarCheck className="size-5" aria-hidden="true" />
            </span>
            <div className="text-sm">
              <p className="font-semibold">Next available</p>
              <p className="text-muted-foreground">Tomorrow, 9:00 AM</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="specialties-title" className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 id="specialties-title" className="text-2xl font-extrabold md:text-3xl">Care for every need</h2>
            <p className="mt-1 text-muted-foreground">Pick a specialty to see matching doctors.</p>
          </div>
          <Link href="/doctors" className={cn(btn.base, btn.ghost, 'hidden sm:inline-flex')}>
            All doctors <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {specialties.map((specialty) => (
            <li key={specialty.id}>
              <Link
                href={`/doctors?specialty=${specialty.id}`}
                className={cn(card, 'flex items-center gap-3 p-4 transition-colors hover:border-primary')}
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <SpecialtyIcon id={specialty.id} className="size-5" />
                </span>
                <span className="flex flex-col">
                  <span className="font-semibold">{specialty.name}</span>
                  <span className="text-sm text-muted-foreground">{specialty.description}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="how-title" className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <h2 id="how-title" className="mb-6 text-2xl font-extrabold md:text-3xl">How booking works</h2>
        <ol className="grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className={cn(card, 'flex flex-col gap-3 p-6')}>
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <step.icon className="size-5" aria-hidden="true" />
                </span>
                <span className="font-heading text-sm font-bold text-muted-foreground">Step {index + 1}</span>
              </div>
              <h3 className="text-lg font-bold">{step.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="featured-title" className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <h2 id="featured-title" className="mb-6 text-2xl font-extrabold md:text-3xl">Most booked doctors</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {featured.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 pt-6 md:px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-primary p-8 text-primary-foreground md:flex-row md:items-center md:p-10">
          <div className="flex max-w-xl flex-col gap-2">
            <h2 className="text-balance text-2xl font-extrabold md:text-3xl">
              Running a clinic? Manage every booking in one dashboard.
            </h2>
            <p className="leading-relaxed text-primary-foreground/80">
              Confirm requests, mark visits complete and see demand by specialty at a glance.
            </p>
          </div>
          <Link href="/dashboard" className={cn(btn.base, 'bg-card text-foreground hover:bg-secondary')}>
            Open dashboard <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  )
}
