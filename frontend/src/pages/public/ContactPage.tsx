import { useState, type FormEvent } from 'react'
import { AlertCircle, CheckCircle2, Clock, Info, Mail, MapPin, Phone } from 'lucide-react'
import { MapEmbed } from '@/components/shared/MapEmbed'
import { PageHeader } from '@/components/shared/PageHeader'
import { VerificationNotice } from '@/components/shared/VerificationNotice'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input, Label, Select, Textarea } from '@/components/ui/form-controls'
import { HOSPITAL_PROFILE } from '@/data/hospitalData'
import { usePageMeta } from '@/hooks/usePageMeta'
import {
  submitContactEnquiry,
  type ServiceSubmissionResult,
} from '@/services/contactService'

interface EnquiryFormState {
  name: string
  phone: string
  email: string
  subject: string
  message: string
}

export function ContactPage() {
  usePageMeta({
    title: 'Contact Us',
    description:
      'Contact Manav Kalyan Kendra, Dahisar East, S.V. Road, Mumbai. View location map, directions, and send a patient or community enquiry.',
  })

  const [form, setForm] = useState<EnquiryFormState>({
    name: '',
    phone: '',
    email: '',
    subject: 'OPD Appointment Enquiry',
    message: '',
  })
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState<ServiceSubmissionResult | null>(null)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setResult(null)

    if (form.name.trim().length < 2) {
      setError('Please enter your full name.')
      return
    }
    if (!/^[0-9+\-\s]{8,15}$/.test(form.phone.trim())) {
      setError('Please enter a valid mobile number (8–15 digits).')
      return
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.')
      return
    }
    if (form.message.trim().length < 10) {
      setError('Please enter an enquiry message of at least 10 characters.')
      return
    }

    try {
      setSubmitting(true)
      const outcome = await submitContactEnquiry({
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim() || undefined,
        subject: form.subject,
        message: form.message.trim(),
      })
      setResult(outcome)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit enquiry.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <PageHeader
        eyebrow="Get in Touch"
        title="Contact Us"
        description="Reach Manav Kalyan Kendra on S.V. Road, Dahisar East, Mumbai for outpatient enquiries, diagnostics, and community health outreach."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="py-14 bg-white">
        <div className="container-page space-y-10">
          <VerificationNotice
            title="Verified Contact Details Pending"
            message="Official telephone extensions, email IDs, and OPD timings are marked pending verification until confirmed by hospital administration."
          />

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Hospital Details */}
            <div className="lg:col-span-5 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Hospital Address &amp; Desk Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-5 text-sm text-[#64748B]">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-medical-600" />
                    <div>
                      <p className="font-semibold text-[#183247]">{HOSPITAL_PROFILE.name}</p>
                      <p>
                        {HOSPITAL_PROFILE.addressLine}, {HOSPITAL_PROFILE.city},{' '}
                        {HOSPITAL_PROFILE.state}, {HOSPITAL_PROFILE.country}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-medical-600" />
                    <div>
                      <p className="font-semibold text-[#183247]">Reception Phone</p>
                      <p>{HOSPITAL_PROFILE.phoneLabel}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-medical-600" />
                    <div>
                      <p className="font-semibold text-[#183247]">Official Email</p>
                      <p>{HOSPITAL_PROFILE.emailLabel}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-medical-600" />
                    <div>
                      <p className="font-semibold text-[#183247]">OPD Timings</p>
                      <p>{HOSPITAL_PROFILE.opdHoursLabel}</p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs leading-relaxed text-amber-950">
                    <strong>Medical Emergency Notice:</strong> {HOSPITAL_PROFILE.emergencyNote}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Enquiry Form */}
            <div className="lg:col-span-7">
              <Card>
                <CardHeader>
                  <CardTitle>Send an Enquiry</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {result && result.status === 'submitted' && (
                    <div
                      role="status"
                      className="flex items-start gap-3 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-950"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
                      <span>{result.message}</span>
                    </div>
                  )}

                  {result && result.status === 'backend_not_connected' && (
                    <div
                      role="status"
                      className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950"
                    >
                      <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                      <div>
                        <p className="font-semibold">Development Notice (Backend Not Connected)</p>
                        <p className="mt-1 text-amber-900">{result.message}</p>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    {error && (
                      <div
                        role="alert"
                        className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <span>{error}</span>
                      </div>
                    )}

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label htmlFor="contact-name">Name *</Label>
                        <Input
                          id="contact-name"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Enter your full name"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="contact-phone">Mobile Number *</Label>
                        <Input
                          id="contact-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="e.g. 98XXXXXXXX"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label htmlFor="contact-email">Email</Label>
                        <Input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="name@example.com"
                        />
                      </div>
                      <div>
                        <Label htmlFor="contact-subject">Subject</Label>
                        <Select
                          id="contact-subject"
                          value={form.subject}
                          onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        >
                          <option>OPD Appointment Enquiry</option>
                          <option>Diagnostic Test / Package Information</option>
                          <option>Health Camps &amp; Charitable Outreach</option>
                          <option>General Feedback / Administration</option>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="contact-message">Message *</Label>
                      <Textarea
                        id="contact-message"
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Please avoid sharing sensitive medical records in this public form."
                        required
                      />
                    </div>

                    <Button type="submit" size="lg" disabled={submitting}>
                      {submitting ? 'Validating...' : 'Submit Enquiry'}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>

          <MapEmbed heightClass="h-96" />
        </div>
      </section>
    </div>
  )
}
