import {
  Ambulance,
  ArrowRight,
  Building2,
  CalendarCheck,
  HeartHandshake,
  ShieldCheck,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import doctorsHeroImage from '@/assets/doctors-hero.jpg'
import princeExteriorImage from '@/assets/prince-health-centre-exterior.jpg'
import trusteesHeaderBg from '@/assets/trustees-header-bg.jpg'
import { DepartmentCard } from '@/components/common/DepartmentCard'
import { DoctorCard } from '@/components/common/DoctorCard'
import { RevealOnScroll } from '@/components/shared/RevealOnScroll'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { usePageMeta } from '@/hooks/usePageMeta'
import { publicCatalogService } from '@/services/publicCatalogService'

export function HomePage() {
  usePageMeta({
    title: 'Compassionate Healthcare for Every Life',
    description:
      'Prince Health Centre, Shri K.V.O. Jain Manav Kalyan Kendra, Dahisar East, Mumbai — Accessible multispeciality outpatient care, diagnostics, and charitable healthcare since 1991.',
  })

  const departments = publicCatalogService.getDepartments()
  const featuredDepartments = departments.slice(0, 6)
  const doctors = publicCatalogService.getDoctors()
  const featuredDoctors = doctors.slice(0, 3)

  return (
    <div>
      {/* 1. Visual-First Hero Showcase */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-[#F4F8FB] via-white to-teal-50/45 py-12 sm:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-teal-100/50 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-medical-100/50 blur-3xl"
        />

        <div className="container-page relative grid items-center gap-10 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-6 animate-fade-up">
            <Badge variant="teal" className="px-3.5 py-1.5 text-xs font-semibold shadow-2xs">
              <ShieldCheck className="h-3.5 w-3.5 text-teal-700" />
              <span>Shri K.V.O. Jain Manav Kalyan Kendra &bull; Est. 1991</span>
            </Badge>

            <h1 className="text-3xl font-extrabold tracking-tight text-[#183247] sm:text-5xl lg:text-[52px] lg:leading-[1.1]">
              Compassionate Healthcare for{' '}
              <span className="text-medical-600">Every Life</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
              Prince Health Centre, Dahisar East &mdash; accessible outpatient care, diagnostics,
              and community health support.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Button size="lg" className="rounded-full px-7 shadow-sm" asChild>
                <Link to="/book-appointment">
                  <CalendarCheck className="h-5 w-5" />
                  Book Appointment
                </Link>
              </Button>
            </div>

            {/* Compact Key Stats */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="rounded-xl border border-slate-200/80 bg-white/90 px-3.5 py-3 shadow-2xs">
                <p className="text-lg font-extrabold text-medical-700 sm:text-xl">1991</p>
                <p className="text-[11px] font-medium text-[#64748B]">Charitable Trust</p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-white/90 px-3.5 py-3 shadow-2xs">
                <p className="text-lg font-extrabold text-teal-700 sm:text-xl">
                  {departments.length}+
                </p>
                <p className="text-[11px] font-medium text-[#64748B]">Clinical Units</p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-white/90 px-3.5 py-3 shadow-2xs">
                <p className="text-lg font-extrabold text-medical-700 sm:text-xl">
                  {doctors.length}+
                </p>
                <p className="text-[11px] font-medium text-[#64748B]">Doctors &amp; Specialists</p>
              </div>
            </div>
          </div>

          {/* Right Photography Collage */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-medical-200/50 via-teal-100/50 to-transparent blur-sm"
              />
              <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xl">
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={doctorsHeroImage}
                    alt="Manav Kalyan Kendra medical specialists and doctors"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="grid items-center gap-4 bg-[#183247] px-5 py-4 text-white sm:grid-cols-12">
                  <div className="sm:col-span-7 flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white">
                      <Ambulance className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-200">
                        Ambulance Helpline
                      </p>
                      <a
                        href="tel:+919892699518"
                        className="text-base font-extrabold tracking-wide text-white hover:text-teal-200 transition-colors"
                      >
                        98926 99518
                      </a>
                    </div>
                  </div>
                  <div className="sm:col-span-5 flex sm:justify-end">
                    <Link
                      to="/about"
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                    >
                      <span>About Prince Health Centre</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Departments (Visual Photo Cards) */}
      <section className="border-b border-slate-200 bg-[#F4F8FB] py-14 sm:py-16">
        <div className="container-page space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Centres of Care"
              title="Specialities & Outpatient Units"
            />
            <Button variant="outline" className="w-fit rounded-full bg-white" asChild>
              <Link to="/departments">
                View All Departments
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredDepartments.map((dept, index) => (
              <RevealOnScroll key={dept.id} delayMs={(index % 3) * 60}>
                <DepartmentCard department={dept} />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Our Doctors Preview */}
      <section className="border-b border-slate-200 bg-white py-14 sm:py-16">
        <div className="container-page space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Medical Team"
              title="Meet Our Specialists"
            />
            <Button variant="outline" className="w-fit rounded-full" asChild>
              <Link to="/doctors">
                View All Doctors
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredDoctors.map((doctor, index) => (
              <DoctorCard
                key={doctor.id}
                doctor={doctor}
                compact
                animationIndex={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Visual Highlights: Prince Health Centre & Our Trustees */}
      <section className="border-b border-slate-200 bg-[#F4F8FB] py-14 sm:py-16">
        <div className="container-page grid gap-6 md:grid-cols-2">
          <RevealOnScroll>
            <Link to="/about" className="group block h-full">
              <Card className="relative flex h-full min-h-[260px] flex-col justify-end overflow-hidden rounded-2xl border-slate-200 bg-[#183247] text-white shadow-md transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-xl">
                <img
                  src={princeExteriorImage}
                  alt="Prince Health Centre exterior in Dahisar"
                  className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0D2336]/95 via-[#133B5E]/65 to-transparent"
                />
                <div className="relative z-10 space-y-2 p-6">
                  <Badge variant="teal" className="bg-teal-600/90 text-white border-0 text-[11px]">
                    <Building2 className="h-3 w-3" />
                    Since 1991
                  </Badge>
                  <h3 className="text-xl font-bold text-white sm:text-2xl">
                    Prince Health Centre &amp; Branches
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-200">
                    Explore 20+ Services &amp; 8 Branches
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Card>
            </Link>
          </RevealOnScroll>

          <RevealOnScroll delayMs={80}>
            <Link to="/trustees" className="group block h-full">
              <Card className="relative flex h-full min-h-[260px] flex-col justify-end overflow-hidden rounded-2xl border-slate-200 bg-[#183247] text-white shadow-md transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-xl">
                <img
                  src={trusteesHeaderBg}
                  alt="Trustees and management leadership"
                  className="absolute inset-0 h-full w-full object-cover object-center opacity-85 transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0D2336]/95 via-[#133B5E]/60 to-transparent"
                />
                <div className="relative z-10 space-y-2 p-6">
                  <Badge variant="teal" className="bg-medical-600/90 text-white border-0 text-[11px]">
                    <HeartHandshake className="h-3 w-3" />
                    Trust &amp; Governance
                  </Badge>
                  <h3 className="text-xl font-bold text-white sm:text-2xl">
                    Our Trustees &amp; Social Workers
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-200">
                    Meet the Managing &amp; Donor Trustees
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Card>
            </Link>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  )
}
