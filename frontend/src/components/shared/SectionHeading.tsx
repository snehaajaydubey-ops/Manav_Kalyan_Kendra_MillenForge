import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-2xl space-y-2.5',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow && (
        <Badge variant="medical" className="uppercase tracking-wider text-[11px]">
          {eyebrow}
        </Badge>
      )}
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="text-base leading-relaxed text-slate-600">{description}</p>
      )}
    </div>
  )
}
