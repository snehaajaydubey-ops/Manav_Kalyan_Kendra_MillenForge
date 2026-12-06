import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-wide transition-colors',
  {
    variants: {
      variant: {
        medical: 'bg-medical-50 text-medical-700 border border-medical-200/80',
        teal: 'bg-teal-50 text-teal-700 border border-teal-200/80',
        neutral: 'bg-slate-100 text-slate-700 border border-slate-200',
        verification: 'bg-amber-50 text-amber-800 border border-amber-200',
        outline: 'bg-white text-slate-700 border border-slate-300',
      },
    },
    defaultVariants: {
      variant: 'medical',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}
