import { Baby, Bone, Brain, Eye, HeartPulse, Smile, Sparkles, Stethoscope, type LucideIcon } from 'lucide-react'

const icons: Record<string, LucideIcon> = {
  cardiology: HeartPulse,
  neurology: Brain,
  pediatrics: Baby,
  orthopedics: Bone,
  dermatology: Sparkles,
  ophthalmology: Eye,
  dentistry: Smile,
  general: Stethoscope,
}

export function SpecialtyIcon({ id, className }: { id: string; className?: string }) {
  const Icon = icons[id] ?? Stethoscope
  return <Icon className={className} aria-hidden="true" />
}
