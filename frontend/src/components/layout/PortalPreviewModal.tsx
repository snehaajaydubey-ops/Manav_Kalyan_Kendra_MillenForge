import { ShieldCheck, Stethoscope, UserCheck, UserCog } from 'lucide-react'
import { Link } from 'react-router-dom'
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

interface PortalPreviewModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const PORTALS = [
  {
    title: 'Patient Portal (OTP Login)',
    description: 'Book appointments, manage family profiles, view receipts & private medical reports.',
    phase: 'Phase 3 & 5',
    icon: UserCheck,
  },
  {
    title: 'Doctor Dashboard',
    description: 'View OPD schedule, record consultation notes, prescriptions & mark visits.',
    phase: 'Phase 6',
    icon: Stethoscope,
  },
  {
    title: 'Reception & OPD Queue Desk',
    description: 'Walk-in registration, check-in, queue token issuance & receipt verification.',
    phase: 'Phase 6',
    icon: ShieldCheck,
  },
  {
    title: 'Hospital Admin Console',
    description: 'Manage doctors, schedules, trustees, tariffs, policies, CMS & audit logs.',
    phase: 'Phase 7',
    icon: UserCog,
  },
]

export function PortalPreviewModal({ open, onOpenChange }: PortalPreviewModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <Badge variant="medical" className="w-fit mb-1">
            Hospital Management System Portals
          </Badge>
          <DialogTitle>Manav Kalyan Kendra Digital Access</DialogTitle>
          <DialogDescription>
            Phase 1 delivers the public hospital website. Authenticated server-managed portals
            (HttpOnly cookies, OTP verification, and role-based access control) will be activated
            across Phases 3–7 once the Laravel &amp; MySQL backend is connected.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-3 sm:grid-cols-2">
          {PORTALS.map((portal) => {
            const Icon = portal.icon
            return (
              <div
                key={portal.title}
                className="rounded-xl border border-slate-200 bg-surface-50 p-3.5"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <Icon className="h-4 w-4 text-medical-600" />
                  <span className="text-[11px] font-semibold text-teal-700 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded-full">
                    {portal.phase}
                  </span>
                </div>
                <p className="text-sm font-semibold text-slate-900">{portal.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {portal.description}
                </p>
              </div>
            )
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-4">
          <DialogClose asChild>
            <Button variant="outline" size="sm">
              Close
            </Button>
          </DialogClose>
          <DialogClose asChild>
            <Button size="sm" asChild>
              <Link to="/contact">Contact Reception Desk</Link>
            </Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  )
}
