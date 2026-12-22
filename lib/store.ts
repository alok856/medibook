import { doctors } from './data'
import { addDays, todayIso } from './dates'

export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled'
export type VisitType = 'in-person' | 'video'

export type Appointment = {
  id: string
  reference: string
  doctorId: string
  date: string
  time: string
  patientName: string
  patientEmail: string
  patientPhone: string
  reason: string
  visitType: VisitType
  status: AppointmentStatus
  createdAt: string
}

// Demo storage: lives in server memory and resets when the server restarts.
// Swap these functions for database queries once a database is connected.
type Store = { appointments: Appointment[] }
const globalForStore = globalThis as unknown as { __medibookStore?: Store }

function makeReference() {
  return `MB-${crypto.randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase()}`
}

function seed(): Appointment[] {
  const today = todayIso()
  const rows: [number, number, number, string, AppointmentStatus, string, VisitType][] = [
    [0, 0, 1, 'Meera Joshi', 'confirmed', 'Follow-up on blood pressure readings', 'in-person'],
    [7, 0, 3, 'Aditya Rao', 'pending', 'Fever and sore throat for 3 days', 'video'],
    [2, 0, 0, 'Kavya Menon', 'confirmed', 'Vaccination for 6-month-old', 'in-person'],
    [4, 1, 2, 'Ishaan Verma', 'pending', 'Persistent acne on cheeks', 'video'],
    [1, 1, 4, 'Riya Kapoor', 'confirmed', 'Recurring migraines', 'in-person'],
    [3, 2, 1, 'Sameer Ali', 'pending', 'Knee pain after running', 'in-person'],
    [6, 2, 5, 'Tanvi Shah', 'confirmed', 'Aligner consultation', 'in-person'],
    [0, 3, 6, 'Harish Kumar', 'pending', 'Chest tightness while climbing stairs', 'in-person'],
    [5, 4, 2, 'Lakshmi Pillai', 'confirmed', 'Blurry vision while reading', 'in-person'],
    [7, -1, 2, 'Nikhil Bose', 'completed', 'Annual health check-up', 'in-person'],
    [2, -2, 4, 'Ananya Reddy', 'completed', 'Child has cough at night', 'video'],
    [4, -3, 1, 'Farah Siddiqui', 'cancelled', 'Hair fall consultation', 'video'],
    [0, -4, 0, 'Prakash Jain', 'completed', 'ECG report review', 'in-person'],
  ]

  return rows.map(([doctorIndex, dayOffset, slotIndex, name, status, reason, visitType], i) => {
    const doctor = doctors[doctorIndex]
    return {
      id: `seed-${i}`,
      reference: makeReference(),
      doctorId: doctor.id,
      date: addDays(today, dayOffset),
      time: doctor.slots[slotIndex % doctor.slots.length],
      patientName: name,
      patientEmail: `${name.split(' ')[0].toLowerCase()}@example.com`,
      patientPhone: '+91 98765 43210',
      reason,
      visitType,
      status,
      createdAt: new Date().toISOString(),
    }
  })
}

function store() {
  if (!globalForStore.__medibookStore) {
    globalForStore.__medibookStore = { appointments: seed() }
  }
  return globalForStore.__medibookStore
}

export function listAppointments() {
  return [...store().appointments].sort((a, b) =>
    `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`),
  )
}

export function bookedSlots(doctorId: string) {
  const booked: Record<string, string[]> = {}
  for (const appointment of store().appointments) {
    if (appointment.doctorId !== doctorId || appointment.status === 'cancelled') continue
    ;(booked[appointment.date] ??= []).push(appointment.time)
  }
  return booked
}

export function isSlotTaken(doctorId: string, date: string, time: string) {
  return store().appointments.some(
    (a) => a.doctorId === doctorId && a.date === date && a.time === time && a.status !== 'cancelled',
  )
}

export function createAppointment(
  input: Omit<Appointment, 'id' | 'reference' | 'status' | 'createdAt'>,
) {
  const appointment: Appointment = {
    ...input,
    id: crypto.randomUUID(),
    reference: makeReference(),
    status: 'pending',
    createdAt: new Date().toISOString(),
  }
  store().appointments.push(appointment)
  return appointment
}

export function findAppointment(reference: string, email: string) {
  return store().appointments.find(
    (a) => a.reference === reference.toUpperCase() && a.patientEmail === email.toLowerCase(),
  )
}

export function setAppointmentStatus(id: string, status: AppointmentStatus) {
  const appointment = store().appointments.find((a) => a.id === id)
  if (appointment) appointment.status = status
  return appointment
}
