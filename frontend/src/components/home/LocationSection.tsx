import { Building2, Clock, Mail, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { MapEmbed } from '@/components/shared/MapEmbed'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { HOSPITAL_PROFILE } from '@/data/hospitalData'

export function LocationSection() {
  return (
    <section className="border-t border-slate-200 bg-[#F4F8FB] py-16">
      <div className="container-page grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5 space-y-5">
          <SectionHeading
            eyebrow="Hospital Location"
            title="Visit Manav Kalyan Kendra"
            description="Located on S.V. Road in Dahisar East, Mumbai, Maharashtra, India."
          />

          <Card>
            <CardContent className="pt-6 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-medical-600" />
                <div>
                  <p className="font-semibold text-[#183247]">{HOSPITAL_PROFILE.name}</p>
                  <p className="text-[#64748B]">
                    {HOSPITAL_PROFILE.addressLine}, {HOSPITAL_PROFILE.city},{' '}
                    {HOSPITAL_PROFILE.state}, {HOSPITAL_PROFILE.country}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-medical-600" />
                <div>
                  <p className="font-semibold text-[#183247]">Phone</p>
                  <p className="text-[#64748B]">{HOSPITAL_PROFILE.phoneLabel}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-medical-600" />
                <div>
                  <p className="font-semibold text-[#183247]">Email</p>
                  <p className="text-[#64748B]">{HOSPITAL_PROFILE.emailLabel}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-medical-600" />
                <div>
                  <p className="font-semibold text-[#183247]">OPD Timings</p>
                  <p className="text-[#64748B]">{HOSPITAL_PROFILE.opdHoursLabel}</p>
                </div>
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
                <Button asChild>
                  <Link to="/contact">Contact Us</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/book-appointment">Book Appointment</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-7">
          <MapEmbed heightClass="h-96" />
        </div>
      </div>
    </section>
  )
}
