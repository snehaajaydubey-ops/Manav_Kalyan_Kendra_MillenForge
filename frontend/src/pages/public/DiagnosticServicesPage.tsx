import { useMemo, useState } from 'react'
import { FlaskConical } from 'lucide-react'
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
import { cn } from '@/lib/utils'
import { publicCatalogService } from '@/services/publicCatalogService'
import { usePageMeta } from '@/hooks/usePageMeta'

const DIAG_CATEGORIES = [
  { label: 'All Investigations', value: 'all' },
  { label: 'Pathology', value: 'pathology' },
  { label: 'Radiology', value: 'radiology' },
  { label: 'Cardiology (ECG)', value: 'cardiology' },
] as const

export function DiagnosticServicesPage() {
  usePageMeta({
    title: 'Diagnostic Services',
    description:
      'Pathology, X-ray, sonography, ECG, and outpatient diagnostic services at Manav Kalyan Kendra, Dahisar East, Mumbai.',
  })
  const services = publicCatalogService.getDiagnosticServices()
  const [category, setCategory] = useState<'all' | 'pathology' | 'radiology' | 'cardiology'>('all')

  const filtered = useMemo(() => {
    if (category === 'all') return services
    return services.filter((item) => item.category === category)
  }, [services, category])

  return (
    <div>
      <PageHeader
        eyebrow="Laboratory & Imaging"
        title="Diagnostic Services"
        description="Outpatient pathology, radiology imaging, and cardiac ECG investigations supporting accurate diagnosis and follow-up."
        breadcrumbs={[{ label: 'Diagnostic Services' }]}
      />

      <section className="py-14 bg-white">
        <div className="container-page space-y-8">
          <VerificationNotice
            title="Approved Diagnostic Tariffs"
            message="Diagnostic test tariffs, available sample collection slots, and online booking confirmations are controlled by hospital management and will load from the database in Phases 2 and 5."
          />

          <div className="flex flex-wrap gap-2">
            {DIAG_CATEGORIES.map((tab) => (
              <button
                key={tab.value}
                type="button"
                onClick={() => setCategory(tab.value)}
                className={cn(
                  'rounded-full border px-4 py-2 text-sm font-medium transition-colors cursor-pointer',
                  category === tab.value
                    ? 'border-teal-600 bg-teal-600 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-teal-300',
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((test) => (
              <Card key={test.id} className="flex flex-col justify-between">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <Badge variant="teal" className="capitalize">
                      {test.category}
                    </Badge>
                    <FlaskConical className="h-4 w-4 text-teal-600" />
                  </div>
                  <CardTitle className="text-lg">{test.name}</CardTitle>
                  <CardDescription>{test.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-xs text-slate-600">
                  <div className="rounded-xl bg-surface-50 p-3.5 border border-slate-200/80 space-y-1.5">
                    <p>
                      <strong className="text-slate-800">Preparation:</strong>{' '}
                      {test.preparation}
                    </p>
                    <p>
                      <strong className="text-slate-800">Approved Price:</strong>{' '}
                      {test.priceLabel}
                    </p>
                    <p>
                      <strong className="text-slate-800">Reporting:</strong>{' '}
                      {test.turnaroundLabel}
                    </p>
                  </div>
                  <Button variant="outline" size="sm" className="w-full" asChild>
                    <Link to="/contact">Enquire / Schedule Diagnostic Visit</Link>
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
