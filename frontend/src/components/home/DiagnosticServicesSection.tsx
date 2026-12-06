import { ArrowRight, FlaskConical, HeartPulse, Scan, Activity } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const DIAGNOSTIC_CARDS = [
  {
    title: 'Pathology',
    description: 'Blood investigations, CBC, diabetes screening, lipid, liver, and kidney function panels.',
    icon: FlaskConical,
  },
  {
    title: 'X-Ray',
    description: 'Outpatient digital radiographic imaging supporting orthopaedic and medical diagnosis.',
    icon: Scan,
  },
  {
    title: 'Sonography',
    description: 'Non-invasive diagnostic ultrasound evaluations with structured clinical reporting.',
    icon: Activity,
  },
  {
    title: 'ECG & Verified Diagnostics',
    description: '12-lead resting ECG and physician-prescribed baseline diagnostic investigations.',
    icon: HeartPulse,
  },
]

export function DiagnosticServicesSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container-page space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Diagnostic Services"
            title="Pathology, Imaging &amp; Cardiac Testing"
            description="Outpatient diagnostic facilities supporting prompt and reliable clinical care."
          />
          <Button variant="secondary" asChild>
            <Link to="/diagnostics">
              View Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DIAGNOSTIC_CARDS.map((card) => {
            const Icon = card.icon
            return (
              <Card key={card.title} className="hover:shadow-md">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    <Badge variant="teal">Diagnostic</Badge>
                  </div>
                  <CardTitle className="text-base">{card.title}</CardTitle>
                  <CardDescription>{card.description}</CardDescription>
                </CardHeader>
                <CardContent className="text-xs text-[#64748B]">
                  Tariffs &amp; timings confirmed via hospital administration.
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
