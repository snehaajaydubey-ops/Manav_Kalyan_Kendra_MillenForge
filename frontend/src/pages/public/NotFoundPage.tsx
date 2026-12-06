import { Home } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export function NotFoundPage() {
  return (
    <section className="py-24 bg-white">
      <div className="container-page max-w-lg text-center space-y-5">
        <p className="text-sm font-semibold uppercase tracking-wider text-medical-600">
          404 &bull; Page Not Found
        </p>
        <h1 className="text-3xl font-bold text-slate-900">
          The requested page could not be found
        </h1>
        <p className="text-sm leading-relaxed text-slate-600">
          Please check the web address or return to the Manav Kalyan Kendra home page to browse
          departments, doctors, diagnostics, or contact details.
        </p>
        <div className="pt-2">
          <Button asChild>
            <Link to="/">
              <Home className="h-4 w-4" />
              Return to Home
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
