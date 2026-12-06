import { ArrowRight, Calendar, HeartHandshake, ImageIcon, MapPin } from 'lucide-react'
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
import { publicCatalogService } from '@/services/publicCatalogService'

export function ActivitiesPreview() {
  const camps = publicCatalogService.getHealthCamps().slice(0, 4)
  const gallery = publicCatalogService.getGalleryItems().slice(0, 3)

  return (
    <section className="border-y border-slate-200 bg-[#F4F8FB] py-16">
      <div className="container-page space-y-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Community Outreach"
            title="Health Camps and Activities"
            description="Medical camps, health awareness programmes, community activities, and charitable initiatives."
          />
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" asChild>
              <Link to="/activities">
                All Activities
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="soft" asChild>
              <Link to="/gallery">View Gallery</Link>
            </Button>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {camps.map((camp) => (
            <Card key={camp.id} className="bg-white">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <Badge variant="verification" className="capitalize">
                    {camp.category}
                  </Badge>
                  <HeartHandshake className="h-4 w-4 text-teal-600" />
                </div>
                <CardTitle className="text-base">{camp.title}</CardTitle>
                <CardDescription>{camp.summary}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-1.5 text-xs text-[#64748B] pt-2">
                <p className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-medical-600 shrink-0" />
                  <span>{camp.scheduleLabel}</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-medical-600 shrink-0" />
                  <span>{camp.locationLabel}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Gallery Preview */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-[#183247]">Campus &amp; Event Gallery Preview</h3>
          <div className="grid gap-5 md:grid-cols-3">
            {gallery.map((item) => (
              <Card key={item.id} className="overflow-hidden bg-white">
                <div className="flex aspect-[16/9] flex-col items-center justify-center border-b border-slate-200 bg-white p-4 text-center">
                  <ImageIcon className="h-7 w-7 text-slate-400" />
                  <span className="mt-2 text-xs text-[#64748B]">
                    Sample Gallery Placeholder
                  </span>
                </div>
                <CardContent className="pt-4">
                  <p className="text-sm font-semibold text-[#183247]">{item.title}</p>
                  <p className="mt-1 text-xs text-[#64748B]">{item.caption}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
