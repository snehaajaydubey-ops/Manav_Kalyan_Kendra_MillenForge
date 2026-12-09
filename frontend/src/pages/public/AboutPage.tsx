import { useMemo, useState } from 'react'
import {
  Activity,
  Apple,
  ArrowRight,
  Baby,
  Bone,
  Brain,
  Building2,
  ChevronRight,
  Droplets,
  Ear,
  Eye,
  FlaskConical,
  HandHeart,
  HeartHandshake,
  HeartPulse,
  Leaf,
  MapPin,
  Phone,
  Pill,
  ScanLine,
  Smile,
  Sparkles,
  Sprout,
  Stethoscope,
  Tent,
  UserCheck,
  type LucideIcon,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import princeExteriorImage from '@/assets/prince-health-centre-exterior.jpg'
import serviceAcupressureImage from '@/assets/services/service-acupressure.jpg'
import serviceCharitableImage from '@/assets/services/service-charitable.jpg'
import serviceDermatologyImage from '@/assets/services/service-dermatology.jpg'
import serviceDieteticsImage from '@/assets/services/service-dietetics.jpg'
import serviceHealthCampsImage from '@/assets/services/service-health-camps.jpg'
import serviceImagingImage from '@/assets/services/service-imaging.jpg'
import serviceMentalHealthImage from '@/assets/services/service-mental-health.jpg'
import serviceOphthalmologyImage from '@/assets/services/service-ophthalmology.jpg'
import serviceOrthopaedicImage from '@/assets/services/service-orthopaedic.jpg'
import servicePharmacyImage from '@/assets/services/service-pharmacy.jpg'
import serviceWomenChildImage from '@/assets/services/service-women-child.jpg'
import { RevealOnScroll } from '@/components/shared/RevealOnScroll'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { usePageMeta } from '@/hooks/usePageMeta'

type ServiceCategory = 'medical' | 'diagnostics' | 'ayush' | 'community'

interface ServiceItem {
  name: string
  category: ServiceCategory
  categoryLabel: string
  summary: string
  image: string
  icon: LucideIcon
}

const SERVICE_FILTERS: Array<{ key: 'all' | ServiceCategory; label: string }> = [
  { key: 'all', label: 'All Services' },
  { key: 'medical', label: 'Medical & Surgical' },
  { key: 'diagnostics', label: 'Diagnostics & Pharmacy' },
  { key: 'ayush', label: 'AYUSH & Wellness' },
  { key: 'community', label: 'Community & Charitable' },
]

const SERVICES: ServiceItem[] = [
  {
    name: 'Family and Internal Medicine',
    category: 'medical',
    categoryLabel: 'Medical Care',
    summary: 'Primary outpatient consultations for acute illnesses, fever, and chronic health care.',
    image: '/assets/departments/departments-hero.jpg',
    icon: Stethoscope,
  },
  {
    name: 'Women & Child Health',
    category: 'medical',
    categoryLabel: 'Medical Care',
    summary: 'Dedicated gynaecological, maternal, and paediatric outpatient care for families.',
    image: serviceWomenChildImage,
    icon: Baby,
  },
  {
    name: 'Mental Health',
    category: 'medical',
    categoryLabel: 'Medical Care',
    summary: 'Confidential psychiatric consultations and compassionate psychological counselling.',
    image: serviceMentalHealthImage,
    icon: Brain,
  },
  {
    name: 'Otolaryngology (Ear, Nose & Throat)',
    category: 'medical',
    categoryLabel: 'Medical Care',
    summary: 'Specialist ENT evaluation and treatment for ear, nose, throat, and sinus care.',
    image: '/assets/departments/medical-speciality.jpg',
    icon: Ear,
  },
  {
    name: 'Physiotherapy & Pain Management Services',
    category: 'medical',
    categoryLabel: 'Rehab & Pain',
    summary: 'Guided physical rehabilitation, mobility recovery, and non-surgical pain relief.',
    image: '/assets/departments/rehab-wellness.jpg',
    icon: Activity,
  },
  {
    name: 'Orthopaedic',
    category: 'medical',
    categoryLabel: 'Surgical & Bone',
    summary: 'Specialist evaluation and treatment for bone, joint, fracture, and spine care.',
    image: serviceOrthopaedicImage,
    icon: Bone,
  },
  {
    name: 'Dental Services',
    category: 'medical',
    categoryLabel: 'Dental Care',
    summary: 'Comprehensive oral check-ups, restorative treatments, and preventive dental care.',
    image: '/assets/departments/dental-surgical.jpg',
    icon: Smile,
  },
  {
    name: 'Dermatology',
    category: 'medical',
    categoryLabel: 'Medical Care',
    summary: 'Clinical diagnosis and care for skin, hair, and nail conditions across all ages.',
    image: serviceDermatologyImage,
    icon: Sparkles,
  },
  {
    name: 'Ophthalmology',
    category: 'medical',
    categoryLabel: 'Eye Care',
    summary: 'Comprehensive eye examinations, vision screening, retina, and cataract care.',
    image: serviceOphthalmologyImage,
    icon: Eye,
  },
  {
    name: 'Dietetics',
    category: 'ayush',
    categoryLabel: 'Nutrition',
    summary: 'Personalised dietary guidance for diabetes, weight, and preventive wellness.',
    image: serviceDieteticsImage,
    icon: Apple,
  },
  {
    name: 'Urology',
    category: 'medical',
    categoryLabel: 'Surgical & Bone',
    summary: 'Specialist consultations for urinary tract and renal health management.',
    image: '/assets/departments/medical-speciality.jpg',
    icon: Droplets,
  },
  {
    name: 'Pathology',
    category: 'diagnostics',
    categoryLabel: 'Diagnostics',
    summary: 'Reliable blood, urine, and clinical laboratory testing supporting timely diagnosis.',
    image: '/assets/departments/diagnostic-services.jpg',
    icon: FlaskConical,
  },
  {
    name: 'Pharmacy',
    category: 'diagnostics',
    categoryLabel: 'Pharmacy',
    summary: 'In-house dispensary supplying prescribed medicines at accessible trust rates.',
    image: servicePharmacyImage,
    icon: Pill,
  },
  {
    name: 'Acupressure & Acupuncture',
    category: 'ayush',
    categoryLabel: 'AYUSH & Holistic',
    summary: 'Traditional pressure-point and needle therapies supporting pain relief and recovery.',
    image: serviceAcupressureImage,
    icon: HandHeart,
  },
  {
    name: 'Ayurved & Homeopathy',
    category: 'ayush',
    categoryLabel: 'AYUSH & Holistic',
    summary: 'Holistic Ayurvedic and Homeopathic consultations tailored to individual needs.',
    image: '/assets/departments/ayurveda-wellness.jpg',
    icon: Leaf,
  },
  {
    name: 'Naturopathy',
    category: 'ayush',
    categoryLabel: 'AYUSH & Holistic',
    summary: 'Natural lifestyle, diet, and restorative therapies promoting preventive well-being.',
    image: '/assets/departments/rehab-wellness.jpg',
    icon: Sprout,
  },
  {
    name: 'Plastic/Cosmetic Surgeon',
    category: 'medical',
    categoryLabel: 'Surgical Care',
    summary: 'Reconstructive and cosmetic surgical consultations with qualified specialists.',
    image: '/assets/departments/dental-surgical.jpg',
    icon: UserCheck,
  },
  {
    name: 'X-Ray, Cardiography, Sonography & Digital Procedures',
    category: 'diagnostics',
    categoryLabel: 'Imaging & ECG',
    summary: 'In-house digital X-ray, ECG, 2D Echo, and diagnostic sonography services.',
    image: serviceImagingImage,
    icon: ScanLine,
  },
  {
    name: 'Medical & Health Camps',
    category: 'community',
    categoryLabel: 'Community Care',
    summary: 'Periodic preventive health check-up and screening camps for local neighbourhoods.',
    image: serviceHealthCampsImage,
    icon: Tent,
  },
  {
    name: 'Other Charitable Service',
    category: 'community',
    categoryLabel: 'Charitable Trust',
    summary: 'Patient welfare and charitable support initiatives for underserved communities.',
    image: serviceCharitableImage,
    icon: HeartHandshake,
  },
]

const BRANCHES = [
  {
    id: 1,
    name: 'Shri K.V.O. Jain Manav Seva Kendra',
    location: 'Mira Road (East)',
    phone: '28100136 / 28100137',
    info: 'Community healthcare and charitable service centre serving residents of Mira Road (East) and nearby areas.',
  },
  {
    id: 2,
    name: 'Navneet Dialysis Centre',
    location: 'Borivali (West)',
    phone: '9930289485',
    info: 'Dedicated dialysis care unit providing accessible renal support services in Borivali (West).',
  },
  {
    id: 3,
    name: 'Navneet Hospital',
    location: 'Borivali (West)',
    phone: '28919627 / 28942419',
    info: 'Hospital and medical consultation facility catering to patients and families in Borivali (West).',
  },
  {
    id: 4,
    name: 'Navneet General Hospital',
    location: 'Borivali (East)',
    phone: '28951414 / 28951616',
    info: 'General medical and inpatient hospital care centre serving communities across Borivali (East).',
  },
  {
    id: 5,
    name: 'Navneet Hi-Tech Hospital',
    location: 'Dahisar (East)',
    phone: '28935858 / 28937070',
    info: 'Modern hospital care and clinical support facility serving Dahisar (East) and surrounding suburbs.',
  },
  {
    id: 6,
    name: 'Navneet Hospital',
    location: 'Nallasopara (East)',
    phone: '0250-2410241',
    info: 'Hospital and outpatient healthcare centre supporting families in Nallasopara (East).',
  },
  {
    id: 7,
    name: 'Navneet Hospital',
    location: 'Nallasopara (East)',
    phone: '0250-2435206',
    info: 'Nallasopara (East) branch helpline and patient care desk for consultations and hospital enquiries.',
  },
  {
    id: 8,
    name: 'Mahaveer Hospital & Navneet Diagnostic Centre',
    location: 'Dombivli (East)',
    phone: '8879928421',
    info: 'Integrated hospital and diagnostic testing centre serving patients in Dombivli (East).',
  },
]

export function AboutPage() {
  usePageMeta({
    title: 'About Us',
    description:
      'Prince Health Centre, established in 1991 under Shri K.V.O. Jain Manav Kalyan Kendra, Dahisar — providing preventive, accessible, and affordable multidisciplinary healthcare.',
  })

  const [serviceFilter, setServiceFilter] = useState<'all' | ServiceCategory>('all')

  const filteredServices = useMemo(
    () =>
      serviceFilter === 'all'
        ? SERVICES
        : SERVICES.filter((service) => service.category === serviceFilter),
    [serviceFilter],
  )

  return (
    <div>
      {/* About Us Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-[#F4F8FB] via-white to-teal-50/45 py-12 sm:py-16 lg:py-20">
        {/* Subtle Architectural Glows & Dot Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full bg-teal-100/55 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/4 h-80 w-80 rounded-full bg-medical-100/55 blur-3xl"
        />

        <div className="container-page relative grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-6">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs font-medium text-slate-500 sm:text-sm"
            >
              <Link to="/" className="transition-colors hover:text-medical-700">
                Home
              </Link>
              <ChevronRight className="h-4 w-4 text-slate-400" />
              <span className="font-semibold text-[#183247]">About Us</span>
            </nav>

            <div className="space-y-4">
              <Badge
                variant="teal"
                className="border border-teal-200/80 bg-teal-50/90 px-3.5 py-1.5 text-xs font-semibold shadow-2xs"
              >
                <HeartPulse className="h-3.5 w-3.5 text-teal-700" />
                <span>About Us &bull; Public Charitable Trust</span>
              </Badge>

              <h1 className="text-4xl font-extrabold tracking-tight text-[#183247] sm:text-5xl lg:text-[52px] lg:leading-[1.08]">
                Prince Health{' '}
                <span className="bg-gradient-to-r from-medical-600 to-teal-600 bg-clip-text text-transparent">
                  Centre
                </span>
              </h1>

              <div className="flex items-center gap-3">
                <div className="h-1 w-14 rounded-full bg-gradient-to-r from-medical-600 to-teal-500" />
                <p className="text-sm font-semibold tracking-wide text-medical-700 sm:text-base">
                  Shri K.V.O. Jain Manav Kalyan Kendra, Dahisar &bull; Est. 1991
                </p>
              </div>
            </div>

            {/* Clean Editorial Narrative (No heavy box) */}
            <div className="max-w-2xl space-y-4 pt-1">
              <p className="border-l-[3px] border-teal-500 pl-4 text-base font-semibold leading-relaxed text-[#183247] sm:text-[18px]">
                Prince Health Centre was established in 1991 by Shri Nemji Karamshi Gangar (PhD)
                under the public charitable trust Shri K.V.O. Jain Manav Kalyan Kendra, Dahisar.
              </p>

              <p className="text-sm leading-relaxed text-[#475569] sm:text-[15.5px]">
                The centre was established with the aim of providing preventive, accessible and
                affordable healthcare services to people in Dahisar and nearby areas. From a small
                primary healthcare facility, it has grown into a multidisciplinary healthcare centre
                serving thousands of people every week.
              </p>

              <p className="text-sm leading-relaxed text-[#475569] sm:text-[15.5px]">
                With experienced doctors, trained staff, modern technology and a wide range of
                medical services, we are committed to improving community health and providing
                quality patient care.
              </p>
            </div>

            {/* Compact Key Highlights + Quick Section Jumps */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#our-services"
                className="inline-flex items-center gap-2 rounded-full bg-[#183247] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-medical-700 sm:text-sm"
              >
                <span>Explore {SERVICES.length} Services</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#branches"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-[#183247] shadow-2xs transition-all hover:-translate-y-0.5 hover:border-medical-400 hover:text-medical-700 sm:text-sm"
              >
                <Building2 className="h-4 w-4 text-teal-600" />
                <span>{BRANCHES.length} Kendra Branches</span>
              </a>
            </div>
          </div>

          {/* Right Gallery-Framed Campus Card */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-medical-200/55 via-teal-100/55 to-transparent blur-md"
              />
              <div className="relative rounded-[1.75rem] border border-slate-200/90 bg-white p-2.5 shadow-[0_20px_50px_rgba(24,50,71,0.12)]">
                <div className="overflow-hidden rounded-2xl bg-[#183247]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                    <img
                      src={princeExteriorImage}
                      alt="Prince Health Centre — Shri K.V.O. Jain Manav Kalyan Kendra, Dahisar"
                      className="h-full w-full object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#183247]/55 via-transparent to-transparent"
                    />
                    <div className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-[#183247]/85 px-3 py-1 text-[11px] font-semibold text-white shadow-xs backdrop-blur-xs">
                      <MapPin className="h-3 w-3 text-teal-300" />
                      <span>Dahisar East &bull; S.V. Road</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t-2 border-teal-500 bg-[#183247] px-5 py-4 text-white">
                    <div>
                      <p className="text-sm font-bold tracking-wide text-white">
                        Prince Health Centre, Dahisar
                      </p>
                      <p className="mt-0.5 text-xs text-slate-300">
                        Shri K.V.O. Jain Manav Kalyan Kendra
                      </p>
                    </div>
                    <div className="shrink-0 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-center">
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-teal-200">
                        Est.
                      </span>
                      <span className="block text-sm font-extrabold leading-tight text-white">
                        1991
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section id="our-services" className="border-b border-slate-200 bg-[#F4F8FB] py-14 sm:py-16">
        <div className="container-page space-y-8">
          <div className="space-y-5">
            <SectionHeading
              eyebrow="Healthcare Facilities"
              title="Our Services"
              description="Multidisciplinary medical consultations, diagnostics, AYUSH therapies, and charitable community programmes."
            />

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter services by category">
              {SERVICE_FILTERS.map((filter) => {
                const isActive = serviceFilter === filter.key
                const count =
                  filter.key === 'all'
                    ? SERVICES.length
                    : SERVICES.filter((item) => item.category === filter.key).length
                return (
                  <button
                    key={filter.key}
                    type="button"
                    onClick={() => setServiceFilter(filter.key)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-medical-600 text-white shadow-xs'
                        : 'border border-slate-200 bg-white text-[#183247] hover:border-medical-300 hover:bg-medical-50/60'
                    }`}
                  >
                    <span>{filter.label}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                        isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredServices.map((service, index) => {
              const Icon = service.icon
              const isTeal = service.category === 'ayush' || service.category === 'community'
              return (
                <RevealOnScroll key={service.name} delayMs={(index % 4) * 55}>
                  <Card className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-medical-300 hover:shadow-xl">
                    <div
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 z-20 h-1 bg-gradient-to-r opacity-90 transition-opacity duration-300 group-hover:opacity-100 ${
                        isTeal
                          ? 'from-teal-500 via-medical-500 to-teal-500'
                          : 'from-medical-600 via-teal-500 to-medical-600'
                      }`}
                    />

                    {/* Service Photo */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                      <img
                        src={service.image}
                        alt={service.name}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-108"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#183247]/45 via-transparent to-transparent"
                      />
                      <Badge
                        variant={isTeal ? 'teal' : 'medical'}
                        className="absolute right-3 top-3 z-10 bg-white/95 text-[10px] font-semibold uppercase tracking-wider shadow-xs backdrop-blur-xs"
                      >
                        {service.categoryLabel}
                      </Badge>
                    </div>

                    {/* Service Details */}
                    <div className="relative flex flex-1 flex-col gap-2.5 p-5 pt-4">
                      <div className="flex items-start gap-3">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 group-hover:scale-105 ${
                            isTeal
                              ? 'border-teal-100 bg-teal-50 text-teal-700 group-hover:bg-teal-600 group-hover:text-white'
                              : 'border-medical-100 bg-medical-50 text-medical-600 group-hover:bg-medical-600 group-hover:text-white'
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="text-base font-bold leading-snug text-[#183247] transition-colors group-hover:text-medical-700">
                          {service.name}
                        </h3>
                      </div>

                      <p className="text-xs leading-relaxed text-[#64748B]">
                        {service.summary}
                      </p>
                    </div>
                  </Card>
                </RevealOnScroll>
              )
            })}
          </div>
        </div>
      </section>

      {/* Manav Kalyan Kendra Branches */}
      <section id="branches" className="bg-gradient-to-b from-white via-[#F4F8FB]/60 to-white py-14 sm:py-16">
        <div className="container-page space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Healthcare Network"
              title="Manav Kalyan Kendra – Branches"
              description="Associated hospitals, dialysis centres, and charitable healthcare kendras serving communities across Mumbai and Thane."
            />
            <Badge variant="medical" className="w-fit px-3.5 py-1.5 text-xs font-semibold">
              <Building2 className="h-3.5 w-3.5 text-medical-600" />
              <span>{BRANCHES.length} Associated Centres</span>
            </Badge>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BRANCHES.map((branch, index) => {
              const primaryTel = branch.phone.split('/')[0].replace(/[^0-9+]/g, '')
              return (
                <RevealOnScroll key={`${branch.id}-${branch.phone}`} delayMs={(index % 4) * 55}>
                  <Card className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-medical-300 hover:shadow-xl">
                    <div
                      aria-hidden="true"
                      className="h-1 w-full bg-gradient-to-r from-medical-600 via-teal-500 to-medical-600 opacity-85 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-medical-50/40 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                    />

                    <CardHeader className="relative z-10 border-b border-slate-100 bg-[#F4F8FB]/75 px-5 pb-4 pt-4">
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-medical-100 bg-white text-medical-600 shadow-2xs transition-all duration-300 group-hover:scale-105 group-hover:bg-medical-600 group-hover:text-white">
                          <Building2 className="h-4 w-4" />
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="teal" className="text-[11px] font-semibold">
                            <MapPin className="h-3 w-3 text-teal-700" />
                            <span>{branch.location}</span>
                          </Badge>
                          <span className="rounded-md bg-white px-1.5 py-0.5 text-[11px] font-bold text-slate-400 ring-1 ring-slate-200/80">
                            0{branch.id}
                          </span>
                        </div>
                      </div>
                      <CardTitle className="text-base font-bold leading-snug text-[#183247] transition-colors group-hover:text-medical-700">
                        {branch.name}
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="relative z-10 flex flex-1 flex-col justify-between gap-4 p-5">
                      <p className="text-xs leading-relaxed text-[#64748B]">{branch.info}</p>

                      <a
                        href={`tel:${primaryTel}`}
                        className="flex items-center gap-2.5 rounded-xl border border-medical-100/90 bg-[#F4F8FB] px-3.5 py-2.5 text-xs font-bold text-medical-700 transition-colors hover:border-medical-300 hover:bg-medical-50"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-teal-600 text-white shadow-2xs">
                          <Phone className="h-3.5 w-3.5" />
                        </span>
                        <span className="truncate">{branch.phone}</span>
                      </a>
                    </CardContent>
                  </Card>
                </RevealOnScroll>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
