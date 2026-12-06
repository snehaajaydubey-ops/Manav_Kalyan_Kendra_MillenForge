import { ActivitiesPreview } from '@/components/home/ActivitiesPreview'
import { DepartmentsPreview } from '@/components/home/DepartmentsPreview'
import { DiagnosticServicesSection } from '@/components/home/DiagnosticServicesSection'
import { DoctorsPreview } from '@/components/home/DoctorsPreview'
import { Hero } from '@/components/home/Hero'
import { HospitalIntro } from '@/components/home/HospitalIntro'
import { LocationSection } from '@/components/home/LocationSection'
import { PatientInfoSection } from '@/components/home/PatientInfoSection'
import { WhyChooseUs } from '@/components/home/WhyChooseUs'
import { usePageMeta } from '@/hooks/usePageMeta'

export function HomePage() {
  usePageMeta({
    title: 'Compassionate Healthcare for Every Life',
    description:
      'Manav Kalyan Kendra, Dahisar East, S.V. Road, Mumbai — Accessible multispeciality outpatient care, diagnostic services, health camps, and community wellness.',
  })

  return (
    <div>
      <Hero />
      <HospitalIntro />
      <DepartmentsPreview />
      <WhyChooseUs />
      <DoctorsPreview />
      <DiagnosticServicesSection />
      <ActivitiesPreview />
      <PatientInfoSection />
      <LocationSection />
    </div>
  )
}
