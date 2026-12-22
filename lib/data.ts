export type Specialty = {
  id: string
  name: string
  description: string
}

export type Doctor = {
  id: string
  name: string
  specialtyId: string
  title: string
  experience: number
  fee: number
  rating: number
  reviews: number
  location: string
  languages: string[]
  education: string
  bio: string
  workingDays: number[]
  slots: string[]
  videoConsult: boolean
}

export const specialties: Specialty[] = [
  { id: 'cardiology', name: 'Cardiology', description: 'Heart and blood vessels' },
  { id: 'neurology', name: 'Neurology', description: 'Brain and nervous system' },
  { id: 'pediatrics', name: 'Pediatrics', description: 'Infants and children' },
  { id: 'orthopedics', name: 'Orthopedics', description: 'Bones, joints and muscles' },
  { id: 'dermatology', name: 'Dermatology', description: 'Skin, hair and nails' },
  { id: 'ophthalmology', name: 'Ophthalmology', description: 'Eyes and vision' },
  { id: 'dentistry', name: 'Dentistry', description: 'Teeth and oral health' },
  { id: 'general', name: 'General Medicine', description: 'Everyday health concerns' },
]

const morning = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30']
const afternoon = ['14:00', '14:30', '15:00', '15:30', '16:00', '16:30']
const evening = ['17:00', '17:30', '18:00', '18:30', '19:00']

export const doctors: Doctor[] = [
  {
    id: 'ananya-sharma',
    name: 'Dr. Ananya Sharma',
    specialtyId: 'cardiology',
    title: 'Senior Consultant Cardiologist',
    experience: 14,
    fee: 900,
    rating: 4.9,
    reviews: 312,
    location: 'Saket, New Delhi',
    languages: ['English', 'Hindi'],
    education: 'MBBS, MD, DM (Cardiology) — AIIMS',
    bio: 'Focuses on preventive cardiology, hypertension and heart-failure management with a calm, data-driven approach.',
    workingDays: [1, 2, 3, 4, 5],
    slots: [...morning, ...afternoon],
    videoConsult: true,
  },
  {
    id: 'rohan-mehta',
    name: 'Dr. Rohan Mehta',
    specialtyId: 'neurology',
    title: 'Consultant Neurologist',
    experience: 11,
    fee: 1000,
    rating: 4.8,
    reviews: 204,
    location: 'Bandra West, Mumbai',
    languages: ['English', 'Hindi', 'Marathi'],
    education: 'MBBS, MD, DM (Neurology) — KEM Hospital',
    bio: 'Treats migraine, epilepsy and sleep disorders, and runs a dedicated clinic for post-stroke recovery.',
    workingDays: [1, 3, 5, 6],
    slots: [...morning, ...evening],
    videoConsult: true,
  },
  {
    id: 'priya-nair',
    name: 'Dr. Priya Nair',
    specialtyId: 'pediatrics',
    title: 'Pediatrician & Neonatologist',
    experience: 9,
    fee: 700,
    rating: 4.9,
    reviews: 428,
    location: 'Indiranagar, Bengaluru',
    languages: ['English', 'Malayalam', 'Kannada'],
    education: 'MBBS, MD (Pediatrics) — St. John’s Medical College',
    bio: 'Gentle care for newborns through teens, covering vaccinations, growth tracking and childhood allergies.',
    workingDays: [1, 2, 3, 4, 5, 6],
    slots: [...morning, ...afternoon],
    videoConsult: true,
  },
  {
    id: 'vikram-singh',
    name: 'Dr. Vikram Singh',
    specialtyId: 'orthopedics',
    title: 'Orthopedic & Sports Surgeon',
    experience: 16,
    fee: 1100,
    rating: 4.7,
    reviews: 276,
    location: 'Sector 29, Gurugram',
    languages: ['English', 'Hindi', 'Punjabi'],
    education: 'MBBS, MS (Ortho), Fellowship in Arthroscopy',
    bio: 'Specialises in knee and shoulder injuries, sports rehabilitation and minimally invasive joint surgery.',
    workingDays: [2, 4, 6],
    slots: [...afternoon, ...evening],
    videoConsult: false,
  },
  {
    id: 'sara-khan',
    name: 'Dr. Sara Khan',
    specialtyId: 'dermatology',
    title: 'Consultant Dermatologist',
    experience: 8,
    fee: 800,
    rating: 4.8,
    reviews: 351,
    location: 'Banjara Hills, Hyderabad',
    languages: ['English', 'Hindi', 'Urdu'],
    education: 'MBBS, MD (Dermatology) — Osmania Medical College',
    bio: 'Treats acne, eczema, pigmentation and hair loss with evidence-based, skin-type-specific plans.',
    workingDays: [1, 2, 4, 5, 6],
    slots: [...morning, ...evening],
    videoConsult: true,
  },
  {
    id: 'arjun-iyer',
    name: 'Dr. Arjun Iyer',
    specialtyId: 'ophthalmology',
    title: 'Eye Surgeon',
    experience: 12,
    fee: 750,
    rating: 4.6,
    reviews: 189,
    location: 'Adyar, Chennai',
    languages: ['English', 'Tamil'],
    education: 'MBBS, MS (Ophthalmology) — Sankara Nethralaya',
    bio: 'Performs cataract and refractive surgery and manages glaucoma and diabetic eye disease.',
    workingDays: [1, 2, 3, 5],
    slots: [...morning, ...afternoon],
    videoConsult: false,
  },
  {
    id: 'neha-gupta',
    name: 'Dr. Neha Gupta',
    specialtyId: 'dentistry',
    title: 'Dental Surgeon & Orthodontist',
    experience: 10,
    fee: 600,
    rating: 4.8,
    reviews: 267,
    location: 'Salt Lake, Kolkata',
    languages: ['English', 'Hindi', 'Bengali'],
    education: 'BDS, MDS (Orthodontics)',
    bio: 'Painless root canals, aligners and preventive dental care for the whole family.',
    workingDays: [1, 2, 3, 4, 5, 6],
    slots: [...afternoon, ...evening],
    videoConsult: false,
  },
  {
    id: 'kabir-das',
    name: 'Dr. Kabir Das',
    specialtyId: 'general',
    title: 'General Physician',
    experience: 7,
    fee: 500,
    rating: 4.7,
    reviews: 512,
    location: 'Koregaon Park, Pune',
    languages: ['English', 'Hindi'],
    education: 'MBBS, MD (Internal Medicine)',
    bio: 'First stop for fevers, infections, diabetes and thyroid follow-ups, plus annual health check-ups.',
    workingDays: [1, 2, 3, 4, 5, 6],
    slots: [...morning, ...afternoon, ...evening],
    videoConsult: true,
  },
]

export function getDoctor(id: string) {
  return doctors.find((doctor) => doctor.id === id)
}

export function getSpecialty(id: string) {
  return specialties.find((specialty) => specialty.id === id)
}

export function initials(name: string) {
  return name
    .replace('Dr. ', '')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
}
