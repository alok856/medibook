'use client'

import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { DoctorCard } from '@/components/doctor-card'
import type { Doctor, Specialty } from '@/lib/data'
import { btn, field } from '@/lib/styles'
import { cn } from '@/lib/utils'

type Sort = 'rating' | 'fee-low' | 'fee-high' | 'experience'

export function DoctorBrowser({
  doctors,
  specialties,
  initialQuery,
  initialSpecialty,
}: {
  doctors: Doctor[]
  specialties: Specialty[]
  initialQuery: string
  initialSpecialty: string
}) {
  const [query, setQuery] = useState(initialQuery)
  const [specialty, setSpecialty] = useState(initialSpecialty)
  const [sort, setSort] = useState<Sort>('rating')
  const [videoOnly, setVideoOnly] = useState(false)

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    const specialtyName = (id: string) => specialties.find((s) => s.id === id)?.name.toLowerCase() ?? ''
    const filtered = doctors.filter((doctor) => {
      if (specialty !== 'all' && doctor.specialtyId !== specialty) return false
      if (videoOnly && !doctor.videoConsult) return false
      if (!q) return true
      return [doctor.name, doctor.location, specialtyName(doctor.specialtyId)].some((v) =>
        v.toLowerCase().includes(q),
      )
    })
    return filtered.sort((a, b) => {
      if (sort === 'fee-low') return a.fee - b.fee
      if (sort === 'fee-high') return b.fee - a.fee
      if (sort === 'experience') return b.experience - a.experience
      return b.rating - a.rating
    })
  }, [doctors, specialties, query, specialty, sort, videoOnly])

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative md:flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <label htmlFor="doctor-search" className="sr-only">Search doctors</label>
          <input
            id="doctor-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, specialty or city"
            className={cn(field.input, 'pl-10')}
          />
        </div>
        <label className="flex items-center gap-2 text-sm">
          <span className="sr-only">Sort doctors</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className={cn(field.input, 'md:w-52')}
          >
            <option value="rating">Top rated</option>
            <option value="experience">Most experienced</option>
            <option value="fee-low">Fee: low to high</option>
            <option value="fee-high">Fee: high to low</option>
          </select>
        </label>
        <label className="flex shrink-0 items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            checked={videoOnly}
            onChange={(e) => setVideoOnly(e.target.checked)}
            className="size-4 accent-primary"
          />
          Video consult
        </label>
      </div>

      <div role="group" aria-label="Filter by specialty" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0">
        {[{ id: 'all', name: 'All' }, ...specialties].map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={specialty === s.id}
            onClick={() => setSpecialty(s.id)}
            className={cn(btn.base, 'shrink-0 rounded-full px-3.5 py-1.5', specialty === s.id ? btn.primary : btn.outline)}
          >
            {s.name}
          </button>
        ))}
      </div>

      <p className="text-sm text-muted-foreground" aria-live="polite">
        {results.length} {results.length === 1 ? 'doctor' : 'doctors'} found
      </p>

      {results.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center">
          <p className="font-semibold">No doctors match your filters.</p>
          <button
            type="button"
            className={cn(btn.base, btn.ghost, 'mt-2')}
            onClick={() => {
              setQuery('')
              setSpecialty('all')
              setVideoOnly(false)
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  )
}
