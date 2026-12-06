import { CheckCircle2, ClipboardList } from 'lucide-react'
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

export function HealthPackagesPage() {
  usePageMeta({
    title: 'Health Check-up Packages',
    description:
      'Preventive health check-up packages for adults, working professionals, and senior citizens at Manav Kalyan Kendra.',
  })
  const packages = publicCatalogService.getHealthPackages()

  return (
    <div>
      <PageHeader
        eyebrow="Preventive Care"
        title="Health Check-up Packages"
        description="Structured preventive health screening packages designed for adults, working professionals, and senior citizens."
        breadcrumbs={[{ label: 'Health Check-up Packages' }]}
      />

      <section className="py-14 bg-white">
        <div className="container-page space-y-8">
          <VerificationNotice
            title="Package Composition & Pricing"
            message="Health package test panels and approved pricing are configurable from the Admin Health Package Management module. Sample structures below await hospital tariff approval."
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {packages.map((pkg) => (
              <Card key={pkg.id} className="flex flex-col justify-between border-slate-200">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <Badge variant="medical">{pkg.targetGroup}</Badge>
                    <ClipboardList className="h-4 w-4 text-medical-600" />
                  </div>
                  <CardTitle className="text-lg">{pkg.name}</CardTitle>
                  <CardDescription>{pkg.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="rounded-xl bg-surface-50 p-4 border border-slate-200/80">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Approved Tariff
                    </p>
                    <p className="mt-1 text-sm font-semibold text-medical-700">
                      {pkg.priceLabel}
                    </p>
                  </div>

                  <div>
                    <p className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Illustrative Test Parameters
                    </p>
                    <ul className="space-y-2 text-sm text-slate-700">
                      {pkg.includedTests.map((test) => (
                        <li key={test} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                          <span>{test}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button className="w-full" asChild>
                    <Link to="/contact">Enquire About Package</Link>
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
