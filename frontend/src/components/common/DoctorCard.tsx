import { CalendarCheck, Stethoscope, UserCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import type { DoctorDirectoryEntry } from '@/types/hospital'

interface DoctorCardProps {
  doctor: DoctorDirectoryEntry
  compact?: boolean
}

export function DoctorCard({ doctor, compact = false }: DoctorCardProps) {
  return (
    <Card className="flex flex-col justify-between hover:shadow-md">
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <Badge variant="verification">
            {doctor.isPlaceholder ? 'Placeholder Profile' : 'Verified Profile'}
          </Badge>
          <span className="text-xs font-mono text-[#64748B]">{doctor.doctorCode}</span>
        </div>

        <div className="flex items-start gap-4">
          <div
            aria-label={`${doctor.name} photograph placeholder`}
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-surface-50 text-[#64748B]"
          >
            <Stethoscope className="h-7 w-7 text-medical-600" />
          </div>
          <div>
            <CardTitle className="text-base">{doctor.name}</CardTitle>
            <CardDescription className="font-medium text-medical-600 mt-0.5">
              {doctor.specialisation}
            </CardDescription>
            <p className="mt-1 text-xs text-[#64748B]">{doctor.qualification}</p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 text-xs text-[#64748B]">
        {!compact && (
          <div className="space-y-1.5 rounded-xl border border-slate-200/80 bg-surface-50 p-3.5">
            <p>
              <strong className="text-[#183247]">Department:</strong> {doctor.departmentName}
            </p>
            <p>
              <strong className="text-[#183247]">Experience:</strong> {doctor.experienceLabel}
            </p>
            <p>
              <strong className="text-[#183247]">Consultation Fee:</strong> {doctor.feeLabel}
            </p>
            <p>
              <strong className="text-[#183247]">Available Days:</strong>{' '}
              {doctor.availabilityLabel}
            </p>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <Button variant="outline" size="sm" asChild>
            <Link to={`/doctors/${doctor.slug}`}>
              <UserCheck className="h-3.5 w-3.5" />
              View Profile
            </Link>
          </Button>
          <Button size="sm" asChild>
            <Link
              to={`/book-appointment?department=${doctor.departmentSlug}&doctor=${doctor.slug}`}
            >
              <CalendarCheck className="h-3.5 w-3.5" />
              Book
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
