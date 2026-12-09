import { CalendarCheck, Clock, GraduationCap, Stethoscope } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { getQualificationTheme } from '@/lib/doctorQualificationTheme'
import type { DoctorDirectoryEntry } from '@/types/hospital'

interface DoctorCardProps {
  doctor: DoctorDirectoryEntry
  compact?: boolean
  animationIndex?: number
}

export function DoctorCard({
  doctor,
  compact = false,
  animationIndex = 0,
}: DoctorCardProps) {
  const delayMs = Math.min(animationIndex, 8) * 55
  const theme = getQualificationTheme(doctor.qualification)

  return (
    <Card
      style={{ animationDelay: `${delayMs}ms` }}
      className={`group animate-doctor-fade-up relative flex flex-col justify-between overflow-hidden rounded-2xl border shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${theme.cardClass}`}
    >
      {/* Animated top accent bar colored by qualification */}
      <div
        aria-hidden="true"
        className={`h-1.5 w-full bg-gradient-to-r opacity-90 transition-opacity duration-300 group-hover:opacity-100 ${theme.accentBarClass}`}
      />

      <CardHeader className="pb-3 pt-5">
        <div className="flex items-start gap-4">
          <div
            aria-label={`${doctor.name} avatar`}
            className={`flex h-18 w-18 shrink-0 items-center justify-center rounded-2xl border shadow-2xs transition-transform duration-300 group-hover:scale-105 ${theme.avatarClass}`}
          >
            <Stethoscope className="h-8 w-8 transition-transform duration-300 group-hover:rotate-6" />
          </div>
          <div className="min-w-0 flex-1 space-y-1.5">
            <CardTitle className="text-lg sm:text-xl font-bold leading-snug text-[#183247] transition-colors group-hover:text-medical-700">
              <Link to={`/doctors/${doctor.slug}`} className="hover:underline">
                {doctor.name}
              </Link>
            </CardTitle>
            <p className="text-sm sm:text-base font-semibold leading-snug text-[#183247]">
              {doctor.specialisation}
            </p>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${theme.badgeClass}`}
            >
              <GraduationCap className="h-3.5 w-3.5 shrink-0" />
              <span>{doctor.qualification}</span>
            </span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col justify-between space-y-4 pt-0 text-xs sm:text-sm text-[#475569]">
        {!compact && (
          <div
            className={`space-y-2 rounded-xl border p-3.5 transition-colors duration-300 ${theme.infoBoxClass}`}
          >
            <p className="text-[#183247]">
              <span className="font-semibold">Department:</span> {doctor.departmentName}
            </p>
            <p className="flex items-start gap-2">
              <Clock className={`mt-0.5 h-4 w-4 shrink-0 ${theme.iconClass}`} />
              <span>{doctor.availabilityLabel}</span>
            </p>
            <p>
              <span className="font-semibold text-[#183247]">Case Paper Fee:</span>{' '}
              {doctor.feeLabel}
            </p>
          </div>
        )}

        <div className="border-t border-dashed border-slate-300/80 pt-4 flex flex-col items-center gap-2.5">
          <Button
            variant="outline"
            size="default"
            className={`w-full max-w-[240px] rounded-full bg-white/90 text-xs sm:text-sm font-semibold uppercase tracking-wide transition-all duration-200 hover:scale-[1.02] hover:shadow-md ${theme.buttonClass}`}
            asChild
          >
            <Link
              to={`/book-appointment?department=${doctor.departmentSlug}&doctor=${doctor.slug}`}
            >
              <CalendarCheck className="h-4 w-4" />
              Book Appointment
            </Link>
          </Button>
          <Link
            to={`/doctors/${doctor.slug}`}
            className="text-xs font-medium text-[#64748B] transition-colors hover:text-[#183247] hover:underline"
          >
            View Profile
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
