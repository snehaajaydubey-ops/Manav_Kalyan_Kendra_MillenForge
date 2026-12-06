import { useState, type FormEvent } from 'react'
import { AlertCircle, Info, KeyRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/shared/PageHeader'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input, Label } from '@/components/ui/form-controls'
import { usePageMeta } from '@/hooks/usePageMeta'
import { authService } from '@/services/authService'

export function VerifyOtpPage() {
  usePageMeta({
    title: 'Verify OTP',
    description:
      'Enter your one-time passcode to complete secure sign-in for Manav Kalyan Kendra Patient Portal.',
  })

  const [identifier, setIdentifier] = useState('')
  const [otp, setOtp] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setNotice(null)

    if (identifier.trim().length < 5) {
      setError('Please enter the mobile number or email used to request the OTP.')
      return
    }
    if (!/^\d{6}$/.test(otp.trim())) {
      setError('Please enter a valid 6-digit numeric OTP.')
      return
    }

    try {
      setLoading(true)
      const res = await authService.verifyOtp({
        identifier: identifier.trim(),
        otp: otp.trim(),
        purpose: 'login',
      })
      setNotice(res.message)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'OTP verification failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <PageHeader
        eyebrow="Patient Portal"
        title="Verify OTP"
        description="Enter the 6-digit one-time passcode sent to your mobile number or email."
        breadcrumbs={[
          { label: 'Patient Login', to: '/login' },
          { label: 'Verify OTP' },
        ]}
      />

      <section className="py-14 bg-white">
        <div className="container-page max-w-md">
          <Card>
            <CardHeader>
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-medical-50 text-medical-600">
                <KeyRound className="h-5 w-5" />
              </div>
              <CardTitle>OTP Verification</CardTitle>
              <CardDescription>
                One-time passcodes expire automatically and enforce server-side resend limits.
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
                  <Label htmlFor="otp-identifier">Mobile Number or Email *</Label>
                  <Input
                    id="otp-identifier"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="Enter registered mobile or email"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="otp-code">6-Digit OTP *</Label>
                  <Input
                    id="otp-code"
                    inputMode="numeric"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="Enter 6-digit code"
                    required
                  />
                </div>

                <Button type="submit" className="w-full" size="lg" disabled={loading}>
                  {loading ? 'Verifying...' : 'Verify & Continue'}
                </Button>
              </form>

              <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-[#64748B]">
                <Link to="/login" className="font-semibold text-medical-600 hover:underline">
                  &larr; Back to Login
                </Link>
                <Link to="/register" className="hover:text-[#183247]">
                  Need an account?
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
