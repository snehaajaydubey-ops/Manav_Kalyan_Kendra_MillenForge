import { Info } from 'lucide-react'
import { cn } from '@/lib/utils'

interface VerificationNoticeProps {
  title?: string
  message: string
  className?: string
}

export function VerificationNotice({
  title = 'Information Notice',
  message,
  className,
}: VerificationNoticeProps) {
  return (
    <div
      role="note"
      className={cn(
        'flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-sm text-amber-950',
        className,
      )}
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
      <div>
        <span className="font-semibold">{title}: </span>
        <span className="text-amber-900">{message}</span>
      </div>
    </div>
  )
}
