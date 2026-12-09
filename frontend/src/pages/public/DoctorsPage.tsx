import { useMemo, useState } from 'react'
import { ChevronRight, Search, Stethoscope } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import doctorsHeaderBg from '@/assets/doctors-header-bg.jpg'
import { DoctorCard } from '@/components/common/DoctorCard'
import { EmptyState } from '@/components/shared/EmptyState'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input, Select } from '@/components/ui/form-controls'
import { usePageMeta } from '@/hooks/usePageMeta'
import { QUALIFICATION_LEGEND } from '@/lib/doctorQualificationTheme'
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
        departmentFilter === 'all' ||
        publicCatalogService.matchesDepartmentSlug(doc.departmentSlug, departmentFilter)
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
      <section className="relative overflow-hidden border-b border-slate-200 py-14 sm:py-20">
        <img
          src={doctorsHeaderBg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F4F8FB]/92 via-[#F4F8FB]/65 to-white/15"
        />

        <div className="container-page relative animate-doctor-fade-up">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-500"
          >
            <Link to="/" className="transition-colors hover:text-medical-700">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-slate-400" />
            <span className="text-slate-800">Our Doctors</span>
          </nav>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-3">
              <Badge
                variant="teal"
                className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold uppercase tracking-wider"
              >
                <Stethoscope className="h-3.5 w-3.5" />
                Medical Specialists
              </Badge>
              <h1 className="text-4xl font-extrabold tracking-tight text-[#183247] sm:text-5xl">
                Our Doctors
              </h1>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="container-page space-y-8">
          {/* Search + Speciality + Department Filters */}
          <div className="grid gap-4 rounded-2xl border border-slate-200 bg-[#F4F8FB] p-5 shadow-xs md:grid-cols-12">
            <div className="relative md:col-span-5">
              <Search className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#64748B]" />
              <Input
                aria-label="Search doctors"
                placeholder="Search by doctor name..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-10 text-sm sm:text-base"
              />
            </div>
            <div className="md:col-span-4">
              <Select
                aria-label="Filter by speciality"
                value={specialityFilter}
                onChange={(e) => setSpecialityFilter(e.target.value)}
                className="text-sm sm:text-base"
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
                className="text-sm sm:text-base"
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
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm sm:text-base font-medium text-[#64748B]">
                  Showing{' '}
                  <span className="font-bold text-[#183247]">{filteredDoctors.length}</span>{' '}
                  {filteredDoctors.length === 1 ? 'doctor' : 'doctors'}
                </p>
                <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#475569]">
                  {QUALIFICATION_LEGEND.map((item) => (
                    <span key={item.label} className="inline-flex items-center gap-1.5">
                      <span className={`h-2.5 w-2.5 rounded-full ${item.dotClass}`} />
                      {item.label}
                    </span>
                  ))}
                </div>
              </div>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredDoctors.map((doc, index) => (
                  <DoctorCard key={doc.id} doctor={doc} animationIndex={index} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
