import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { DepartmentCard } from '@/components/common/DepartmentCard'
import { EmptyState } from '@/components/shared/EmptyState'
import { PageHeader } from '@/components/shared/PageHeader'
import { VerificationNotice } from '@/components/shared/VerificationNotice'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/form-controls'
import { usePageMeta } from '@/hooks/usePageMeta'
import { cn } from '@/lib/utils'
import { publicCatalogService } from '@/services/publicCatalogService'
import type { DepartmentCategory } from '@/types/hospital'

const CATEGORIES: Array<{ label: string; value: 'all' | DepartmentCategory }> = [
  { label: 'All Departments', value: 'all' },
  { label: 'Medical & Surgical', value: 'allopathic' },
  { label: 'Diagnostics', value: 'diagnostics' },
  { label: 'Allied Therapy', value: 'allied' },
  { label: 'AYUSH', value: 'ayush' },
]

export function DepartmentsPage() {
  usePageMeta({
    title: 'Departments and Specialities',
    description:
      'Search and explore clinical, diagnostic, allied therapy, and AYUSH departments at Manav Kalyan Kendra, Dahisar East, Mumbai.',
  })

  const departments = publicCatalogService.getDepartments()
  const [selectedCategory, setSelectedCategory] = useState<'all' | DepartmentCategory>('all')
  const [query, setQuery] = useState('')

  const filteredDepartments = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return departments.filter((dept) => {
      const matchesCat =
        selectedCategory === 'all' || dept.category === selectedCategory
      const matchesQuery =
        normalized.length === 0 ||
        dept.name.toLowerCase().includes(normalized) ||
        dept.summary.toLowerCase().includes(normalized) ||
        dept.services.some((s) => s.toLowerCase().includes(normalized))
      return matchesCat && matchesQuery
    })
  }, [departments, selectedCategory, query])

  return (
    <div>
      <PageHeader
        eyebrow="Clinical Specialities"
        title="Departments and Specialities"
        description="Multispeciality outpatient departments, diagnostic divisions, and AYUSH services at Manav Kalyan Kendra."
        breadcrumbs={[{ label: 'Departments' }]}
      />

      <section className="py-14 bg-white">
        <div className="container-page space-y-8">
          <VerificationNotice
            title="Initial Department Reference"
            message="The departments below reflect the hospital's reference categories and are managed dynamically by hospital administration (departments and active availability are controlled via data/Admin Panel)."
          />

          {/* Search + Category Filter */}
          <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-[#F4F8FB] p-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-sm">
              <Search className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#64748B]" />
              <Input
                aria-label="Search departments"
                placeholder="Search department or service..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Department categories">
              {CATEGORIES.map((category) => (
                <button
                  key={category.value}
                  type="button"
                  onClick={() => setSelectedCategory(category.value)}
                  className={cn(
                    'rounded-full px-4 py-2 text-sm font-medium transition-colors cursor-pointer border',
                    selectedCategory === category.value
                      ? 'border-medical-600 bg-medical-600 text-white'
                      : 'border-slate-200 bg-white text-[#183247] hover:border-medical-500',
                  )}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          {filteredDepartments.length === 0 ? (
            <EmptyState
              title="No matching departments found"
              description="Try clearing your search term or selecting All Departments."
              action={
                <Button
                  variant="outline"
                  onClick={() => {
                    setQuery('')
                    setSelectedCategory('all')
                  }}
                >
                  Reset Filters
                </Button>
              }
            />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredDepartments.map((dept) => (
                <DepartmentCard key={dept.id} department={dept} showServices />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
