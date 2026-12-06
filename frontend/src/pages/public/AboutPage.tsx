import {
  Building2,
  CalendarCheck,
  CheckCircle2,
  Compass,
  HeartHandshake,
  Target,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/shared/PageHeader'
import { VerificationNotice } from '@/components/shared/VerificationNotice'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { usePageMeta } from '@/hooks/usePageMeta'

const OBJECTIVES = [
  'Deliver ethical, patient-centred outpatient consultations across multiple specialities.',
  'Maintain transparent, affordable healthcare access supported by charitable trust governance.',
  'Provide reliable diagnostic investigations including pathology, X-ray, sonography, and ECG.',
  'Organise community health camps and preventive screening programmes in Dahisar East and nearby areas.',
  'Ensure patient dignity, clinical confidentiality, and clear digital record-keeping.',
]

const FACILITIES = [
  'Multispeciality Outpatient Clinics (OPD)',
  'Pathology & Clinical Laboratory Support',
  'Radiology (X-Ray & Sonography) & ECG Unit',
  'Physiotherapy & Rehabilitation Area',
  'Dental & Eye Screening Clinics',
  'Integrated AYUSH Consultation Rooms',
]

export function AboutPage() {
  usePageMeta({
    title: 'About Us',
    description:
      'Learn about Manav Kalyan Kendra — our history, vision, mission, objectives, charitable healthcare activities, community contribution, and facilities in Dahisar East, Mumbai.',
  })

  return (
    <div>
      <PageHeader
        eyebrow="About the Organisation"
        title="About Manav Kalyan Kendra"
        description="A community-oriented multispeciality and charitable healthcare institution located on S.V. Road, Dahisar East, Mumbai."
        breadcrumbs={[{ label: 'About Us' }]}
      />

      <section className="py-14 bg-white">
        <div className="container-page space-y-12">
          <VerificationNotice
            title="Verified Institutional Records"
            message="Historical founding dates, formal trust registrations, and exact statistical milestones are omitted rather than invented, and will be published via the Admin Content Management module once officially confirmed."
          />

          {/* 1. About the Organisation & 2. History */}
          <div className="grid gap-8 lg:grid-cols-12">
            <Card className="lg:col-span-6">
              <CardHeader>
                <CardTitle className="text-xl">1. About the Organisation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm leading-relaxed text-[#64748B]">
                <p>
                  Manav Kalyan Kendra is a healthcare centre in Dahisar East, S.V. Road, Mumbai,
                  dedicated to providing accessible, compassionate medical consultations and
                  diagnostic services to local families.
                </p>
                <p>
                  Guided by charitable trust principles, the organisation integrates modern
                  outpatient clinical care with preventive diagnostics and community outreach.
                </p>
              </CardContent>
            </Card>

            <Card className="lg:col-span-6">
              <CardHeader>
                <CardTitle className="text-xl">2. History &amp; Evolution</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm leading-relaxed text-[#64748B]">
                <p>
                  Established to serve the everyday outpatient and preventive healthcare needs of
                  Dahisar East and neighbouring Mumbai suburbs, Manav Kalyan Kendra has focused on
                  ethical care and community service.
                </p>
                <p>
                  Today, the institution is modernising its patient experience with a unified digital
                  platform for verified appointment booking, transparent receipts, and private
                  medical report access.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* 3. Vision & 4. Mission */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="border-medical-200 bg-[#F4F8FB]">
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-medical-600 text-white">
                  <Compass className="h-5 w-5" />
                </div>
                <CardTitle>3. Our Vision</CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-relaxed text-[#183247]">
                To be a trusted, compassionate community healthcare centre where every patient
                receives ethical, timely, and affordable medical and diagnostic care with dignity.
              </CardContent>
            </Card>

            <Card className="border-teal-200 bg-teal-50/40">
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white">
                  <Target className="h-5 w-5" />
                </div>
                <CardTitle>4. Our Mission</CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-relaxed text-[#183247]">
                To deliver coordinated multispeciality outpatient services, reliable diagnostics,
                and community outreach programmes backed by dedicated clinicians, transparent trust
                governance, and accessible systems.
              </CardContent>
            </Card>
          </div>

          {/* 5. Objectives */}
          <Card>
            <CardHeader>
              <CardTitle>5. Objectives</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="grid gap-3 sm:grid-cols-2">
                {OBJECTIVES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#183247]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* 6. Charitable Healthcare Activities & 7. Community Contribution */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                  <HeartHandshake className="h-5 w-5" />
                </div>
                <CardTitle>6. Charitable Healthcare Activities</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm leading-relaxed text-[#64748B]">
                <p>
                  Manav Kalyan Kendra conducts periodic screening camps, vision &amp; cataract check
                  drives, and accessible outpatient initiatives aimed at supporting underserved
                  residents and senior citizens.
                </p>
                <Button variant="link" asChild>
                  <Link to="/activities">Explore Camps &amp; Activities &rarr;</Link>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-medical-50 text-medical-600">
                  <Users className="h-5 w-5" />
                </div>
                <CardTitle>7. Community Contribution</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm leading-relaxed text-[#64748B]">
                <p>
                  By combining preventive health education, affordable diagnostics, and community
                  programmes on S.V. Road, Dahisar East, the centre strives to promote long-term
                  public health awareness across families.
                </p>
                <Button variant="link" asChild>
                  <Link to="/trustees">View Trustees &amp; Governance &rarr;</Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* 8. Facilities */}
          <Card className="bg-[#F4F8FB] border-slate-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-medical-600" />
                8. Facilities Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {FACILITIES.map((facility) => (
                  <div
                    key={facility}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-[#183247]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-medical-600" />
                    <span>{facility}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-[#64748B]">
                Note: Facility scope and active department schedules are subject to confirmation by
                hospital management.
              </p>
            </CardContent>
          </Card>

          {/* 9. Call to Action */}
          <div className="rounded-2xl border border-medical-200 bg-medical-600 px-6 py-8 text-white sm:px-10">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl space-y-1.5">
                <h2 className="text-2xl font-bold text-white">
                  Need an Outpatient Consultation or Diagnostic Enquiry?
                </h2>
                <p className="text-sm text-medical-100">
                  Explore our clinical departments or reach out to our Dahisar East reception desk.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button variant="secondary" size="lg" asChild>
                  <Link to="/book-appointment">
                    <CalendarCheck className="h-4 w-4" />
                    Book Appointment
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                  asChild
                >
                  <Link to="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
