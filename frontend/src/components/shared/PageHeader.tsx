import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'

interface BreadcrumbItem {
  label: string
  to?: string
}

interface PageHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  breadcrumbs?: BreadcrumbItem[]
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: PageHeaderProps) {
  return (
    <section className="border-b border-slate-200 bg-surface-50 py-10 sm:py-14">
      <div className="container-page">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <Link to="/" className="hover:text-medical-700 transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb) => (
              <span key={crumb.label} className="inline-flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                {crumb.to ? (
                  <Link to={crumb.to} className="hover:text-medical-700 transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-slate-800">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="max-w-3xl space-y-3">
          {eyebrow && (
            <Badge variant="teal" className="uppercase tracking-wider text-[11px]">
              {eyebrow}
            </Badge>
          )}
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {title}
          </h1>
          {description && (
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
