import {
  Activity,
  Baby,
  Bone,
  Brain,
  Droplets,
  Ear,
  Eye,
  FlaskConical,
  HeartHandshake,
  HeartPulse,
  Leaf,
  PersonStanding,
  Scan,
  ShieldPlus,
  Smile,
  Sparkles,
  Stethoscope,
  Sun,
} from 'lucide-react'

const ICON_MAP = {
  Stethoscope,
  Sparkles,
  Bone,
  Smile,
  Ear,
  Eye,
  HeartPulse,
  HeartHandshake,
  Baby,
  Brain,
  Activity,
  PersonStanding,
  FlaskConical,
  Scan,
  ShieldPlus,
  Leaf,
  Droplets,
  Sun,
} as const

export function DepartmentIcon({
  name,
  className = 'h-5 w-5',
}: {
  name: string
  className?: string
}) {
  const IconComponent =
    ICON_MAP[name as keyof typeof ICON_MAP] ?? Stethoscope
  return <IconComponent className={className} aria-hidden="true" />
}
