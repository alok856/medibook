'use server'

import { revalidatePath } from 'next/cache'
import { getDoctor } from '@/lib/data'
import { upcomingDays } from '@/lib/dates'
import {
  type Appointment,
  type AppointmentStatus,
  createAppointment,
  findAppointment,
  isSlotTaken,
  listAppointments,
  setAppointmentStatus,
} from '@/lib/store'

export type PublicAppointment = Pick<
  Appointment,
  'reference' | 'doctorId' | 'date' | 'time' | 'patientName' | 'visitType' | 'status' | 'reason'
>

function toPublic(a: Appointment): PublicAppointment {
  return {
    reference: a.reference,
    doctorId: a.doctorId,
    date: a.date,
    time: a.time,
    patientName: a.patientName,
    visitType: a.visitType,
    status: a.status,
    reason: a.reason,
  }
}

function text(formData: FormData, key: string) {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^[+()\d\s-]{7,20}$/

export type BookingState =
  | { status: 'idle' }
  | { status: 'error'; message: string; fieldErrors?: Record<string, string> }
  | { status: 'success'; appointment: PublicAppointment; email: string }

export async function bookAppointment(_prev: BookingState, formData: FormData): Promise<BookingState> {
  const doctor = getDoctor(text(formData, 'doctorId'))
  if (!doctor) return { status: 'error', message: 'That doctor could not be found.' }

  const date = text(formData, 'date')
  const time = text(formData, 'time')
  const name = text(formData, 'name')
  const email = text(formData, 'email').toLowerCase()
  const phone = text(formData, 'phone')
  const reason = text(formData, 'reason')
  const visitType = text(formData, 'visitType')

  const fieldErrors: Record<string, string> = {}
  const day = upcomingDays().find((d) => d.iso === date)
  if (!day || !doctor.workingDays.includes(day.dow)) fieldErrors.date = 'Choose an available date.'
  if (!doctor.slots.includes(time)) fieldErrors.time = 'Choose an available time.'
  if (name.length < 2 || name.length > 80) fieldErrors.name = 'Enter your full name.'
  if (!EMAIL_RE.test(email) || email.length > 120) fieldErrors.email = 'Enter a valid email address.'
  if (!PHONE_RE.test(phone)) fieldErrors.phone = 'Enter a valid phone number.'
  if (reason.length > 500) fieldErrors.reason = 'Keep the reason under 500 characters.'
  if (visitType !== 'in-person' && visitType !== 'video') fieldErrors.visitType = 'Choose a visit type.'
  if (visitType === 'video' && !doctor.videoConsult) fieldErrors.visitType = 'This doctor only sees patients in person.'

  if (Object.keys(fieldErrors).length > 0) {
    return { status: 'error', message: 'Please fix the highlighted fields.', fieldErrors }
  }

  if (isSlotTaken(doctor.id, date, time)) {
    return { status: 'error', message: 'Sorry, that slot was just booked. Please pick another time.' }
  }

  const appointment = createAppointment({
    doctorId: doctor.id,
    date,
    time,
    patientName: name,
    patientEmail: email,
    patientPhone: phone,
    reason,
    visitType: visitType as Appointment['visitType'],
  })

  revalidatePath(`/doctors/${doctor.id}`)
  revalidatePath('/dashboard')
  return { status: 'success', appointment: toPublic(appointment), email }
}

export type LookupState =
  | { status: 'idle' }
  | { status: 'error'; message: string }
  | { status: 'found'; appointment: PublicAppointment; email: string }

export async function lookupAppointment(_prev: LookupState, formData: FormData): Promise<LookupState> {
  const reference = text(formData, 'reference')
  const email = text(formData, 'email')
  if (!reference || !email) return { status: 'error', message: 'Enter your booking reference and email.' }

  const appointment = findAppointment(reference, email)
  if (!appointment) {
    return { status: 'error', message: 'No appointment matches that reference and email.' }
  }
  return { status: 'found', appointment: toPublic(appointment), email: email.toLowerCase() }
}

export async function cancelOwnAppointment(reference: string, email: string): Promise<LookupState> {
  const appointment = findAppointment(reference, email)
  if (!appointment) return { status: 'error', message: 'No appointment matches that reference and email.' }
  if (appointment.status === 'completed' || appointment.status === 'cancelled') {
    return { status: 'error', message: 'This appointment can no longer be cancelled.' }
  }
  setAppointmentStatus(appointment.id, 'cancelled')
  revalidatePath('/dashboard')
  revalidatePath(`/doctors/${appointment.doctorId}`)
  return { status: 'found', appointment: toPublic(appointment), email: email.toLowerCase() }
}

const ALLOWED: Record<AppointmentStatus, AppointmentStatus[]> = {
  pending: ['confirmed', 'cancelled'],
  confirmed: ['completed', 'cancelled'],
  completed: [],
  cancelled: [],
}

export async function updateAppointmentStatus(id: string, next: AppointmentStatus) {
  const current = listAppointments().find((a) => a.id === id)
  if (!current || !ALLOWED[current.status].includes(next)) {
    return { ok: false as const }
  }
  setAppointmentStatus(id, next)
  revalidatePath('/dashboard')
  revalidatePath(`/doctors/${current.doctorId}`)
  return { ok: true as const }
}
