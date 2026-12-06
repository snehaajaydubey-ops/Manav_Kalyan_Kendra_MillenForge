import { ArrowRight, CalendarCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { DepartmentIcon } from '@/components/layout/DepartmentIcon'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import type { Department } from '@/types/hospital'

interface DepartmentCardProps {
  department: Department
  showServices?: boolean
}

export function DepartmentCard({ department, showServices = false }: DepartmentCardProps) {
  return (
    <Card className="flex flex-col justify-between hover:border-medical-200 hover:shadow-md">
      <CardHeader>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-medical-50 text-medical-600">
            <DepartmentIcon name={department.iconName} className="h-5 w-5" />
          </div>
          <Badge variant="neutral" className="capitalize">
            {department.category === 'ayush' ? 'AYUSH' : department.category}
          </Badge>
        </div>
        <CardTitle className="text-base">{department.name}</CardTitle>
        <CardDescription>{department.summary}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {showServices && department.services.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {department.services.map((service) => (
              <span
                key={service}
                className="rounded-md bg-surface-50 px-2.5 py-1 text-xs font-medium text-[#183247] border border-slate-200/70"
              >
                {service}
              </span>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
          <Link
            to={`/departments/${department.slug}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-medical-600 hover:text-medical-700"
          >
            <span>View Details</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Button size="sm" variant="soft" asChild>
            <Link to={`/book-appointment?department=${department.slug}`}>
              <CalendarCheck className="h-3.5 w-3.5" />
              Book Appointment
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
