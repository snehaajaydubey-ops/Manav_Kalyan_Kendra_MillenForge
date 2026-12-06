import {
  Activity,
  Apple,
  Baby,
  Bone,
  Brain,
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
} from 'lucide-react'
import princeExteriorImage from '@/assets/prince-health-centre-exterior.jpg'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { usePageMeta } from '@/hooks/usePageMeta'

const SERVICES = [
  { name: 'Family and Internal Medicine', icon: Stethoscope },
  { name: 'Women & Child Health', icon: Baby },
  { name: 'Mental Health', icon: Brain },
  { name: 'Otolaryngology (Ear, Nose & Throat)', icon: Ear },
  { name: 'Physiotherapy & Pain Management Services', icon: Activity },
  { name: 'Orthopaedic', icon: Bone },
  { name: 'Dental Services', icon: Smile },
  { name: 'Dermatology', icon: Sparkles },
  { name: 'Ophthalmology', icon: Eye },
  { name: 'Dietetics', icon: Apple },
  { name: 'Urology', icon: Droplets },
  { name: 'Pathology', icon: FlaskConical },
  { name: 'Pharmacy', icon: Pill },
  { name: 'Acupressure & Acupuncture', icon: HandHeart },
  { name: 'Ayurved & Homeopathy', icon: Leaf },
  { name: 'Naturopathy', icon: Sprout },
  { name: 'Plastic/Cosmetic Surgeon', icon: UserCheck },
  { name: 'X-Ray, Cardiography, Sonography & Digital Procedures', icon: ScanLine },
  { name: 'Medical & Health Camps', icon: Tent },
  { name: 'Other Charitable Service', icon: HeartHandshake },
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

export function HomePage() {
  usePageMeta({
    title: 'Prince Health Centre — Shri K.V.O. Jain Manav Kalyan Kendra, Dahisar',
    description:
      'Prince Health Centre, established in 1991 under Shri K.V.O. Jain Manav Kalyan Kendra, Dahisar — providing preventive, accessible, and affordable multidisciplinary healthcare.',
  })

  return (
    <div>
      {/* About Us Section */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-[#F4F8FB] via-white to-white py-12 sm:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-5">
            <Badge variant="teal" className="px-3.5 py-1.5 text-xs font-semibold">
              <HeartPulse className="h-3.5 w-3.5 text-teal-700" />
              <span>About Us</span>
            </Badge>

            <div className="space-y-3">
              <h1 className="text-3xl font-extrabold tracking-tight text-[#183247] sm:text-4xl lg:text-5xl">
                Prince Health Centre
              </h1>
              <div className="h-1 w-16 rounded-full bg-teal-600" />
              <p className="text-sm font-medium text-medical-600">
                Operated by Shri K.V.O. Jain Manav Kalyan Kendra, Dahisar &bull; Est. 1991
              </p>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-[#475569]">
              <p>
                Prince Health Centre was established in 1991 by Shri Nemji Karamshi Gangar (PhD)
                under the public charitable trust Shri K.V.O. Jain Manav Kalyan Kendra, Dahisar.
              </p>
              <p>
                The centre was established with the aim of providing preventive, accessible and
                affordable healthcare services to people in Dahisar and nearby areas. From a small
                primary healthcare facility, it has grown into a multidisciplinary healthcare centre
                serving thousands of people every week.
              </p>
              <p>
                With experienced doctors, trained staff, modern technology and a wide range of
                medical services, we are committed to improving community health and providing
                quality patient care.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Card className="overflow-hidden border-slate-200 bg-white shadow-md">
              <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={princeExteriorImage}
                  alt="Prince Health Centre — Shri K.V.O. Jain Manav Kalyan Kendra, Dahisar"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="border-t border-slate-100 px-5 py-3.5">
                <p className="text-sm font-semibold text-[#183247]">
                  Prince Health Centre, Dahisar
                </p>
                <p className="text-xs text-[#64748B]">
                  Shri K.V.O. Jain Manav Kalyan Kendra &bull; Serving the community since 1991
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section className="border-b border-slate-200 bg-[#F4F8FB] py-12 sm:py-16">
        <div className="container-page space-y-8">
          <SectionHeading
            eyebrow="Healthcare Facilities"
            title="Our Services"
            description="Multidisciplinary medical consultations, diagnostics, AYUSH therapies, and charitable community programmes."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => {
              const Icon = service.icon
              return (
                <Card
                  key={service.name}
                  className="border-slate-200/90 bg-white transition-all hover:border-medical-200 hover:shadow-sm"
                >
                  <CardContent className="flex items-center gap-3.5 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-medical-50 text-medical-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-sm font-semibold leading-snug text-[#183247]">
                      {service.name}
                    </h3>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Manav Kalyan Kendra Branches */}
      <section className="bg-white py-12 sm:py-16">
        <div className="container-page space-y-8">
          <SectionHeading
            eyebrow="Healthcare Network"
            title="Manav Kalyan Kendra – Branches"
            description="Associated hospitals, dialysis centres, and charitable healthcare kendras serving communities across Mumbai and Thane."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BRANCHES.map((branch) => (
              <Card
                key={`${branch.id}-${branch.phone}`}
                className="flex flex-col justify-between border-slate-200/90 bg-white transition-all hover:border-medical-200 hover:shadow-sm"
              >
                <CardHeader className="pb-2">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <Badge variant="medical" className="text-[11px]">
                      <MapPin className="h-3 w-3 text-medical-600" />
                      <span>{branch.location}</span>
                    </Badge>
                    <span className="text-xs font-semibold text-slate-400">
                      0{branch.id}
                    </span>
                  </div>
                  <CardTitle className="text-base font-bold leading-snug text-[#183247]">
                    {branch.name}
                  </CardTitle>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col justify-between gap-4 pt-1">
                  <p className="text-xs leading-relaxed text-[#64748B]">{branch.info}</p>

                  <div className="flex items-center gap-2 border-t border-slate-100 pt-3 text-xs font-semibold text-medical-700">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                    <span>{branch.phone}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
