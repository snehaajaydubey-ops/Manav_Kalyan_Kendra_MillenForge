import { useState, type FormEvent } from 'react'
import { AlertCircle, Info, UserPlus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/shared/PageHeader'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input, Label, Select } from '@/components/ui/form-controls'
import { usePageMeta } from '@/hooks/usePageMeta'
import { authService } from '@/services/authService'

export function RegisterPage() {
  usePageMeta({
    title: 'Patient Registration',
    description:
      'Register a new patient profile with mobile and email OTP verification for Manav Kalyan Kendra.',
  })

  const [fullName, setFullName] = useState('')
  const [mobile, setMobile] = useState('')
  const [email, setEmail] = useState('')
  const [dob, setDob] = useState('')
  const [gender, setGender] = useState<'male' | 'female' | 'other'>('female')
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setNotice(null)

    if (fullName.trim().length < 2) {
      setError('Please enter your full name.')
      return
    }
    if (!/^[0-9+\-\s]{10,15}$/.test(mobile.trim())) {
      setError('Please enter a valid 10-digit mobile number.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }
    if (!dob) {
      setError('Please select your date of birth.')
      return
    }

    try {
      setLoading(true)
      const res = await authService.registerPatient({
        fullName: fullName.trim(),
        mobile: mobile.trim(),
        email: email.trim(),
        dob,
        gender,
      })
      setNotice(res.message)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to register right now.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <PageHeader
        eyebrow="Patient Portal"
        title="Patient Registration"
        description="Create your patient profile using mobile number and email address with OTP verification."
        breadcrumbs={[
          { label: 'Patient Login', to: '/login' },
          { label: 'Register' },
        ]}
      />

      <section className="py-14 bg-white">
        <div className="container-page max-w-lg">
          <Card>
            <CardHeader>
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                <UserPlus className="h-5 w-5" />
              </div>
              <CardTitle>Create Patient Account</CardTitle>
              <CardDescription>
                After verification, you can also add family member profiles for dependent
                appointments.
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
                  <Label htmlFor="reg-name">Full Name *</Label>
                  <Input
                    id="reg-name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter patient full name"
                    required
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="reg-mobile">Mobile Number *</Label>
                    <Input
                      id="reg-mobile"
                      type="tel"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="e.g. 98XXXXXXXX"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="reg-email">Email Address *</Label>
                    <Input
                      id="reg-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="reg-dob">Date of Birth *</Label>
                    <Input
                      id="reg-dob"
                      type="date"
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="reg-gender">Gender *</Label>
                    <Select
                      id="reg-gender"
                      value={gender}
                      onChange={(e) =>
                        setGender(e.target.value as 'male' | 'female' | 'other')
                      }
                    >
                      <option value="female">Female</option>
                      <option value="male">Male</option>
                      <option value="other">Other</option>
                    </Select>
                  </div>
                </div>

                <Button type="submit" className="w-full" size="lg" disabled={loading}>
                  {loading ? 'Submitting...' : 'Continue & Request OTP'}
                </Button>
              </form>

              <div className="border-t border-slate-100 pt-4 text-center text-xs text-[#64748B]">
                Already registered?{' '}
                <Link to="/login" className="font-semibold text-medical-600 hover:underline">
                  Sign in with OTP
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
