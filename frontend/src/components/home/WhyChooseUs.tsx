import { HeartHandshake, ShieldCheck, Stethoscope, Users } from 'lucide-react'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const PILLARS = [
  {
    title: 'Patient-Centred Care',
    description:
      'Respectful consultations, clear communication, and transparent appointment scheduling focused on patient comfort.',
    icon: ShieldCheck,
  },
  {
    title: 'Accessible Healthcare',
    description:
      'Community-oriented outpatient and diagnostic services conveniently situated on S.V. Road, Dahisar East.',
    icon: HeartHandshake,
  },
  {
    title: 'Experienced Medical Professionals',
    description:
      'Dedicated clinical specialists across medical, diagnostic, and AYUSH disciplines governed by medical oversight.',
    icon: Stethoscope,
  },
  {
    title: 'Community Wellness',
    description:
      'Ongoing health awareness initiatives, preventive check-ups, and charitable medical camps for local families.',
    icon: Users,
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-16 bg-white">
      <div className="container-page space-y-10">
        <SectionHeading
          eyebrow="Our Commitment"
          title="Why Choose Manav Kalyan Kendra?"
          description="Grounded in ethical governance, accessibility, and compassionate community service."
          align="center"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon
            return (
              <Card key={pillar.title} className="bg-[#F4F8FB]/70 border-slate-200">
                <CardHeader className="pb-2">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-medical-600 text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-base">{pillar.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-relaxed text-[#64748B]">
                  {pillar.description}
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
