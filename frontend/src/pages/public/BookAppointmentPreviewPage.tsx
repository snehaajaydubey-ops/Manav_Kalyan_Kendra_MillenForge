import { useMemo, useState, type FormEvent } from 'react'
import { AlertCircle, ArrowRight, CalendarCheck, CreditCard, Info, Lock, ShieldCheck } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { PageHeader } from '@/components/shared/PageHeader'
import { VerificationNotice } from '@/components/shared/VerificationNotice'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label, Select } from '@/components/ui/form-controls'
import { usePageMeta } from '@/hooks/usePageMeta'
import { publicCatalogService } from '@/services/publicCatalogService'

export function BookAppointmentPreviewPage() {
  usePageMeta({
    title: 'Book Appointment',
    description:
      'Select department and doctor to begin appointment booking at Manav Kalyan Kendra, Dahisar East, Mumbai.',
  })

  const [searchParams] = useSearchParams()
  const departments = publicCatalogService.getDepartments()
  const doctors = publicCatalogService.getDoctors()

  const initialDept = searchParams.get('department') ?? ''
  const initialDoctor = searchParams.get('doctor') ?? ''

  const [selectedDept, setSelectedDept] = useState(initialDept)
  const [selectedDoctor, setSelectedDoctor] = useState(initialDoctor)
  const [error, setError] = useState<string | null>(null)
  const [continued, setContinued] = useState(false)

  const filteredDoctors = useMemo(() => {
    if (!selectedDept) return doctors
    return doctors.filter((d) =>
      publicCatalogService.matchesDepartmentSlug(d.departmentSlug, selectedDept),
    )
  }, [doctors, selectedDept])

  const selectedDeptObj = departments.find((d) => d.slug === selectedDept)
  const selectedDocObj = doctors.find((d) => d.slug === selectedDoctor)

  const handleDepartmentChange = (deptSlug: string) => {
    setSelectedDept(deptSlug)
    setSelectedDoctor('')
    setContinued(false)
    setError(null)
  }

  const handleContinue = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)

    if (!selectedDept) {
      setError('Please select a department to continue.')
      return
    }
    if (filteredDoctors.length > 0 && !selectedDoctor) {
      setError('Please select a doctor from the chosen department.')
      return
    }

    setContinued(true)
  }

  return (
    <div>
      <PageHeader
        eyebrow="Online OPD Booking"
        title="Book an Appointment"
        description="Select a hospital department and clinician to prepare your outpatient appointment request."
        breadcrumbs={[{ label: 'Book Appointment' }]}
      />

      <section className="py-14 bg-white">
        <div className="container-page max-w-4xl space-y-8">
          <VerificationNotice
            title="Phase 1 Booking Entry Point"
            message="Live date/slot availability, temporary slot locking, OTP patient authentication, and Razorpay checkout will be activated in Phases 3–4 once the Laravel & MySQL backend is connected. No fake appointments are generated here."
          />

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Interactive Department + Doctor Selection */}
            <Card className="lg:col-span-7">
              <CardHeader>
                <Badge variant="medical" className="w-fit mb-2">
                  Step 1 &amp; 2 Entry
                </Badge>
                <CardTitle>Select Department &amp; Doctor</CardTitle>
                <CardDescription>
                  Doctors displayed update dynamically based on the department selected.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleContinue} className="space-y-5" noValidate>
                  {error && (
                    <div
                      role="alert"
                      className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div>
                    <Label htmlFor="booking-department">Select Department *</Label>
                    <Select
                      id="booking-department"
                      value={selectedDept}
                      onChange={(e) => handleDepartmentChange(e.target.value)}
                    >
                      <option value="">-- Choose a Department --</option>
                      {departments.map((dept) => (
                        <option key={dept.id} value={dept.slug}>
                          {dept.name}
                        </option>
                      ))}
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="booking-doctor">Select Doctor *</Label>
                    <Select
                      id="booking-doctor"
                      value={selectedDoctor}
                      onChange={(e) => {
                        setSelectedDoctor(e.target.value)
                        setContinued(false)
                        setError(null)
                      }}
                      disabled={!selectedDept || filteredDoctors.length === 0}
                    >
                      <option value="">
                        {!selectedDept
                          ? '-- Select a department first --'
                          : filteredDoctors.length === 0
                            ? '-- No placeholder doctor linked yet --'
                            : '-- Choose a Doctor --'}
                      </option>
                      {filteredDoctors.map((doc) => (
                        <option key={doc.id} value={doc.slug}>
                          {doc.name} ({doc.feeLabel})
                        </option>
                      ))}
                    </Select>
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    <CalendarCheck className="h-4 w-4" />
                    Continue
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </form>

                {continued && (
                  <div
                    role="status"
                    className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950 space-y-2"
                  >
                    <div className="flex items-center gap-2 font-semibold">
                      <Info className="h-4 w-4 shrink-0 text-amber-700" />
                      <span>Selection Ready — Backend Slot Engine Pending (Phases 3–4)</span>
                    </div>
                    <p className="text-xs leading-relaxed text-amber-900">
                      Department: <strong>{selectedDeptObj?.name}</strong>
                      {selectedDocObj && (
                        <>
                          {' '}
                          | Doctor: <strong>{selectedDocObj.name}</strong>
                        </>
                      )}
                      . Real-time slot selection, temporary reservation locking, patient OTP login,
                      and Razorpay verification connect in Phases 3–4.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Guarantees */}
            <div className="lg:col-span-5 space-y-4">
              <Card className="bg-[#F4F8FB]">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Upcoming Booking Safeguards</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-xs leading-relaxed text-[#64748B]">
                  <div className="flex items-start gap-2.5">
                    <Lock className="mt-0.5 h-4 w-4 shrink-0 text-medical-600" />
                    <p>
                      <strong className="text-[#183247]">Unified Slot Availability:</strong> Online
                      and hospital reception desks share a single database availability engine with
                      temporary slot locks.
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-medical-600" />
                    <p>
                      <strong className="text-[#183247]">Verified Razorpay Payments:</strong>{' '}
                      Appointments confirm only after backend signature &amp; webhook verification.
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                    <p>
                      <strong className="text-[#183247]">Admin-Controlled Tariffs:</strong>{' '}
                      Consultation fees and reconsultation policies are enforced server-side.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Button variant="outline" className="w-full" asChild>
                <Link to="/contact">Contact Reception Desk</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
