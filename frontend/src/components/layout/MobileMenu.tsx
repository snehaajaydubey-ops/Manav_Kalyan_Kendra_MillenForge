import { CalendarCheck, LogIn } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface NavItem {
  label: string
  to: string
  end?: boolean
}

interface MobileMenuProps {
  open: boolean
  navItems: NavItem[]
  onClose: () => void
}

export function MobileMenu({ open, navItems, onClose }: MobileMenuProps) {
  if (!open) return null

  return (
    <div className="lg:hidden border-t border-slate-200 bg-white shadow-sm">
      <div className="container-page py-4 space-y-4">
        <nav aria-label="Mobile navigation" className="grid gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-medical-50 text-medical-600 font-semibold'
                    : 'text-[#183247] hover:bg-surface-50',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="grid gap-2.5 border-t border-slate-100 pt-3 sm:grid-cols-2">
          <Button variant="outline" size="default" asChild className="w-full">
            <Link to="/login" onClick={onClose}>
              <LogIn className="h-4 w-4" />
              Patient Login
            </Link>
          </Button>
          <Button size="default" asChild className="w-full">
            <Link to="/book-appointment" onClick={onClose}>
              <CalendarCheck className="h-4 w-4" />
              Book Appointment
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
