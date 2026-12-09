import {
  ArrowLeft,
  Award,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  Clock,
  IndianRupee,
  Stethoscope,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { DepartmentCard } from '@/components/common/DepartmentCard'
import { DoctorCard } from '@/components/common/DoctorCard'
import { DepartmentIcon } from '@/components/layout/DepartmentIcon'
import { EmptyState } from '@/components/shared/EmptyState'
import { RevealOnScroll } from '@/components/shared/RevealOnScroll'
import { VerificationNotice } from '@/components/shared/VerificationNotice'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { usePageMeta } from '@/hooks/usePageMeta'
import { publicCatalogService } from '@/services/publicCatalogService'

const DEDICATED_ROOM_PHOTO_CODES = new Set(['01', '04', '21', '46', '47', '49'])

export function DepartmentDetailsPage() {
  const { slug = '' } = useParams()
  const department = publicCatalogService.getDepartmentBySlug(slug)
  const associatedDoctors = department
    ? publicCatalogService.getDoctorsByDepartmentSlug(department.slug)
    : []
  const relatedDepartments = department
    ? publicCatalogService.getRelatedDepartments(department.slug, 3)
    : []

  usePageMeta({
    title: department ? `${department.name} Department` : 'Department Not Found',
    description: department
      ? `${department.name} outpatient services, conditions addressed, doctors, OPD schedule, and FAQs at Manav Kalyan Kendra, Dahisar East, Mumbai.`
      : 'Requested department could not be found.',
  })

  if (!department) {
    return (
      <section className="py-20 bg-white">
        <div className="container-page max-w-xl">
          <EmptyState
            title="Department Not Found"
            description="The requested department may be inactive or unavailable. Please browse all active departments."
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
      {/* 1. Breadcrumb & 2. Department Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-[#F4F8FB] py-12 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-medical-200/35 blur-3xl"
        />

        <div className="container-page relative grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            <nav
              aria-label="Breadcrumb"
              className="animate-fade-up flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#64748B]"
            >
              <Link to="/" className="hover:text-medical-600 transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
              <Link to="/departments" className="hover:text-medical-600 transition-colors">
                Departments
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
              <span className="font-semibold text-[#183247]">{department.name}</span>
            </nav>

            <div
              className="animate-fade-up flex flex-wrap items-center gap-3"
              style={{ animationDelay: '70ms' }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-medical-600 text-white shadow-sm">
                <DepartmentIcon name={department.iconName} className="h-6 w-6" />
              </div>
              <Badge variant="teal" className="capitalize px-3 py-1">
                Dept #{department.deptCode} &bull;{' '}
                {department.category === 'ayush' ? 'AYUSH' : department.category} Department
              </Badge>
              {department.appointmentOnly && (
                <Badge variant="verification" className="px-3 py-1">
                  By Appointment
                </Badge>
              )}
            </div>

            <h1
              className="animate-fade-up text-3xl font-extrabold tracking-tight text-[#183247] sm:text-4xl lg:text-[42px]"
              style={{ animationDelay: '130ms' }}
            >
              {department.name}
            </h1>

            {/* 3. Department Introduction */}
            <p
              className="animate-fade-up max-w-2xl text-base leading-relaxed text-[#64748B] sm:text-lg"
              style={{ animationDelay: '190ms' }}
            >
              {department.summary}
            </p>

            <div
              className="animate-fade-up flex flex-wrap items-center gap-3 pt-1"
              style={{ animationDelay: '250ms' }}
            >
              <Button
                size="lg"
                className="rounded-full px-6 shadow-md shadow-medical-600/20 transition-transform duration-200 hover:-translate-y-0.5"
                asChild
              >
                <Link to={`/book-appointment?department=${department.slug}`}>
                  <CalendarCheck className="h-4 w-4" />
                  Book Appointment
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-full bg-white px-6 transition-transform duration-200 hover:-translate-y-0.5"
                asChild
              >
                <Link to="/departments">
                  <ArrowLeft className="h-4 w-4" />
                  All Departments
                </Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 animate-fade-up" style={{ animationDelay: '160ms' }}>
            {DEDICATED_ROOM_PHOTO_CODES.has(department.deptCode) ? (
              <div className="group relative overflow-hidden rounded-3xl border-4 border-white bg-white shadow-xl">
                <img
                  src={
                    department.deptCode === '01'
                      ? '/assets/departments/departments-hero.jpg'
                      : department.imageUrl
                  }
                  alt={department.imageAlt}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#183247]/45 via-transparent to-transparent"
                />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs font-medium text-white">
                  <span>Manav Kalyan Kendra &bull; Dahisar East</span>
                  <span className="rounded-full bg-white/20 px-2.5 py-0.5 backdrop-blur-sm">
                    OPD Unit #{department.deptCode}
                  </span>
                </div>
              </div>
            ) : (
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-medical-100/60"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-8 -bottom-8 h-32 w-32 rounded-full bg-teal-50"
                />
                <div className="relative z-10 flex flex-col items-center justify-center py-6 text-center space-y-4">
                  <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-[#EFF6FC] to-white text-medical-600 shadow-md ring-1 ring-medical-100">
                    <DepartmentIcon name={department.iconName} className="h-12 w-12" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-teal-600">
                      OPD Unit #{department.deptCode}
                    </p>
                    <p className="mt-1 text-lg font-bold text-[#183247]">{department.name}</p>
                    <p className="mt-1 text-xs text-[#64748B]">
                      Manav Kalyan Kendra &bull; Dahisar East, Mumbai
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="container-page space-y-12">
          <VerificationNotice
            title="Verified Clinical Scope"
            message="Services, conditions, doctor credentials, OPD timings, and consultation fees are maintained by Manav Kalyan Kendra administration and are never hardcoded or invented."
          />

          {/* 4. Overview & 5. Conditions and Concerns Addressed & 6. Services Offered */}
          <div className="grid gap-8 lg:grid-cols-12">
            <RevealOnScroll className="lg:col-span-7 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Department Overview</CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-relaxed text-[#64748B]">
                  {department.overview}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">
                    Conditions &amp; Concerns Addressed
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {department.conditionsAddressed.map((condition) => (
                      <li
                        key={condition}
                        className="flex items-start gap-2.5 text-sm text-[#183247]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-medical-600" />
                        <span>{condition}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </RevealOnScroll>

            <RevealOnScroll delayMs={100} className="lg:col-span-5 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Services Offered</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2.5">
                    {department.services.map((service) => (
                      <li
                        key={service}
                        className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-[#F4F8FB] px-4 py-3 text-sm font-medium text-[#183247] transition-colors hover:border-medical-200"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                        <span>{service}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </RevealOnScroll>
          </div>

          {/* 8. Doctor Qualifications, 9. Verified OPD Schedules, 10. Consultation Fees */}
          <div className="grid gap-6 md:grid-cols-3">
            <RevealOnScroll delayMs={0}>
              <Card className="h-full bg-[#F4F8FB] transition-transform duration-300 hover:-translate-y-1">
                <CardHeader className="pb-2">
                  <Award className="mb-2 h-5 w-5 text-medical-600" />
                  <CardTitle className="text-base">Doctor Qualifications</CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-relaxed text-[#64748B]">
                  {associatedDoctors.length > 0
                    ? 'Medical qualifications and council registration numbers are displayed from verified Admin clinician records once synced.'
                    : 'Verified specialist qualifications and Medical Council registration details will be displayed once clinicians are assigned in Admin.'}
                </CardContent>
              </Card>
            </RevealOnScroll>

            <RevealOnScroll delayMs={80}>
              <Card className="h-full bg-[#F4F8FB] transition-transform duration-300 hover:-translate-y-1">
                <CardHeader className="pb-2">
                  <Clock className="mb-2 h-5 w-5 text-teal-600" />
                  <CardTitle className="text-base">Verified OPD Schedules</CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-relaxed text-[#64748B]">
                  OPD days, time slots, and doctor leave dates are controlled by Hospital
                  Administration and loaded dynamically from the live database.
                </CardContent>
              </Card>
            </RevealOnScroll>

            <RevealOnScroll delayMs={160}>
              <Card className="h-full bg-[#F4F8FB] transition-transform duration-300 hover:-translate-y-1">
                <CardHeader className="pb-2">
                  <IndianRupee className="mb-2 h-5 w-5 text-medical-600" />
                  <CardTitle className="text-base">Consultation Fees</CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-relaxed text-[#64748B]">
                  Consultation tariffs and eligible reconsultation rules are configured exclusively
                  by hospital management in the Admin Panel and never hardcoded.
                </CardContent>
              </Card>
            </RevealOnScroll>
          </div>

          {/* 7. Associated Doctors */}
          <RevealOnScroll className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl font-bold text-[#183247]">
                  Associated Doctors in {department.name}
                </h2>
                <p className="mt-1 text-sm text-[#64748B]">
                  Active clinicians connected to this department via the doctor catalog service.
                </p>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link to={`/doctors?department=${department.slug}`}>
                  <Stethoscope className="h-4 w-4" />
                  Filter in Doctor Directory
                </Link>
              </Button>
            </div>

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
          </RevealOnScroll>

          {/* 11. Department FAQs */}
          <RevealOnScroll className="space-y-4">
            <h2 className="text-2xl font-bold text-[#183247]">
              {department.name} — Frequently Asked Questions
            </h2>
            <Accordion type="single" collapsible className="space-y-3">
              {department.faqs.map((faq, index) => (
                <AccordionItem key={faq.question} value={`faq-${index}`}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </RevealOnScroll>

          {/* 12. Related Departments */}
          <RevealOnScroll className="space-y-5 border-t border-slate-200 pt-10">
            <h2 className="text-2xl font-bold text-[#183247]">Related Departments</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedDepartments.map((rel) => (
                <DepartmentCard key={rel.id} department={rel} />
              ))}
            </div>
          </RevealOnScroll>

          {/* 13. Appointment Booking CTA */}
          <RevealOnScroll>
            <div className="rounded-2xl bg-medical-600 px-6 py-8 text-white shadow-md sm:px-10">
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl space-y-1.5">
                  <h2 className="text-2xl font-bold text-white">
                    Book an Appointment in {department.name}
                  </h2>
                  <p className="text-sm text-medical-100">
                    Continue to the appointment booking entry point with {department.name}{' '}
                    pre-selected.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button variant="secondary" size="lg" asChild>
                    <Link to={`/book-appointment?department=${department.slug}`}>
                      <CalendarCheck className="h-4 w-4" />
                      Book Appointment
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                    asChild
                  >
                    <Link to="/contact">Contact Reception</Link>
                  </Button>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  )
}
