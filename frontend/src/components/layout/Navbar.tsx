import { useState } from 'react'
import { CalendarCheck, Clock, LogIn, MapPin, Menu, Phone, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { MobileMenu } from '@/components/layout/MobileMenu'
import { Button } from '@/components/ui/button'
import { HOSPITAL_PROFILE } from '@/data/hospitalData'
import { cn } from '@/lib/utils'

const PRIMARY_NAV = [
  { label: 'Home', to: '/', end: true },
  { label: 'About Us', to: '/about' },
  { label: 'Departments', to: '/departments' },
  { label: 'Our Doctors', to: '/doctors' },
  { label: 'Trustees', to: '/trustees' },
  { label: 'Activities', to: '/activities' },
  { label: 'Contact', to: '/contact' },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'text-sm font-medium transition-colors py-2 whitespace-nowrap',
      isActive ? 'text-medical-600 font-semibold' : 'text-[#183247] hover:text-medical-600',
    )

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      {/* Top Hospital Utility Bar */}
      <div className="bg-[#183247] text-slate-200 text-xs">
        <div className="container-page flex flex-wrap items-center justify-between gap-2 py-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-teal-600" />
              <span>
                {HOSPITAL_PROFILE.addressLine}, {HOSPITAL_PROFILE.city}
              </span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-slate-300">
              <Phone className="h-3.5 w-3.5 text-teal-600" />
              <span>{HOSPITAL_PROFILE.phoneLabel}</span>
            </span>
            <span className="hidden xl:inline-flex items-center gap-1.5 text-slate-300">
              <Clock className="h-3.5 w-3.5 text-teal-600" />
              <span>{HOSPITAL_PROFILE.opdHoursLabel}</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/diagnostics" className="hidden sm:inline hover:text-white transition-colors">
              Diagnostics
            </Link>
            <Link to="/faq" className="hover:text-white transition-colors">
              Patient FAQ
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <div className="container-page flex h-18 items-center justify-between gap-4">
        {/* Left: Logo + Name + Subtitle */}
        <Link
          to="/"
          className="flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-medical-600 rounded-lg"
        >
          <div
            aria-label="Manav Kalyan Kendra Logo Placeholder"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-medical-600 text-white shadow-xs"
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
              <path
                d="M12 4.5v15M4.5 12h15"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle
                cx="12"
                cy="12"
                r="9.5"
                stroke="currentColor"
                strokeOpacity="0.4"
                strokeWidth="1.5"
              />
            </svg>
          </div>
          <div>
            <span className="block font-heading text-sm font-extrabold tracking-wide text-[#183247] sm:text-base">
              MANAV KALYAN KENDRA
            </span>
            <span className="block text-[11px] font-medium text-teal-600">
              {HOSPITAL_PROFILE.subtitle}
            </span>
          </div>
        </Link>

        {/* Center: Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-5 xl:gap-6">
          {PRIMARY_NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right: Patient Login + Book Appointment + Mobile Menu Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <Button variant="outline" size="sm" asChild className="hidden md:inline-flex">
            <Link to="/login">
              <LogIn className="h-4 w-4" />
              <span>Patient Login</span>
            </Link>
          </Button>
          <Button size="pill" asChild className="hidden sm:inline-flex">
            <Link to="/book-appointment">
              <CalendarCheck className="h-4 w-4" />
              <span>Book Appointment</span>
            </Link>
          </Button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#183247] hover:bg-surface-50 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <MobileMenu
        open={mobileOpen}
        navItems={PRIMARY_NAV}
        onClose={() => setMobileOpen(false)}
      />
    </header>
  )
}
