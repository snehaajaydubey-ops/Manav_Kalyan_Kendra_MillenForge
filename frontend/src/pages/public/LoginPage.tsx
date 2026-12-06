import { useState, type FormEvent } from 'react'
import { AlertCircle, ArrowRight, Info, Lock, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/shared/PageHeader'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input, Label } from '@/components/ui/form-controls'
import { usePageMeta } from '@/hooks/usePageMeta'
import { authService } from '@/services/authService'

export function LoginPage() {
  usePageMeta({
    title: 'Patient Login',
    description:
      'Secure OTP-based Patient Portal login for Manav Kalyan Kendra, Dahisar East, Mumbai.',
  })

  const [identifier, setIdentifier] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setNotice(null)

    const trimmed = identifier.trim()
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
    const isMobile = /^[0-9+\-\s]{10,15}$/.test(trimmed)

    if (!isEmail && !isMobile) {
      setError('Please enter a valid 10-digit mobile number or email address.')
      return
    }

    try {
      setLoading(true)
      const res = await authService.requestOtp({ identifier: trimmed, purpose: 'login' })
      setNotice(res.message)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send OTP.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <PageHeader
        eyebrow="Patient Portal"
        title="Patient Login"
        description="Sign in securely using your registered mobile number or email address via one-time passcode (OTP)."
        breadcrumbs={[{ label: 'Patient Login' }]}
      />

      <section className="py-14 bg-white">
        <div className="container-page max-w-md">
          <Card>
            <CardHeader>
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-medical-50 text-medical-600">
                <Lock className="h-5 w-5" />
              </div>
              <CardTitle>Sign in with OTP</CardTitle>
              <CardDescription>
                Server-managed HttpOnly cookie sessions protect your appointments, receipts, and
                medical reports.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              {error && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {notice && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950"
                >
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                  <span>{notice}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div>
                  <Label htmlFor="login-identifier">Mobile Number or Email *</Label>
                  <Input
                    id="login-identifier"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="e.g. 98XXXXXXXX or patient@example.com"
                    required
                  />
                </div>

                <Button type="submit" className="w-full" size="lg" disabled={loading}>
                  {loading ? 'Sending OTP...' : 'Send OTP'}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>

              <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-[#64748B]">
                <Link to="/register" className="font-semibold text-medical-600 hover:underline">
                  New patient? Register
                </Link>
                <Link to="/verify-otp" className="font-medium hover:text-[#183247]">
                  Already have an OTP?
                </Link>
              </div>

              <div className="flex items-start gap-2 rounded-xl bg-[#F4F8FB] p-3 text-xs text-[#64748B]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                <span>
                  OTPs and session tokens are never stored in browser localStorage.
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
