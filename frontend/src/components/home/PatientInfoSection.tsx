import { AlertCircle, CalendarCheck, Clock, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { HOSPITAL_PROFILE } from '@/data/hospitalData'

export function PatientInfoSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container-page space-y-8">
        <SectionHeading
          eyebrow="Patient Information"
          title="OPD &amp; Appointment Guidelines"
          description="Key information for visiting patients. All hospital timings and notices will be editable through the Admin Panel."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CalendarCheck className="h-5 w-5 text-medical-600 mb-2" />
              <CardTitle className="text-base">Appointment Booking</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-[#64748B]">
              <p>
                Select your department and doctor to view the upcoming online booking flow or
                contact reception for walk-in assistance.
              </p>
              <Button variant="link" asChild>
                <Link to="/book-appointment">Go to Booking Entry &rarr;</Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <Clock className="h-5 w-5 text-teal-600 mb-2" />
              <CardTitle className="text-base">OPD Timings</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-[#64748B] space-y-2">
              <p>{HOSPITAL_PROFILE.opdHoursLabel}</p>
              <p className="text-xs">
                Doctor-specific schedules will load dynamically once configured in Admin.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <Phone className="h-5 w-5 text-medical-600 mb-2" />
              <CardTitle className="text-base">Hospital Contact</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-[#64748B] space-y-1.5">
              <p>{HOSPITAL_PROFILE.phoneLabel}</p>
              <p>{HOSPITAL_PROFILE.emailLabel}</p>
              <Button variant="link" asChild>
                <Link to="/contact">Contact Desk &rarr;</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-amber-200 bg-amber-50/60">
            <CardHeader className="pb-2">
              <AlertCircle className="h-5 w-5 text-amber-700 mb-2" />
              <CardTitle className="text-base text-amber-950">Important Notices</CardTitle>
            </CardHeader>
            <CardContent className="text-xs leading-relaxed text-amber-900 space-y-2">
              <p>
                Published FAQ material references an 8-day consultation validity policy, subject to
                confirmation by hospital management.
              </p>
              <p>{HOSPITAL_PROFILE.emergencyNote}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
