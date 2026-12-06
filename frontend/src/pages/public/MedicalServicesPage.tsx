import { CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/shared/PageHeader'
import { VerificationNotice } from '@/components/shared/VerificationNotice'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { publicCatalogService } from '@/services/publicCatalogService'
import { usePageMeta } from '@/hooks/usePageMeta'

export function MedicalServicesPage() {
  usePageMeta({
    title: 'Medical Services',
    description:
      'Outpatient clinics, physiotherapy, dental care, ophthalmology, AYUSH services, and charitable healthcare at Manav Kalyan Kendra.',
  })
  const services = publicCatalogService.getMedicalServices()

  return (
    <div>
      <PageHeader
        eyebrow="Patient Care"
        title="Medical Services"
        description="Structured outpatient clinics, rehabilitation therapy, oral & eye care, AYUSH clinics, and charitable outreach services."
        breadcrumbs={[{ label: 'Medical Services' }]}
      />

      <section className="py-14 bg-white">
        <div className="container-page space-y-8">
          <VerificationNotice
            title="Service Scope Confirmation"
            message="All clinical services listed below are subject to active department schedules and verification by Manav Kalyan Kendra management."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Card key={service.id} className="flex flex-col justify-between">
                <CardHeader>
                  <Badge variant="medical" className="w-fit mb-2">
                    {service.category}
                  </Badge>
                  <CardTitle className="text-lg">{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2 text-sm text-slate-700">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" size="sm" className="w-full" asChild>
                    <Link to="/book-appointment">Schedule Consultation</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
