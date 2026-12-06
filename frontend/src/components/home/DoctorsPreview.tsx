import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { DoctorCard } from '@/components/common/DoctorCard'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Button } from '@/components/ui/button'
import { publicCatalogService } from '@/services/publicCatalogService'

export function DoctorsPreview() {
  const doctors = publicCatalogService.getDoctors().slice(0, 3)

  return (
    <section className="relative overflow-hidden border-y border-slate-200 bg-gradient-to-b from-[#F4F8FB] to-white py-20">
      <div className="container-page space-y-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-3">
            <SectionHeading
              eyebrow="Our Doctors"
              title="Meet Our OPD Specialists"
              description="Browse specialist doctors, qualifications, and OPD timings at Manav Kalyan Kendra (Prince Health Centre), Dahisar East."
              className="[&_h2]:text-3xl [&_h2]:sm:text-4xl [&_p]:text-base [&_p]:sm:text-lg"
            />
          </div>
          <Button
            variant="outline"
            size="lg"
            className="rounded-full transition-transform duration-200 hover:scale-[1.02]"
            asChild
          >
            <Link to="/doctors">
              View All Doctors
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {doctors.map((doctor, index) => (
            <DoctorCard key={doctor.id} doctor={doctor} animationIndex={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
