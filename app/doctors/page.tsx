import type { Metadata } from 'next'
import { DoctorBrowser } from '@/components/doctor-browser'
import { doctors, specialties } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Find a doctor',
  description: 'Browse doctors by specialty, compare fees and ratings, and book an appointment.',
}

export default async function DoctorsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; specialty?: string }>
}) {
  const { q = '', specialty = 'all' } = await searchParams

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 md:px-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-3xl font-extrabold">Find a doctor</h1>
        <p className="text-muted-foreground">Filter by specialty, compare fees and book an open slot in seconds.</p>
      </header>
      <DoctorBrowser
        doctors={doctors}
        specialties={specialties}
        initialQuery={q}
        initialSpecialty={specialties.some((s) => s.id === specialty) ? specialty : 'all'}
      />
    </div>
  )
}
