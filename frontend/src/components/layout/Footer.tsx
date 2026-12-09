import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import manavKalyanLogo from '@/assets/manav-kalyan-logo.png'
import { HOSPITAL_PROFILE } from '@/data/hospitalData'
import { publicCatalogService } from '@/services/publicCatalogService'

const AMBULANCE_NUMBERS = [
  { display: '98926 99518', href: 'tel:+919892699518' },
  { display: '98921 71188', href: 'tel:+919892171188' },
  { display: '98212 89083', href: 'tel:+919821289083' },
  { display: '98212 98086', href: 'tel:+919821298086' },
]

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const featuredDepts = publicCatalogService.getDepartments().slice(0, 6)

  return (
    <footer className="border-t border-slate-200 bg-[#183247] text-slate-300">
      <div className="container-page py-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo, Name, Intro */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={manavKalyanLogo}
                alt="Manav Kalyan Kendra Logo"
                className="h-11 w-11 shrink-0 rounded-full bg-white object-cover shadow-xs"
              />
              <div>
                <h3 className="font-heading text-base font-bold text-white">
                  MANAV KALYAN KENDRA
                </h3>
                <p className="text-xs font-medium text-teal-100">
                  {HOSPITAL_PROFILE.subtitle}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              Committed to providing accessible, quality healthcare, outpatient consultations,
              diagnostics, and community wellness services in Dahisar East, Mumbai.
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/40 px-3 py-2 text-xs text-slate-200">
              <ShieldCheck className="h-4 w-4 text-teal-600 shrink-0" />
              <span>Social media channels: Pending hospital verification</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/trustees" className="hover:text-white transition-colors">
                  Trustees &amp; Management
                </Link>
              </li>
              <li>
                <Link to="/doctors" className="hover:text-white transition-colors">
                  Our Doctors
                </Link>
              </li>
              <li>
                <Link to="/diagnostics" className="hover:text-white transition-colors">
                  Diagnostic Services
                </Link>
              </li>
              <li>
                <Link to="/activities" className="hover:text-white transition-colors">
                  Activities &amp; Health Camps
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">
                  Patient Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Departments
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {featuredDepts.map((dept) => (
                <li key={dept.id}>
                  <Link
                    to={`/departments/${dept.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {dept.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/departments" className="font-medium text-teal-100 hover:text-white">
                  View All Departments &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Address */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact &amp; Address
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                <span>
                  {HOSPITAL_PROFILE.name}, {HOSPITAL_PROFILE.addressLine},{' '}
                  {HOSPITAL_PROFILE.city}, {HOSPITAL_PROFILE.state},{' '}
                  {HOSPITAL_PROFILE.country}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-teal-100">
                    Ambulance Contact No.
                  </p>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                    {AMBULANCE_NUMBERS.map((num) => (
                      <a
                        key={num.display}
                        href={num.href}
                        className="hover:text-white transition-colors whitespace-nowrap"
                      >
                        {num.display}
                      </a>
                    ))}
                  </div>
                  <p className="text-xs text-slate-400">
                    I.C.C.U., Sample &amp; Hearse Ambulance Available
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                <span>{HOSPITAL_PROFILE.emailLabel}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-slate-700/80 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {CURRENT_YEAR} {HOSPITAL_PROFILE.name}. All rights reserved. Developed by
            MillenForge.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/faq" className="hover:text-white transition-colors">
              FAQ
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
