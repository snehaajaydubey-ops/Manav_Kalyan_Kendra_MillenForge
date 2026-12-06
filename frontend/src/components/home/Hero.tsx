import { ArrowRight, Building2, CalendarCheck, Clock, MapPin, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { HOSPITAL_PROFILE } from '@/data/hospitalData'

export function Hero() {
  return (
    <section className="border-b border-slate-200 bg-gradient-to-b from-[#F4F8FB] via-white to-white py-12 sm:py-16 lg:py-20">
      <div className="container-page grid items-center gap-10 lg:grid-cols-12">
        {/* Left Copy */}
        <div className="lg:col-span-7 space-y-6">
          <Badge variant="medical" className="px-3.5 py-1.5 text-xs">
            <ShieldCheck className="h-3.5 w-3.5 text-medical-600" />
            <span>Manav Kalyan Kendra &bull; Dahisar East, S.V. Road, Mumbai</span>
          </Badge>

          <h1 className="text-3xl font-extrabold tracking-tight text-[#183247] sm:text-5xl lg:text-[52px] lg:leading-[1.12]">
            Compassionate Healthcare for{' '}
            <span className="text-medical-600">Every Life</span>
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-[#64748B] sm:text-lg">
            Committed to providing accessible, quality healthcare and community wellness
            services.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <Button size="lg" className="rounded-full px-7" asChild>
              <Link to="/book-appointment">
                <CalendarCheck className="h-5 w-5" />
                Book an Appointment
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="rounded-full px-7" asChild>
              <Link to="/medical-services">
                Explore Our Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Right Authentic Campus Visual Frame (no misleading foreign stock imagery) */}
        <div className="lg:col-span-5">
          <Card className="overflow-hidden border-slate-200 bg-white shadow-md">
            <div className="border-b border-slate-200 bg-[#F4F8FB] p-6">
              <div className="flex items-center justify-between gap-2 mb-4">
                <Badge variant="teal">Healthcare with Compassion</Badge>
                <span className="text-xs font-medium text-[#64748B]">Dahisar East</span>
              </div>
              <div className="flex items-center justify-center rounded-xl border border-dashed border-medical-200 bg-white py-10 px-6 text-center">
                <div className="space-y-2.5">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-medical-50 text-medical-600">
                    <Building2 className="h-7 w-7" />
                  </div>
                  <p className="text-sm font-semibold text-[#183247]">
                    Manav Kalyan Kendra Hospital Campus
                  </p>
                  <p className="text-xs text-[#64748B] max-w-xs mx-auto">
                    Verified hospital exterior &amp; outpatient photography placeholder — uploaded by
                    hospital administration.
                  </p>
                </div>
              </div>
            </div>

            <CardContent className="pt-5 space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-medical-600" />
                <span className="text-[#183247]">
                  {HOSPITAL_PROFILE.addressLine}, {HOSPITAL_PROFILE.city},{' '}
                  {HOSPITAL_PROFILE.state}
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                <span className="text-[#64748B]">{HOSPITAL_PROFILE.opdHoursLabel}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
