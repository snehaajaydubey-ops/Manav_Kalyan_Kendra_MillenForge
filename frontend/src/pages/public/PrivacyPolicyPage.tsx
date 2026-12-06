import { PageHeader } from '@/components/shared/PageHeader'
import { VerificationNotice } from '@/components/shared/VerificationNotice'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { usePageMeta } from '@/hooks/usePageMeta'

const SECTIONS = [
  {
    title: '1. Scope & Purpose',
    body: 'This Privacy Policy outlines how Manav Kalyan Kendra (Dahisar East, S.V. Road, Mumbai) handles personal and health-related data collected through its hospital website and digital management platform, aligned with applicable Indian privacy requirements including the Digital Personal Data Protection (DPDP) framework.',
  },
  {
    title: '2. Information Collected',
    body: 'When patient portals and booking features are active, the system collects only necessary details such as patient full name, date of birth/age, gender, mobile number, email, address, emergency contact, family member profiles added by the user, appointment records, and authorised diagnostic/clinical records.',
  },
  {
    title: '3. Authentication & Session Security',
    body: 'Patient and staff authentication relies on server-managed sessions using HttpOnly, Secure, SameSite cookies, OTP expiry/rate limits, and role-based access controls. Authentication tokens and OTPs are never stored in browser localStorage.',
  },
  {
    title: '4. Medical Reports & Confidentiality',
    body: 'Patient medical reports, prescriptions, and clinical notes are stored in private server storage and are never exposed publicly. Access is restricted strictly to the authenticated patient, authorised consulting clinicians, and permitted hospital personnel, with access events logged for audit compliance.',
  },
  {
    title: '5. Payments & Financial Records',
    body: 'Online payments are processed through Razorpay using server-side order creation, HMAC signature verification, and webhook validation. Card or UPI credentials are never stored on hospital servers.',
  },
  {
    title: '6. Patient Rights & Grievance Contact',
    body: 'Patients may request correction or updates to their profile information and review their consent preferences through hospital administration. Official grievance officer contact details will be published once verified by hospital trust management.',
  },
]

export function PrivacyPolicyPage() {
  usePageMeta({
    title: 'Privacy Policy',
    description:
      'Patient privacy policy and DPDP data protection commitments for Manav Kalyan Kendra.',
  })
  return (
    <div>
      <PageHeader
        eyebrow="Legal & Data Protection"
        title="Privacy Policy"
        description="Commitment to patient confidentiality, secure healthcare data handling, and transparent digital governance at Manav Kalyan Kendra."
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      />

      <section className="py-14 bg-white">
        <div className="container-page max-w-4xl space-y-6">
          <VerificationNotice
            title="Governance Review"
            message="This privacy framework is structured for DPDP compliance and hospital operations; final legal wording and grievance officer details are subject to review and sign-off by Manav Kalyan Kendra trust management."
          />

          <div className="space-y-4">
            {SECTIONS.map((sec) => (
              <Card key={sec.title}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{sec.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-relaxed text-slate-600">
                  {sec.body}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
