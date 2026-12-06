import { CalendarCheck, Clock, Stethoscope } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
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

  return (
    <Card
      style={{ animationDelay: `${delayMs}ms` }}
      className="group animate-doctor-fade-up relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-medical-300 hover:shadow-xl"
    >
      {/* Animated top accent bar */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-medical-600 via-teal-500 to-medical-600 opacity-80 transition-opacity duration-300 group-hover:opacity-100"
      />

      <CardHeader className="pb-3 pt-5">
        <div className="flex items-start gap-4">
          <div
            aria-label={`${doctor.name} avatar`}
            className="flex h-18 w-18 shrink-0 items-center justify-center rounded-2xl border border-medical-100 bg-gradient-to-br from-medical-50 to-teal-50 text-medical-600 shadow-2xs transition-transform duration-300 group-hover:scale-105"
          >
            <Stethoscope className="h-8 w-8 transition-transform duration-300 group-hover:rotate-6" />
          </div>
          <div className="min-w-0 flex-1 space-y-1">
            <CardTitle className="text-lg sm:text-xl font-bold leading-snug text-medical-700 transition-colors group-hover:text-medical-600">
              <Link to={`/doctors/${doctor.slug}`} className="hover:underline">
                {doctor.name}
              </Link>
            </CardTitle>
            <p className="text-sm sm:text-base font-semibold leading-snug text-[#183247]">
              {doctor.specialisation}
            </p>
            <p className="text-xs sm:text-sm text-[#64748B]">{doctor.qualification}</p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col justify-between space-y-4 pt-0 text-xs sm:text-sm text-[#64748B]">
        {!compact && (
          <div className="space-y-2 rounded-xl border border-slate-100 bg-[#F4F8FB] p-3.5 transition-colors duration-300 group-hover:bg-medical-50/60">
            <p className="text-[#183247]">
              <span className="font-semibold">Department:</span> {doctor.departmentName}
            </p>
            <p className="flex items-start gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
              <span>{doctor.availabilityLabel}</span>
            </p>
            <p>
              <span className="font-semibold text-[#183247]">Case Paper Fee:</span>{' '}
              {doctor.feeLabel}
            </p>
          </div>
        )}

        <div className="border-t border-dashed border-slate-200 pt-4 flex flex-col items-center gap-2.5">
          <Button
            variant="outline"
            size="default"
            className="w-full max-w-[240px] rounded-full border-medical-600 text-xs sm:text-sm font-semibold uppercase tracking-wide text-medical-700 transition-all duration-200 hover:scale-[1.02] hover:bg-medical-600 hover:text-white hover:shadow-md"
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
            className="text-xs font-medium text-[#64748B] transition-colors hover:text-medical-700 hover:underline"
          >
            View Profile
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
