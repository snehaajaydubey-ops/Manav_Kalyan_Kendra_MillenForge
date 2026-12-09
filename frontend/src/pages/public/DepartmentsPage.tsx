import { useMemo, useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  Clock,
  HeartHandshake,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { DepartmentCard } from '@/components/common/DepartmentCard'
import { EmptyState, LoadingSkeleton } from '@/components/shared/EmptyState'
import { RevealOnScroll } from '@/components/shared/RevealOnScroll'
import { SectionHeading } from '@/components/shared/SectionHeading'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/form-controls'
import { HOSPITAL_PROFILE } from '@/data/hospitalData'
import { usePageMeta } from '@/hooks/usePageMeta'
import { cn } from '@/lib/utils'
import { publicCatalogService } from '@/services/publicCatalogService'
import type { DepartmentFilterGroup, DepartmentSectionGroup } from '@/types/hospital'

const FILTER_TABS: Array<{ label: string; value: 'all' | DepartmentFilterGroup }> = [
  { label: 'All Departments', value: 'all' },
  { label: 'Medical Specialities', value: 'medical' },
  { label: 'Surgical Specialities', value: 'surgical' },
  { label: 'Diagnostic Services', value: 'diagnostics' },
  { label: 'Alternative Medicine', value: 'alternative' },
]

const SPOTLIGHT_SECTIONS: Array<{
  sectionKey: DepartmentSectionGroup
  title: string
  departmentsPreview: string
  image: string
  alt: string
  colSpanClass: string
}> = [
  {
    sectionKey: 'medical_specialities',
    title: 'Medical Specialities',
    departmentsPreview: 'Physician, Chest T.B., Diabetic, Cardiology, Skin, Paediatric...',
    image: '/assets/departments/departments-hero.jpg',
    alt: 'Doctor and nurse consulting with outpatient at Manav Kalyan Kendra',
    colSpanClass: 'lg:col-span-4',
  },
  {
    sectionKey: 'surgical_super_speciality',
    title: 'Surgical & Super-Speciality',
    departmentsPreview: 'Surgery, Neuro Surgeon, Cancer, Vascular, Plastic, Uro...',
    image: '/assets/departments/medical-speciality.jpg',
    alt: 'Specialist surgical consultation suite and diagnostic monitor',
    colSpanClass: 'lg:col-span-4',
  },
  {
    sectionKey: 'eye_ent_onco',
    title: 'Eye, ENT & Head-Neck Care',
    departmentsPreview: 'Ophthalmology, Oculoplasty, Retina, E.N.T., Speech & Audio',
    image: '/assets/departments/dental-surgical.jpg',
    alt: 'ENT and ophthalmology outpatient examination unit',
    colSpanClass: 'lg:col-span-4',
  },
  {
    sectionKey: 'orthopaedics_rehab',
    title: 'Orthopaedics, Spine & Rehabilitation',
    departmentsPreview: 'Orthopaedic, Arthroscopy, Spine, Pain, Physiotherapy',
    image: '/assets/departments/rehab-wellness.jpg',
    alt: 'Hospital physiotherapy and orthopaedic rehabilitation suite',
    colSpanClass: 'lg:col-span-3',
  },
  {
    sectionKey: 'dental_specialities',
    title: 'Dental Specialities',
    departmentsPreview: 'Dental, Root Canal, Orthodontist, Oral Surgeon, Scaling...',
    image: '/assets/departments/dental-surgical.jpg',
    alt: 'Modern dental outpatient clinic examination chair',
    colSpanClass: 'lg:col-span-3',
  },
  {
    sectionKey: 'diagnostic_services',
    title: 'Diagnostic Services',
    departmentsPreview: 'Pathology, Sonography, X-Ray Reporting, 2D Echo',
    image: '/assets/departments/diagnostic-services.jpg',
    alt: 'Pathology diagnostic laboratory with automated analyzer',
    colSpanClass: 'lg:col-span-3',
  },
  {
    sectionKey: 'alternative_wellness',
    title: 'Alternative Medicine & Wellness',
    departmentsPreview: 'Ayurveda, Homeopathy, Naturopathy, Acupressure, Dietician',
    image: '/assets/departments/ayurveda-wellness.jpg',
    alt: 'Ayurveda holistic consultation room with natural herbs',
    colSpanClass: 'lg:col-span-3',
  },
]

const SECTION_GROUPS: Array<{
  key: DepartmentSectionGroup
  title: string
  subtitle: string
}> = [
  {
    key: 'medical_specialities',
    title: 'Medical Specialities',
    subtitle:
      'Consulting physician, chest & T.B., diabetes, cardiology, gastrology, neuro physician, nephrology, psychiatry, psychology, paediatric, skin, endocrinology, and general dispensary.',
  },
  {
    key: 'eye_ent_onco',
    title: 'Eye, ENT & Head-Neck Care',
    subtitle:
      'Ophthalmology, oculoplasty, retina, E.N.T., speech & audio, and ENT oncology clinics.',
  },
  {
    key: 'surgical_super_speciality',
    title: 'Surgical & Super-Speciality',
    subtitle:
      'General surgery, neuro surgery, cancer surgery, chemo/radiation, vascular, plastic, cosmetic, and urology clinics.',
  },
  {
    key: 'orthopaedics_rehab',
    title: 'Orthopaedics, Spine & Rehabilitation',
    subtitle:
      'Orthopaedic, arthroscopy (knee & shoulder), spine specialist, paediatric orthopaedic, ortho onco, pain specialist, and physiotherapy.',
  },
  {
    key: 'dental_specialities',
    title: 'Dental Specialities',
    subtitle:
      'General dental, root canal, orthodontist, oral surgeon, scaling, periodontics, pedodontics, and prosthodontics.',
  },
  {
    key: 'diagnostic_services',
    title: 'Diagnostic Services',
    subtitle: '2D Echo, sonography, X-Ray reporting, and pathology laboratory services.',
  },
  {
    key: 'alternative_wellness',
    title: 'Alternative Medicine & Wellness',
    subtitle:
      'Naturopathy, homeopathy, acupressure, ayurveda, ayurvedic piles clinic, and dietician.',
  },
]

const WHY_CHOOSE_DEPARTMENTS = [
  {
    title: 'Coordinated Multispeciality Care',
    description:
      'Medical, surgical, diagnostic, dental, and AYUSH outpatient clinics structured together on S.V. Road, Dahisar East.',
    icon: Stethoscope,
  },
  {
    title: 'Admin-Verified Schedules & Tariffs',
    description:
      'Active departments, doctor rosters, and consultation fees are governed directly by hospital management.',
    icon: ShieldCheck,
  },
  {
    title: 'Accessible Community Healthcare',
    description:
      'Patient-friendly outpatient pathways aligned with Manav Kalyan Kendra’s charitable healthcare mission.',
    icon: HeartHandshake,
  },
  {
    title: 'Unified Digital & Reception Booking',
    description:
      'Designed so online appointments and hospital reception share one accurate scheduling system.',
    icon: CalendarCheck,
  },
]

const DEPARTMENT_PAGE_FAQS = [
  {
    id: 'dept-faq-1',
    question: 'Which departments require prior appointment?',
    answer:
      'Clinics marked "By Appointment" (such as 2D Echo, Dental Root Canal, Orthodontist, Psychiatrist, Ortho Onco, Nephrologist, Psychologist, and Dietician) require scheduled slots confirmed via the booking system or reception desk.',
  },
  {
    id: 'dept-faq-2',
    question: 'Where can I see confirmed doctor timings and consultation fees?',
    answer:
      'Doctor qualifications, OPD timings, and approved consultation fees are controlled by Hospital Administration and loaded dynamically from the database once backend integration is active.',
  },
  {
    id: 'dept-faq-3',
    question: 'How does the consultation validity / reconsultation policy work?',
    answer:
      'Published hospital FAQ material mentions an 8-day consultation validity period. Final validity rules, visit verification, and free reconsultation limits are configurable by hospital management.',
  },
  {
    id: 'dept-faq-4',
    question: 'Can I book an appointment directly from a department card?',
    answer:
      'Yes. Clicking Book Appointment on any department card pre-selects that department in the appointment booking entry point.',
  },
]

export function DepartmentsPage() {
  usePageMeta({
    title: 'Our Medical Departments',
    description:
      'Explore all 53 medical specialities, surgical clinics, dental units, diagnostics, and wellness departments at Manav Kalyan Kendra, Dahisar East, Mumbai.',
  })

  const departments = publicCatalogService.getDepartments()
  const [selectedFilter, setSelectedFilter] = useState<'all' | DepartmentFilterGroup>('all')
  const [query, setQuery] = useState('')
  const [isLoading] = useState(false)

  const filterCounts = useMemo(() => {
    const counts: Record<'all' | DepartmentFilterGroup, number> = {
      all: departments.length,
      medical: 0,
      surgical: 0,
      diagnostics: 0,
      alternative: 0,
    }
    for (const dept of departments) {
      counts[dept.filterGroup] += 1
    }
    return counts
  }, [departments])

  const filteredDepartments = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return departments.filter((dept) => {
      const matchesFilter =
        selectedFilter === 'all' || dept.filterGroup === selectedFilter
      const matchesQuery =
        normalized.length === 0 ||
        dept.name.toLowerCase().includes(normalized) ||
        dept.deptCode.toLowerCase().includes(normalized) ||
        dept.summary.toLowerCase().includes(normalized) ||
        dept.services.some((s) => s.toLowerCase().includes(normalized)) ||
        dept.conditionsAddressed.some((c) => c.toLowerCase().includes(normalized))
      return matchesFilter && matchesQuery
    })
  }, [departments, selectedFilter, query])

  const showGroupedLayout = selectedFilter === 'all' && query.trim().length === 0
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(HOSPITAL_PROFILE.mapsQuery)}`

  return (
    <div>
      {/* 1. High-Contrast Deep Medical-Navy Editorial Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#183247] via-[#145A8D] to-[#0E4A75] py-14 text-white sm:py-18 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-teal-600/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-sky-300/10 blur-3xl"
        />

        <div className="container-page relative grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-6">
            <nav
              aria-label="Breadcrumb"
              className="animate-fade-up flex items-center gap-1.5 text-xs font-medium text-slate-300"
            >
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
              <span className="font-semibold text-white">Departments</span>
            </nav>

            <div className="animate-fade-up" style={{ animationDelay: '70ms' }}>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-teal-100 backdrop-blur-sm">
                Manav Kalyan Kendra &bull; Clinical Directory
              </span>
            </div>

            <h1
              className="animate-fade-up text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[46px] lg:leading-[1.12]"
              style={{ animationDelay: '130ms' }}
            >
              Our Medical Departments
            </h1>

            <p
              className="animate-fade-up max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg"
              style={{ animationDelay: '190ms' }}
            >
              Explore our medical specialities and healthcare services, delivered with a
              commitment to compassionate and accessible care.
            </p>

            <div
              className="animate-fade-up flex flex-wrap items-center gap-3.5 pt-1"
              style={{ animationDelay: '250ms' }}
            >
              <Button
                variant="secondary"
                size="lg"
                className="rounded-full px-7 shadow-lg shadow-black/15 transition-transform duration-200 hover:-translate-y-0.5"
                asChild
              >
                <Link to="/book-appointment">
                  <CalendarCheck className="h-4 w-4" />
                  Book Appointment
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-full border-white/30 bg-white/10 px-7 text-white hover:bg-white/20 hover:text-white transition-transform duration-200 hover:-translate-y-0.5"
                asChild
              >
                <a href="#departments-directory">
                  Explore Departments
                  <ArrowDown className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 animate-fade-up" style={{ animationDelay: '170ms' }}>
            <div className="relative">
              <div className="group overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-2 shadow-2xl backdrop-blur-xs">
                <img
                  src="/assets/departments/departments-hero.jpg"
                  alt="Indian doctor and clinical nurse consulting warmly with an outpatient"
                  className="aspect-[16/10] w-full rounded-2xl object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              <div className="animate-float-slow mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-5 sm:max-w-xs rounded-2xl border border-slate-200 bg-white p-4 text-[#183247] shadow-xl">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                    <Stethoscope className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-teal-700">
                      Dahisar East OPD Wing
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#64748B]">
                      Multispeciality, Surgical, Dental, Diagnostics &amp; AYUSH Care
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Flagship Photo Spotlight Grid (shown on default All Departments view) */}
      {showGroupedLayout && (
        <section className="border-b border-slate-200 bg-white py-14">
          <div className="container-page space-y-8">
            <RevealOnScroll>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <SectionHeading
                  eyebrow="Clinical Wings"
                  title="Centres of Care at a Glance"
                  description="Explore key outpatient, surgical, diagnostic, dental, rehabilitation, and holistic wings."
                />
                <a
                  href="#departments-directory"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-medical-600 hover:text-medical-700"
                >
                  <span>Browse All Specialities</span>
                  <ArrowDown className="h-4 w-4" />
                </a>
              </div>
            </RevealOnScroll>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
              {SPOTLIGHT_SECTIONS.map((clinic, idx) => {
                const sectionCount = departments.filter(
                  (d) => d.sectionGroup === clinic.sectionKey,
                ).length
                return (
                  <RevealOnScroll
                    key={clinic.sectionKey}
                    delayMs={(idx % 4) * 60}
                    className={clinic.colSpanClass}
                  >
                    <a
                      href={`#section-${clinic.sectionKey}`}
                      onClick={(e) => {
                        const el = document.getElementById(`section-${clinic.sectionKey}`)
                        if (el) {
                          e.preventDefault()
                          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
                        }
                      }}
                      className="group relative block h-56 overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                      <img
                        src={clinic.image}
                        alt={clinic.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#183247]/95 via-[#183247]/45 to-transparent"
                      />
                      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white">
                        <span className="inline-block rounded-full bg-teal-600/95 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                          {sectionCount} Department{sectionCount === 1 ? '' : 's'}
                        </span>
                        <div className="mt-2 flex items-end justify-between gap-2">
                          <div>
                            <p className="font-heading text-base font-bold leading-snug text-white">
                              {clinic.title}
                            </p>
                            <p className="mt-0.5 line-clamp-1 text-xs text-slate-200">
                              {clinic.departmentsPreview}
                            </p>
                          </div>
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition-all duration-200 group-hover:bg-white group-hover:text-[#183247]">
                            <ArrowDown className="h-4 w-4" />
                          </span>
                        </div>
                      </div>
                    </a>
                  </RevealOnScroll>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* 3. Search, Filter Tabs & Sleek Directory Grid */}
      <section id="departments-directory" className="bg-[#F4F8FB] py-14 sm:py-16">
        <div className="container-page space-y-10">
          {/* Search & Filter Card */}
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="relative w-full md:max-w-md">
                <Search className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#64748B]" />
                <Input
                  aria-label="Search departments or medical specialities"
                  placeholder="Search departments or medical specialities..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="bg-[#F4F8FB] pl-10"
                />
              </div>

              {(selectedFilter !== 'all' || query.trim().length > 0) && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setQuery('')
                    setSelectedFilter('all')
                  }}
                >
                  Clear Filters
                </Button>
              )}
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Department filter tabs"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = selectedFilter === tab.value
                return (
                  <button
                    key={tab.value}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedFilter(tab.value)}
                    className={cn(
                      'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 cursor-pointer',
                      isActive
                        ? 'border-medical-600 bg-medical-600 text-white shadow-md shadow-medical-600/20'
                        : 'border-slate-200 bg-[#F4F8FB] text-[#183247] hover:-translate-y-0.5 hover:border-medical-500 hover:bg-white hover:text-medical-600',
                    )}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={cn(
                        'rounded-full px-2 py-0.5 text-[11px] font-semibold',
                        isActive ? 'bg-white/20 text-white' : 'bg-white text-[#64748B]',
                      )}
                    >
                      {filterCounts[tab.value]}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Results */}
          {isLoading ? (
            <LoadingSkeleton rows={4} />
          ) : filteredDepartments.length === 0 ? (
            <EmptyState
              title="No matching departments found"
              description="No departments matched your current search or category filter. Try resetting filters or searching another speciality."
              action={
                <Button
                  variant="outline"
                  onClick={() => {
                    setQuery('')
                    setSelectedFilter('all')
                  }}
                >
                  Reset Search &amp; Filters
                </Button>
              }
            />
          ) : showGroupedLayout ? (
            <div key="grouped-all" className="animate-fade-in space-y-14">
              {SECTION_GROUPS.map((group) => {
                const groupDepts = filteredDepartments.filter(
                  (dept) => dept.sectionGroup === group.key,
                )
                if (groupDepts.length === 0) return null

                return (
                  <div
                    key={group.key}
                    id={`section-${group.key}`}
                    className="scroll-mt-32 space-y-5"
                  >
                    <RevealOnScroll>
                      <div className="flex flex-col gap-1 border-b border-slate-200/90 pb-3 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                          <h2 className="text-xl font-bold text-[#183247] sm:text-2xl">
                            {group.title}
                          </h2>
                          <p className="mt-1 text-sm text-[#64748B]">{group.subtitle}</p>
                        </div>
                        <Badge variant="medical" className="w-fit bg-white">
                          {groupDepts.length} Department{groupDepts.length === 1 ? '' : 's'}
                        </Badge>
                      </div>
                    </RevealOnScroll>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {groupDepts.map((dept, index) => (
                        <RevealOnScroll key={dept.id} delayMs={(index % 3) * 50}>
                          <DepartmentCard department={dept} showServices />
                        </RevealOnScroll>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div
              key={`${selectedFilter}-${query}`}
              className="animate-fade-in grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredDepartments.map((dept, index) => (
                <RevealOnScroll key={dept.id} delayMs={(index % 3) * 50}>
                  <DepartmentCard department={dept} showServices />
                </RevealOnScroll>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Why Choose Our Departments? */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="container-page space-y-10">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="Hospital Care Standards"
              title="Why Choose Our Departments?"
              description="Structured clinical specialities designed around patient accessibility, clarity, and ethical hospital governance."
              align="center"
            />
          </RevealOnScroll>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_DEPARTMENTS.map((item, idx) => {
              const Icon = item.icon
              return (
                <RevealOnScroll key={item.title} delayMs={idx * 70}>
                  <Card className="h-full bg-[#F4F8FB]/70 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md">
                    <CardHeader className="pb-2">
                      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-medical-600 text-white shadow-xs">
                        <Icon className="h-5 w-5" />
                      </div>
                      <CardTitle className="text-base">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm leading-relaxed text-[#64748B]">
                      {item.description}
                    </CardContent>
                  </Card>
                </RevealOnScroll>
              )
            })}
          </div>
        </div>
      </section>

      {/* 5. Patient Information & FAQs */}
      <section className="border-t border-slate-200 bg-[#F4F8FB] py-16">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <RevealOnScroll className="lg:col-span-5 space-y-5">
            <SectionHeading
              eyebrow="Patient Information"
              title="Before Your OPD Visit"
              description="Helpful guidelines when preparing for an outpatient consultation or diagnostic visit."
            />

            <Card className="bg-white">
              <CardContent className="pt-6 space-y-4 text-sm text-[#183247]">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  <p>
                    Carry previous prescriptions, diagnostic reports, and active medication lists.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-medical-600" />
                  <p>{HOSPITAL_PROFILE.opdHoursLabel}</p>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  <p className="text-xs text-[#64748B]">
                    Reconsultation validity (currently referenced as 8 days in published FAQ
                    material) is subject to hospital management confirmation and staff-verified visit
                    status.
                  </p>
                </div>
              </CardContent>
            </Card>
          </RevealOnScroll>

          <RevealOnScroll delayMs={100} className="lg:col-span-7 space-y-5">
            <SectionHeading
              eyebrow="Department FAQs"
              title="Frequently Asked Questions"
              description="Common questions about our departments, doctor schedules, and appointment booking."
            />

            <Accordion type="single" collapsible className="space-y-3">
              {DEPARTMENT_PAGE_FAQS.map((faq) => (
                <AccordionItem key={faq.id} value={faq.id}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </RevealOnScroll>
        </div>
      </section>

      {/* 6. Appointment Booking CTA + Contact Section */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="container-page space-y-8">
          <RevealOnScroll>
            <div className="rounded-3xl bg-gradient-to-r from-[#183247] via-[#145A8D] to-[#114E7A] px-6 py-9 text-white shadow-lg sm:px-10">
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl space-y-1.5">
                  <h2 className="text-2xl font-bold text-white">
                    Ready to Schedule Your Consultation?
                  </h2>
                  <p className="text-sm text-slate-200">
                    Select a department and doctor through our appointment booking entry point or
                    browse the full doctor directory.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button
                    variant="secondary"
                    size="lg"
                    className="rounded-full transition-transform duration-200 hover:-translate-y-0.5"
                    asChild
                  >
                    <Link to="/book-appointment">
                      <CalendarCheck className="h-4 w-4" />
                      Book Appointment
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="rounded-full border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white transition-transform duration-200 hover:-translate-y-0.5"
                    asChild
                  >
                    <Link to="/doctors">
                      View Our Doctors
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={80}>
            <Card className="bg-[#F4F8FB]">
              <CardContent className="pt-6 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="space-y-2 text-sm text-[#64748B]">
                  <h3 className="text-lg font-bold text-[#183247]">
                    Hospital Contact &amp; Location
                  </h3>
                  <p className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-medical-600" />
                    <span>
                      {HOSPITAL_PROFILE.name}, {HOSPITAL_PROFILE.addressLine},{' '}
                      {HOSPITAL_PROFILE.city}, {HOSPITAL_PROFILE.state},{' '}
                      {HOSPITAL_PROFILE.country}
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="h-4 w-4 shrink-0 text-medical-600" />
                    <span>{HOSPITAL_PROFILE.phoneLabel}</span>
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 shrink-0">
                  <Button variant="outline" className="bg-white" asChild>
                    <a href={directionsUrl} target="_blank" rel="noopener noreferrer">
                      Get Directions
                    </a>
                  </Button>
                  <Button asChild>
                    <Link to="/contact">Contact Us</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  )
}
