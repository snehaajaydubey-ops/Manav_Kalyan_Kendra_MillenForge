import { useMemo, useState } from 'react'
import { ArrowRight, Calendar, HeartHandshake, MapPin } from 'lucide-react'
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
import { usePageMeta } from '@/hooks/usePageMeta'
import { cn } from '@/lib/utils'
import { publicCatalogService } from '@/services/publicCatalogService'

const ACTIVITY_FILTERS = [
  { label: 'All Activities', value: 'all' },
  { label: 'Medical Camps', value: 'camp' },
  { label: 'Health Awareness', value: 'awareness' },
  { label: 'Charitable Initiatives', value: 'charitable' },
  { label: 'Community Events', value: 'community' },
] as const

export function HealthCampsPage() {
  usePageMeta({
    title: 'Activities & Health Camps',
    description:
      'Medical camps, health awareness programmes, charitable initiatives, and community events at Manav Kalyan Kendra, Dahisar East, Mumbai.',
  })

  const camps = publicCatalogService.getHealthCamps()
  const [filter, setFilter] = useState<'all' | 'camp' | 'charitable' | 'awareness' | 'community'>('all')

  const filtered = useMemo(() => {
    if (filter === 'all') return camps
    return camps.filter((item) => item.category === filter)
  }, [camps, filter])

  return (
    <div>
      <PageHeader
        eyebrow="Community Service"
        title="Health Camps and Activities"
        description="Medical camps, health awareness programmes, charitable initiatives, and community events led by Manav Kalyan Kendra."
        breadcrumbs={[{ label: 'Activities & Health Camps' }]}
      />

      <section className="py-14 bg-white">
        <div className="container-page space-y-8">
          <VerificationNotice
            title="Live Outreach Calendar"
            message="Upcoming medical camp dates, venues, and outreach reports will be published directly from the Admin Panel once verified schedules are supplied."
          />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {ACTIVITY_FILTERS.map((tab) => (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setFilter(tab.value)}
                  className={cn(
                    'rounded-full border px-4 py-2 text-sm font-medium transition-colors cursor-pointer',
                    filter === tab.value
                      ? 'border-medical-600 bg-medical-600 text-white'
                      : 'border-slate-200 bg-white text-[#183247] hover:border-medical-500',
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <Button variant="outline" size="sm" asChild>
              <Link to="/gallery">
                View Event Gallery
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {filtered.map((camp) => (
              <Card key={camp.id}>
                <CardHeader>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <Badge variant="verification">Sample Placeholder Activity</Badge>
                    <HeartHandshake className="h-4 w-4 text-teal-600" />
                  </div>
                  <CardTitle className="text-lg">{camp.title}</CardTitle>
                  <CardDescription>{camp.summary}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2.5 text-xs text-[#64748B] border-t border-slate-100 pt-4">
                  <div className="flex items-start gap-2">
                    <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0 text-medical-600" />
                    <span>{camp.scheduleLabel}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-medical-600" />
                    <span>{camp.locationLabel}</span>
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
