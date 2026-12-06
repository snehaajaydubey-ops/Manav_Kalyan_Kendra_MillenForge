import { UserRound } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import type { TrusteeEntry } from '@/types/hospital'

interface TrusteeCardProps {
  trustee: TrusteeEntry
  onViewProfile: (trustee: TrusteeEntry) => void
}

export function TrusteeCard({ trustee, onViewProfile }: TrusteeCardProps) {
  return (
    <Card className="overflow-hidden flex flex-col justify-between hover:shadow-md">
      <div className="flex flex-col sm:flex-row flex-1">
        <div className="flex sm:w-40 shrink-0 flex-col items-center justify-center border-b sm:border-b-0 sm:border-r border-slate-200 bg-surface-50 p-5 text-center">
          <div
            aria-label={`${trustee.name} profile photograph placeholder`}
            className="flex h-20 w-20 items-center justify-center rounded-full border border-slate-200 bg-white text-[#64748B]"
          >
            <UserRound className="h-9 w-9 text-medical-600" />
          </div>
          <span className="mt-2.5 text-[11px] font-medium text-[#64748B]">
            Photo Placeholder
          </span>
        </div>

        <div className="flex-1 flex flex-col justify-between">
          <CardHeader className="pb-2">
            <Badge variant="verification" className="w-fit mb-2">
              Placeholder — Awaiting Verified Record
            </Badge>
            <CardTitle className="text-base">{trustee.name}</CardTitle>
            <CardDescription className="font-medium text-medical-600">
              {trustee.designation}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-[#64748B]">
            <p className="leading-relaxed line-clamp-3">{trustee.biography}</p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onViewProfile(trustee)}
            >
              View Profile
            </Button>
          </CardContent>
        </div>
      </div>
    </Card>
  )
}
