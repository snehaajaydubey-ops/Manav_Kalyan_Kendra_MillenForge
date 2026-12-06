import { ArrowRight, Building2, CheckCircle2, HeartHandshake, Stethoscope } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

const INTRO_HIGHLIGHTS = [
  {
    title: 'Multispeciality Outpatient Clinics',
    description: 'Coordinated consultations across modern medicine, allied therapies, and AYUSH.',
    icon: Stethoscope,
  },
  {
    title: 'Ethical & Charitable Approach',
    description: 'Serving Dahisar East families with transparency and community-focused care.',
    icon: HeartHandshake,
  },
  {
    title: 'Integrated Diagnostics',
    description: 'In-house pathology, radiology, and cardiac testing supporting prompt diagnosis.',
    icon: CheckCircle2,
  },
]

export function HospitalIntro() {
  return (
    <section className="py-16 bg-white">
      <div className="container-page grid gap-10 lg:grid-cols-12 lg:items-center">
        {/* Visual / Hospital Campus Placeholder */}
        <div className="lg:col-span-5">
          <Card className="overflow-hidden border-slate-200 bg-[#F4F8FB] p-6">
            <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-xl border border-dashed border-medical-200 bg-white p-6 text-center">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-medical-50 text-medical-600">
                <Building2 className="h-7 w-7" />
              </div>
              <p className="text-sm font-semibold text-[#183247]">
                Outpatient &amp; Diagnostic Wing
              </p>
              <p className="mt-1 text-xs text-[#64748B] max-w-xs">
                Approved facility photograph placeholder for Manav Kalyan Kendra, Dahisar East.
              </p>
            </div>
          </Card>
        </div>

        {/* Mission Text + 3 Highlights */}
        <div className="lg:col-span-7 space-y-6">
          <SectionHeading
            eyebrow="Hospital Introduction"
            title="Welcome to Manav Kalyan Kendra"
            description="Manav Kalyan Kendra is dedicated to delivering accessible, compassionate outpatient healthcare, diagnostic services, and community health outreach to residents of Dahisar East and surrounding Mumbai neighbourhoods."
          />

          <div className="grid gap-4 sm:grid-cols-3">
            {INTRO_HIGHLIGHTS.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-[#F4F8FB] p-4"
                >
                  <Icon className="h-5 w-5 text-medical-600 mb-2" />
                  <h3 className="text-sm font-semibold text-[#183247]">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>

          <div>
            <Button variant="outline" asChild>
              <Link to="/about">
                About Us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
