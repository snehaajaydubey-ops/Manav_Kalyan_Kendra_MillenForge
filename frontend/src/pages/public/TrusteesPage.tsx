import { useState } from 'react'
import { UserRound } from 'lucide-react'
import { TrusteeCard } from '@/components/common/TrusteeCard'
import { PageHeader } from '@/components/shared/PageHeader'
import { VerificationNotice } from '@/components/shared/VerificationNotice'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { usePageMeta } from '@/hooks/usePageMeta'
import { publicCatalogService } from '@/services/publicCatalogService'
import type { TrusteeEntry, TrusteeGroup } from '@/types/hospital'

const GROUPS: Array<{ key: TrusteeGroup; title: string; subtitle: string }> = [
  {
    key: 'board',
    title: 'Board of Trustees',
    subtitle: 'Governing trust leadership overseeing institutional mission and charitable healthcare.',
  },
  {
    key: 'donor',
    title: 'Honorable Donor Trustees',
    subtitle: 'Patrons and donor trustees supporting community health and patient welfare initiatives.',
  },
  {
    key: 'advisory',
    title: 'Medical Advisory Committee',
    subtitle: 'Clinical leadership guiding outpatient quality protocols and diagnostic standards.',
  },
]

export function TrusteesPage() {
  usePageMeta({
    title: 'Trustees and Management',
    description:
      'Board of Trustees, Honorable Donor Trustees, and Medical Advisory Committee guiding Manav Kalyan Kendra, Dahisar East, Mumbai.',
  })

  const trustees = publicCatalogService.getTrustees()
  const [selectedTrustee, setSelectedTrustee] = useState<TrusteeEntry | null>(null)

  return (
    <div>
      <PageHeader
        eyebrow="Governance & Leadership"
        title="Trustees and Management"
        description="Directory of the Board of Trustees, Honorable Donor Trustees, and Medical Advisory Committee of Manav Kalyan Kendra."
        breadcrumbs={[
          { label: 'About Us', to: '/about' },
          { label: 'Trustees & Management' },
        ]}
      />

      <section className="py-14 bg-white">
        <div className="container-page space-y-12">
          <VerificationNotice
            title="Placeholder Records Notice"
            message="Real trustee names, photographs, designations, and qualifications are not invented. All profiles below are clearly labelled placeholders structured for management from the Admin Panel once verified details are supplied."
          />

          {GROUPS.map((group) => {
            const members = trustees.filter((item) => item.group === group.key)
            return (
              <div key={group.key} className="space-y-5">
                <div className="border-b border-slate-200 pb-3">
                  <h2 className="text-2xl font-bold text-[#183247]">{group.title}</h2>
                  <p className="mt-1 text-sm text-[#64748B]">{group.subtitle}</p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  {members.map((trustee) => (
                    <TrusteeCard
                      key={trustee.id}
                      trustee={trustee}
                      onViewProfile={setSelectedTrustee}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Detailed Profile Modal */}
      <Dialog
        open={selectedTrustee !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedTrustee(null)
        }}
      >
        <DialogContent className="max-w-lg">
          {selectedTrustee && (
            <>
              <DialogHeader>
                <Badge variant="verification" className="w-fit mb-2">
                  Placeholder Profile — Pending Official Verification
                </Badge>
                <div className="flex items-center gap-4 pt-1">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-surface-50 text-medical-600">
                    <UserRound className="h-8 w-8" />
                  </div>
                  <div>
                    <DialogTitle>{selectedTrustee.name}</DialogTitle>
                    <DialogDescription className="font-medium text-medical-600">
                      {selectedTrustee.designation}
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="space-y-4 text-sm text-[#64748B]">
                <div>
                  <h4 className="font-semibold text-[#183247] mb-1">Biography</h4>
                  <p className="leading-relaxed">{selectedTrustee.biography}</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-surface-50 p-3.5 text-xs">
                  <strong className="text-[#183247]">Professional Details: </strong>
                  {selectedTrustee.professionalDetails}
                </div>
              </div>

              <div className="mt-5 flex justify-end border-t border-slate-100 pt-4">
                <DialogClose asChild>
                  <Button variant="outline" size="sm">
                    Close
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
