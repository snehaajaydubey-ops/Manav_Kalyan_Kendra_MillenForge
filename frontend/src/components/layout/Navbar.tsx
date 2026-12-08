import { useState } from 'react'
import { CalendarCheck, LogIn, Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import manavKalyanLogo from '@/assets/manav-kalyan-logo.png'
import { MobileMenu } from '@/components/layout/MobileMenu'
import { Button } from '@/components/ui/button'
import { HOSPITAL_PROFILE } from '@/data/hospitalData'
import { cn } from '@/lib/utils'

const PRIMARY_NAV = [
  { label: 'Home', to: '/', end: true },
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
      {/* Main Sticky Header */}
      <div className="container-page flex h-18 items-center justify-between gap-4">
        {/* Left: Logo + Name + Subtitle */}
        <Link
          to="/"
          className="flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-medical-600 rounded-lg"
        >
          <img
            src={manavKalyanLogo}
            alt="Manav Kalyan Kendra Logo"
            className="h-11 w-11 shrink-0 rounded-full object-cover shadow-xs"
          />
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
