import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { DepartmentCard } from '@/components/common/DepartmentCard'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Button } from '@/components/ui/button'
import { publicCatalogService } from '@/services/publicCatalogService'

export function DepartmentsPreview() {
  const departments = publicCatalogService.getDepartments().slice(0, 8)

  return (
    <section className="border-y border-slate-200 bg-[#F4F8FB] py-16">
      <div className="container-page space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Medical Departments"
            title="Clinical Specialities &amp; OPD Services"
            description="Active outpatient, diagnostic, and AYUSH departments loaded from hospital reference data."
          />
          <Button variant="outline" asChild>
            <Link to="/departments">
              View All Departments
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {departments.map((dept) => (
            <DepartmentCard key={dept.id} department={dept} />
          ))}
        </div>
      </div>
    </section>
  )
}
