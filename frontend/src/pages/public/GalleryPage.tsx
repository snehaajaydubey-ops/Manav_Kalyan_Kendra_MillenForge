import { useMemo, useState } from 'react'
import { Expand, ImageIcon } from 'lucide-react'
import { PageHeader } from '@/components/shared/PageHeader'
import { VerificationNotice } from '@/components/shared/VerificationNotice'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { usePageMeta } from '@/hooks/usePageMeta'
import { cn } from '@/lib/utils'
import { publicCatalogService } from '@/services/publicCatalogService'
import type { GalleryItem } from '@/types/hospital'

const GALLERY_CATEGORIES = [
  { label: 'All Photos', value: 'all' },
  { label: 'Facilities', value: 'facility' },
  { label: 'Diagnostics', value: 'diagnostics' },
  { label: 'Health Camps', value: 'camps' },
  { label: 'Community', value: 'community' },
] as const

export function GalleryPage() {
  usePageMeta({
    title: 'Hospital Gallery',
    description:
      'Visual gallery of Manav Kalyan Kendra hospital facilities, diagnostic wings, medical camps, and community initiatives.',
  })

  const items = publicCatalogService.getGalleryItems()
  const [category, setCategory] = useState<'all' | 'facility' | 'diagnostics' | 'camps' | 'community'>('all')
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null)

  const filtered = useMemo(() => {
    if (category === 'all') return items
    return items.filter((item) => item.category === category)
  }, [items, category])

  return (
    <div>
      <PageHeader
        eyebrow="Campus & Activities"
        title="Hospital Gallery"
        description="Responsive gallery of clinical areas, diagnostic units, health camps, and community activities. Click any card to open the lightbox view."
        breadcrumbs={[
          { label: 'Activities', to: '/activities' },
          { label: 'Gallery' },
        ]}
      />

      <section className="py-14 bg-white">
        <div className="container-page space-y-8">
          <VerificationNotice
            title="Approved Hospital Photographs"
            message="Sample placeholders below demonstrate the gallery and lightbox layout until approved Manav Kalyan Kendra photographs are uploaded from the Admin Panel."
          />

          <div className="flex flex-wrap gap-2">
            {GALLERY_CATEGORIES.map((tab) => (
              <button
                key={tab.value}
                type="button"
                onClick={() => setCategory(tab.value)}
                className={cn(
                  'rounded-full border px-4 py-2 text-sm font-medium transition-colors cursor-pointer',
                  category === tab.value
                    ? 'border-medical-600 bg-medical-600 text-white'
                    : 'border-slate-200 bg-white text-[#183247] hover:border-medical-500',
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <Card key={item.id} className="overflow-hidden group">
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`Open lightbox for ${item.title}`}
                  className="relative flex aspect-[16/10] w-full flex-col items-center justify-center border-b border-slate-200 bg-[#F4F8FB] p-6 text-center cursor-pointer transition-colors hover:bg-medical-50"
                >
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <>
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#64748B]">
                        <ImageIcon className="h-6 w-6 text-medical-600" />
                      </div>
                      <span className="mt-3 text-xs font-medium text-[#64748B]">
                        Sample Gallery Placeholder
                      </span>
                    </>
                  )}
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-[#183247] shadow-xs">
                    <Expand className="h-3 w-3" />
                    Preview
                  </span>
                </button>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="neutral" className="capitalize">
                      {item.category}
                    </Badge>
                    <Badge variant="verification">Placeholder</Badge>
                  </div>
                  <CardTitle className="pt-2 text-base">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-xs leading-relaxed text-[#64748B]">
                  {item.caption}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <Dialog
        open={lightboxItem !== null}
        onOpenChange={(open) => {
          if (!open) setLightboxItem(null)
        }}
      >
        <DialogContent className="max-w-2xl">
          {lightboxItem && (
            <>
              <DialogHeader>
                <Badge variant="neutral" className="w-fit capitalize mb-1">
                  {lightboxItem.category}
                </Badge>
                <DialogTitle>{lightboxItem.title}</DialogTitle>
                <DialogDescription>{lightboxItem.caption}</DialogDescription>
              </DialogHeader>
              <div className="flex aspect-[16/10] w-full flex-col items-center justify-center rounded-xl border border-slate-200 bg-[#F4F8FB] p-8 text-center">
                {lightboxItem.imageUrl ? (
                  <img
                    src={lightboxItem.imageUrl}
                    alt={lightboxItem.title}
                    className="h-full w-full rounded-lg object-contain"
                  />
                ) : (
                  <>
                    <ImageIcon className="h-12 w-12 text-medical-600" />
                    <p className="mt-3 text-sm font-semibold text-[#183247]">
                      Approved Photograph Pending Upload
                    </p>
                    <p className="mt-1 max-w-md text-xs text-[#64748B]">
                      This lightbox preview will display verified high-resolution photography once
                      uploaded by hospital administration.
                    </p>
                  </>
                )}
              </div>
              <div className="mt-4 flex justify-end">
                <DialogClose asChild>
                  <Button variant="outline" size="sm">
                    Close Lightbox
                  </Button>
                </DialogClose>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
