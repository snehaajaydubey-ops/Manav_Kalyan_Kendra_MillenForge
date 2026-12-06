import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { DoctorCard } from '@/components/common/DoctorCard'
import { EmptyState } from '@/components/shared/EmptyState'
import { PageHeader } from '@/components/shared/PageHeader'
import { VerificationNotice } from '@/components/shared/VerificationNotice'
import { Button } from '@/components/ui/button'
import { Input, Select } from '@/components/ui/form-controls'
import { usePageMeta } from '@/hooks/usePageMeta'
import { publicCatalogService } from '@/services/publicCatalogService'

export function DoctorsPage() {
  usePageMeta({
    title: 'Our Doctors',
    description:
      'Search Manav Kalyan Kendra doctors by name, speciality, and department. Verified clinician details and schedules are managed dynamically.',
  })

  const [searchParams, setSearchParams] = useSearchParams()
  const initialDept = searchParams.get('department') ?? 'all'
  const [query, setQuery] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState(initialDept)
  const [specialityFilter, setSpecialityFilter] = useState('all')

  const departments = publicCatalogService.getDepartments()
  const doctors = publicCatalogService.getDoctors()

  const specialities = useMemo(
    () => Array.from(new Set(doctors.map((d) => d.specialisation))),
    [doctors],
  )

  const filteredDoctors = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return doctors.filter((doc) => {
      const matchesDept =
        departmentFilter === 'all' || doc.departmentSlug === departmentFilter
      const matchesSpeciality =
        specialityFilter === 'all' || doc.specialisation === specialityFilter
      const matchesQuery =
        normalized.length === 0 ||
        doc.name.toLowerCase().includes(normalized) ||
        doc.departmentName.toLowerCase().includes(normalized) ||
        doc.specialisation.toLowerCase().includes(normalized)
      return matchesDept && matchesSpeciality && matchesQuery
    })
  }, [doctors, departmentFilter, specialityFilter, query])

  const handleDepartmentChange = (value: string) => {
    setDepartmentFilter(value)
    if (value === 'all') {
      searchParams.delete('department')
      setSearchParams(searchParams, { replace: true })
    } else {
      setSearchParams({ department: value }, { replace: true })
    }
  }

  return (
    <div>
      <PageHeader
        eyebrow="Medical Specialists"
        title="Our Doctors"
        description="Search clinicians by doctor name, speciality, or department. Doctor profiles, available days, and consultation fees are controlled dynamically by hospital administration."
        breadcrumbs={[{ label: 'Our Doctors' }]}
      />

      <section className="py-14 bg-white">
        <div className="container-page space-y-8">
          <VerificationNotice
            title="Backend-Ready Development Placeholders"
            message="Real doctor names, schedules, and consultation fees are not hardcoded. The directory below uses clearly labelled placeholder records wired through our data service layer, ready to switch to the Laravel API in Phase 2."
          />

          {/* Search + Speciality + Department Filters */}
          <div className="grid gap-4 rounded-2xl border border-slate-200 bg-[#F4F8FB] p-4 md:grid-cols-12">
            <div className="relative md:col-span-5">
              <Search className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#64748B]" />
              <Input
                aria-label="Search doctors"
                placeholder="Search by doctor name..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="md:col-span-4">
              <Select
                aria-label="Filter by speciality"
                value={specialityFilter}
                onChange={(e) => setSpecialityFilter(e.target.value)}
              >
                <option value="all">All Specialities</option>
                {specialities.map((spec) => (
                  <option key={spec} value={spec}>
                    {spec}
                  </option>
                ))}
              </Select>
            </div>
            <div className="md:col-span-3">
              <Select
                aria-label="Filter by department"
                value={departmentFilter}
                onChange={(e) => handleDepartmentChange(e.target.value)}
              >
                <option value="all">All Departments</option>
                {departments.map((dept) => (
                  <option key={dept.id} value={dept.slug}>
                    {dept.name}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          {filteredDoctors.length === 0 ? (
            <EmptyState
              title="No matching doctor profiles found"
              description="Try clearing the search query or selecting another speciality/department."
              action={
                <Button
                  variant="outline"
                  onClick={() => {
                    setQuery('')
                    setSpecialityFilter('all')
                    handleDepartmentChange('all')
                  }}
                >
                  Reset Filters
                </Button>
              }
            />
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredDoctors.map((doc) => (
                <DoctorCard key={doc.id} doctor={doc} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
