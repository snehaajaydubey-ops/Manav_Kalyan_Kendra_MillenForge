import { ArrowLeft, CalendarCheck, Stethoscope } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { EmptyState } from '@/components/shared/EmptyState'
import { PageHeader } from '@/components/shared/PageHeader'
import { VerificationNotice } from '@/components/shared/VerificationNotice'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { usePageMeta } from '@/hooks/usePageMeta'
import { publicCatalogService } from '@/services/publicCatalogService'

export function DoctorDetailsPage() {
  const { slug = '' } = useParams()
  const doctor = publicCatalogService.getDoctorBySlug(slug)

  usePageMeta({
    title: doctor ? doctor.name : 'Doctor Profile Not Found',
    description: doctor
      ? `${doctor.name} (${doctor.departmentName}) profile at Manav Kalyan Kendra, Dahisar East, Mumbai.`
      : 'Requested doctor profile could not be found.',
  })

  if (!doctor) {
    return (
      <section className="py-20 bg-white">
        <div className="container-page max-w-xl">
          <EmptyState
            title="Doctor Profile Not Found"
            description="The requested doctor profile is unavailable or inactive. Please view our full doctor directory."
            action={
              <Button asChild>
                <Link to="/doctors">Back to Our Doctors</Link>
              </Button>
            }
          />
        </div>
      </section>
    )
  }

  return (
    <div>
      <PageHeader
        eyebrow={doctor.departmentName}
        title={doctor.name}
        description={doctor.specialisation}
        breadcrumbs={[
          { label: 'Our Doctors', to: '/doctors' },
          { label: doctor.name },
        ]}
      />

      <section className="py-14 bg-white">
        <div className="container-page max-w-4xl space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Button variant="outline" size="sm" asChild>
              <Link to="/doctors">
                <ArrowLeft className="h-4 w-4" />
                Back to Directory
              </Link>
            </Button>
            <Button asChild>
              <Link
                to={`/book-appointment?department=${doctor.departmentSlug}&doctor=${doctor.slug}`}
              >
                <CalendarCheck className="h-4 w-4" />
                Book Appointment
              </Link>
            </Button>
          </div>

          {doctor.isPlaceholder && (
            <VerificationNotice
              title="Placeholder Profile Notice"
              message="This is a development placeholder record. Verified clinician name, qualification, registration number, consultation fee, and OPD schedule will be populated from the Hospital Admin Panel."
            />
          )}

          <Card>
            <CardHeader>
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-[#F4F8FB] text-medical-600">
                  <Stethoscope className="h-10 w-10" />
                </div>
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={doctor.isPlaceholder ? 'verification' : 'medical'}>
                      {doctor.isPlaceholder ? 'Placeholder Record' : 'OPD Consultant'}
                    </Badge>
                    <span className="text-xs font-mono text-[#64748B]">
                      {doctor.doctorCode}
                    </span>
                  </div>
                  <CardTitle className="text-2xl">{doctor.name}</CardTitle>
                  <p className="text-sm font-medium text-medical-600">
                    {doctor.departmentName} &bull; {doctor.specialisation}
                  </p>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              <p className="text-sm leading-relaxed text-[#64748B]">{doctor.biography}</p>

              <div className="grid gap-4 rounded-xl border border-slate-200 bg-[#F4F8FB] p-5 sm:grid-cols-2 text-sm">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                    Qualification
                  </p>
                  <p className="mt-1 font-medium text-[#183247]">{doctor.qualification}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                    Experience
                  </p>
                  <p className="mt-1 font-medium text-[#183247]">{doctor.experienceLabel}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                    Registration Details
                  </p>
                  <p className="mt-1 font-medium text-[#183247]">{doctor.registrationLabel}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                    Consultation Fee
                  </p>
                  <p className="mt-1 font-medium text-[#183247]">{doctor.feeLabel}</p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                    Available Days &amp; OPD Schedule
                  </p>
                  <p className="mt-1 font-medium text-[#183247]">{doctor.availabilityLabel}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
