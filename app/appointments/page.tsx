import type { Metadata } from 'next'
import { AppointmentLookup } from '@/components/appointment-lookup'
import { DemoNotice } from '@/components/demo-notice'
import { doctors } from '@/lib/data'

export const metadata: Metadata = {
  title: 'My appointments',
  description: 'Check the status of your appointment or cancel it with your booking reference.',
}

export default function AppointmentsPage() {
  const doctorNames = Object.fromEntries(doctors.map((d) => [d.id, d.name]))

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-10 md:px-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-3xl font-extrabold">My appointments</h1>
        <p className="leading-relaxed text-muted-foreground">
          Enter the booking reference you received and the email you booked with.
        </p>
      </header>
      <AppointmentLookup doctorNames={doctorNames} />
      <DemoNotice>
        Demo mode: there is no account login yet, so appointments are found by reference and email.
      </DemoNotice>
    </div>
  )
}
