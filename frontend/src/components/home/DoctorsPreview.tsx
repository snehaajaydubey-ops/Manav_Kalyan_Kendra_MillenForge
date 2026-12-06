import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { DoctorCard } from '@/components/common/DoctorCard'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { VerificationNotice } from '@/components/shared/VerificationNotice'
import { Button } from '@/components/ui/button'
import { publicCatalogService } from '@/services/publicCatalogService'

export function DoctorsPreview() {
  const doctors = publicCatalogService.getDoctors().slice(0, 3)

  return (
    <section className="border-y border-slate-200 bg-[#F4F8FB] py-16">
      <div className="container-page space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Our Doctors"
            title="Medical Team Preview"
            description="Browse specialist profiles across departments. Verified doctor details, schedules, and fees are managed dynamically via the Hospital Admin Panel."
          />
          <Button variant="outline" asChild>
            <Link to="/doctors">
              View All Doctors
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <VerificationNotice
          title="Development Placeholders"
          message="Doctor cards below use clearly labelled placeholder records until verified clinician details, timings, and tariffs are connected from the Laravel backend."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      </div>
    </section>
  )
}
