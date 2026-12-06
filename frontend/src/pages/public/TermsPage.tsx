import { PageHeader } from '@/components/shared/PageHeader'
import { VerificationNotice } from '@/components/shared/VerificationNotice'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { usePageMeta } from '@/hooks/usePageMeta'

const TERMS = [
  {
    title: '1. Acceptance of Terms',
    body: 'By accessing the Manav Kalyan Kendra website or digital appointment portal, you agree to abide by these Terms and Conditions and applicable hospital outpatient guidelines.',
  },
  {
    title: '2. Appointments & Slot Reservation',
    body: 'Appointment availability and consultation fees are controlled exclusively by hospital administration in the live database. Temporary slot locks during checkout are time-bound and automatically released if payment is not completed.',
  },
  {
    title: '3. Payments, Receipts & Verification',
    body: 'Online appointments are confirmed only after backend Razorpay signature or webhook verification. Digital receipts include a QR verification code; however, receipt documents alone do not confer free reconsultation eligibility.',
  },
  {
    title: '4. Reconsultation / Follow-up Policy',
    body: 'Free or subsidised reconsultation eligibility is governed by the active Consultation Policy configured by hospital management (including payment confirmation, staff-verified VISITED status, same-doctor rule, and configured validity window).',
  },
  {
    title: '5. Cancellations, Rescheduling & No-Shows',
    body: 'Cancellation, rescheduling, and refund eligibility follow hospital administrative rules and verified Razorpay refund tracking.',
  },
  {
    title: '6. Medical Emergency Disclaimer',
    body: 'Online appointment booking is intended solely for scheduled outpatient consultations. In case of an acute medical emergency, do not wait for an online slot — seek immediate emergency care.',
  },
]

export function TermsPage() {
  usePageMeta({
    title: 'Terms and Conditions',
    description:
      'Terms and conditions governing use of the Manav Kalyan Kendra website and outpatient appointment portal.',
  })
  return (
    <div>
      <PageHeader
        eyebrow="Legal & Governance"
        title="Terms and Conditions"
        description="Guidelines governing use of the Manav Kalyan Kendra website, online appointment booking, payments, and hospital services."
        breadcrumbs={[{ label: 'Terms & Conditions' }]}
      />

      <section className="py-14 bg-white">
        <div className="container-page max-w-4xl space-y-6">
          <VerificationNotice
            title="Management Approval"
            message="These operational terms reflect the planned digital appointment and billing architecture and remain subject to formal approval by Manav Kalyan Kendra management."
          />

          <div className="space-y-4">
            {TERMS.map((term) => (
              <Card key={term.title}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{term.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-relaxed text-slate-600">
                  {term.body}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
