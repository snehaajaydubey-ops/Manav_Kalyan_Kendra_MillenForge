import { ArrowLeft, CalendarCheck, CheckCircle2 } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { DoctorCard } from '@/components/common/DoctorCard'
import { DepartmentIcon } from '@/components/layout/DepartmentIcon'
import { EmptyState } from '@/components/shared/EmptyState'
import { PageHeader } from '@/components/shared/PageHeader'
import { VerificationNotice } from '@/components/shared/VerificationNotice'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { usePageMeta } from '@/hooks/usePageMeta'
import { publicCatalogService } from '@/services/publicCatalogService'

export function DepartmentDetailsPage() {
  const { slug = '' } = useParams()
  const department = publicCatalogService.getDepartmentBySlug(slug)
  const associatedDoctors = department
    ? publicCatalogService.getDoctorsByDepartmentSlug(department.slug)
    : []

  usePageMeta({
    title: department ? `${department.name} Department` : 'Department Not Found',
    description: department
      ? `${department.name} outpatient services and specialist details at Manav Kalyan Kendra, Dahisar East, Mumbai.`
      : 'Requested department could not be found.',
  })

  if (!department) {
    return (
      <section className="py-20 bg-white">
        <div className="container-page max-w-xl">
          <EmptyState
            title="Department Not Found"
            description="The requested department may be inactive or unavailable. Please view all active departments."
            action={
              <Button asChild>
                <Link to="/departments">Back to Departments</Link>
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
        eyebrow="Department Overview"
        title={department.name}
        description={department.summary}
        breadcrumbs={[
          { label: 'Departments', to: '/departments' },
          { label: department.name },
        ]}
      />

      <section className="py-14 bg-white">
        <div className="container-page space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Button variant="outline" size="sm" asChild>
              <Link to="/departments">
                <ArrowLeft className="h-4 w-4" />
                All Departments
              </Link>
            </Button>
            <Button asChild>
              <Link to={`/book-appointment?department=${department.slug}`}>
                <CalendarCheck className="h-4 w-4" />
                Book {department.name} Appointment
              </Link>
            </Button>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            <Card className="lg:col-span-7">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-medical-50 text-medical-600">
                    <DepartmentIcon name={department.iconName} className="h-5 w-5" />
                  </div>
                  <div>
                    <Badge variant="neutral" className="capitalize">
                      {department.category === 'ayush' ? 'AYUSH' : department.category}
                    </Badge>
                    <CardTitle className="mt-1">Available Services</CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm leading-relaxed text-[#64748B]">
                  {department.summary}
                </p>
                <ul className="space-y-2.5">
                  {department.services.map((service) => (
                    <li key={service} className="flex items-start gap-2.5 text-sm text-[#183247]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="lg:col-span-5 bg-[#F4F8FB]">
              <CardHeader>
                <CardTitle className="text-lg">OPD Scheduling Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-[#64748B]">
                <p>
                  Consultation timings, doctor availability, and approved consultation fees for{' '}
                  <strong className="text-[#183247]">{department.name}</strong> are controlled by
                  hospital management and loaded dynamically once connected to the backend database.
                </p>
                <Button className="w-full" asChild>
                  <Link to={`/book-appointment?department=${department.slug}`}>
                    Proceed to Appointment Booking
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Associated Doctors */}
          <div className="space-y-5">
            <h2 className="text-2xl font-bold text-[#183247]">
              Associated Doctors in {department.name}
            </h2>
            <VerificationNotice
              title="Backend-Managed Clinician Roster"
              message="Doctor profiles shown below are placeholders where applicable; full doctor assignments per department will load from the MySQL database in Phase 2."
            />
            {associatedDoctors.length === 0 ? (
              <EmptyState
                title={`No sample doctor profile currently linked to ${department.name}`}
                description="Verified clinicians assigned to this department will appear automatically once entered in the Hospital Admin Panel."
                action={
                  <Button variant="outline" asChild>
                    <Link to="/doctors">Browse All Doctors</Link>
                  </Button>
                }
              />
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {associatedDoctors.map((doc) => (
                  <DoctorCard key={doc.id} doctor={doc} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
