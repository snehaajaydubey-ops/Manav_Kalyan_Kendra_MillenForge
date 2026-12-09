import { Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { DepartmentIcon } from '@/components/layout/DepartmentIcon'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { publicCatalogService } from '@/services/publicCatalogService'
import type { Department } from '@/types/hospital'

interface DepartmentCardProps {
  department: Department
  showServices?: boolean
}

const SCRIM_BY_GROUP: Record<
  Department['filterGroup'],
  {
    overlay: string
    accentBar: string
    iconHover: string
  }
> = {
  medical: {
    overlay: 'from-[#0D2336]/95 via-[#133B5E]/82 to-[#145A8D]/45',
    accentBar: 'from-sky-400 via-medical-500 to-teal-400',
    iconHover: 'group-hover:bg-medical-600 group-hover:border-sky-300/60',
  },
  surgical: {
    overlay: 'from-[#0B1F30]/95 via-[#183247]/84 to-[#1E476B]/45',
    accentBar: 'from-teal-400 via-sky-400 to-medical-500',
    iconHover: 'group-hover:bg-[#145A8D] group-hover:border-teal-300/60',
  },
  diagnostics: {
    overlay: 'from-[#0B262B]/95 via-[#0F4C54]/82 to-[#159B91]/42',
    accentBar: 'from-teal-300 via-teal-500 to-sky-400',
    iconHover: 'group-hover:bg-teal-600 group-hover:border-teal-200/70',
  },
  alternative: {
    overlay: 'from-[#0D2722]/95 via-[#134E46]/82 to-[#159B91]/42',
    accentBar: 'from-emerald-300 via-teal-500 to-sky-300',
    iconHover: 'group-hover:bg-teal-700 group-hover:border-emerald-200/70',
  },
}

export function DepartmentCard({
  department,
  showServices = false,
}: DepartmentCardProps) {
  const activeDoctorCount = publicCatalogService.getDoctorsByDepartmentSlug(
    department.slug,
  ).length
  const theme = SCRIM_BY_GROUP[department.filterGroup]

  return (
    <Link
      to={`/departments/${department.slug}`}
      className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-medical-600 focus-visible:ring-offset-2"
    >
      <Card className="relative flex h-full min-h-[210px] flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/30 bg-[#183247] p-5 text-white shadow-md transition-all duration-300 ease-out group-hover:-translate-y-2 group-hover:border-teal-400/50 group-hover:shadow-2xl group-hover:shadow-[#145A8D]/25">
        {/* Full-bleed field-matched background photograph */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src={department.imageUrl}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover opacity-85 transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div
            className={cn(
              'absolute inset-0 bg-gradient-to-tr transition-opacity duration-300',
              theme.overlay,
            )}
          />
        </div>

        {/* Animated light-sweep sheen on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full"
        />

        {/* Top gradient hairline */}
        <div
          aria-hidden="true"
          className={cn(
            'absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r opacity-90',
            theme.accentBar,
          )}
        />

        {/* Foreground Content */}
        <div className="relative z-10 space-y-3.5 pt-1">
          {/* Top Row: Animated Glass Icon + Aligned Pills */}
          <div className="flex items-start justify-between gap-3">
            <div
              className={cn(
                'flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/15 text-white shadow-sm backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3',
                theme.iconHover,
              )}
            >
              <DepartmentIcon name={department.iconName} className="h-6 w-6" />
            </div>

            <div className="flex flex-wrap items-center justify-end gap-1.5">
              {activeDoctorCount > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full border border-teal-300/35 bg-teal-500/25 px-2.5 py-0.5 text-[10px] font-semibold text-teal-100 backdrop-blur-sm">
                  <Users className="h-3 w-3" />
                  {activeDoctorCount} Doctor{activeDoctorCount > 1 ? 's' : ''}
                </span>
              )}
              {department.appointmentOnly && (
                <span className="inline-flex items-center rounded-full border border-amber-300/40 bg-amber-500/25 px-2.5 py-0.5 text-[10px] font-semibold text-amber-100 backdrop-blur-sm">
                  By Appointment
                </span>
              )}
              <span className="rounded-full border border-white/20 bg-white/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white/95 backdrop-blur-sm">
                Dept #{department.deptCode}
              </span>
            </div>
          </div>

          {/* Title & Summary */}
          <div>
            <h3 className="font-heading text-lg font-bold leading-snug text-white transition-colors group-hover:text-teal-200">
              {department.name}
            </h3>
            <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-200">
              {department.summary}
            </p>
          </div>
        </div>

        {/* Service Tags */}
        {showServices && department.services.length > 0 && (
          <div className="relative z-10 mt-4 flex flex-wrap gap-1.5 border-t border-white/15 pt-3">
            {department.services.slice(0, 2).map((service) => (
              <span
                key={service}
                className="rounded-md border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-slate-100 backdrop-blur-xs"
              >
                {service}
              </span>
            ))}
          </div>
        )}
      </Card>
    </Link>
  )
}
