import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { AboutPage } from '@/pages/public/AboutPage'
import { BookAppointmentPreviewPage } from '@/pages/public/BookAppointmentPreviewPage'
import { ContactPage } from '@/pages/public/ContactPage'
import { DepartmentDetailsPage } from '@/pages/public/DepartmentDetailsPage'
import { DepartmentsPage } from '@/pages/public/DepartmentsPage'
import { DiagnosticServicesPage } from '@/pages/public/DiagnosticServicesPage'
import { DoctorDetailsPage } from '@/pages/public/DoctorDetailsPage'
import { DoctorsPage } from '@/pages/public/DoctorsPage'
import { FaqPage } from '@/pages/public/FaqPage'
import { GalleryPage } from '@/pages/public/GalleryPage'
import { HealthCampsPage } from '@/pages/public/HealthCampsPage'
import { HealthPackagesPage } from '@/pages/public/HealthPackagesPage'
import { HomePage } from '@/pages/public/HomePage'
import { LoginPage } from '@/pages/public/LoginPage'
import { MedicalServicesPage } from '@/pages/public/MedicalServicesPage'
import { NotFoundPage } from '@/pages/public/NotFoundPage'
import { PrivacyPolicyPage } from '@/pages/public/PrivacyPolicyPage'
import { RegisterPage } from '@/pages/public/RegisterPage'
import { TermsPage } from '@/pages/public/TermsPage'
import { TrusteesPage } from '@/pages/public/TrusteesPage'
import { VerifyOtpPage } from '@/pages/public/VerifyOtpPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/trustees" element={<TrusteesPage />} />
        <Route path="/departments" element={<DepartmentsPage />} />
        <Route path="/departments/:slug" element={<DepartmentDetailsPage />} />
        <Route path="/doctors" element={<DoctorsPage />} />
        <Route path="/doctors/:slug" element={<DoctorDetailsPage />} />
        <Route path="/medical-services" element={<MedicalServicesPage />} />
        <Route path="/diagnostics" element={<DiagnosticServicesPage />} />
        <Route path="/health-packages" element={<HealthPackagesPage />} />
        <Route path="/activities" element={<HealthCampsPage />} />
        <Route path="/health-camps" element={<HealthCampsPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/verify-otp" element={<VerifyOtpPage />} />
        <Route path="/book-appointment" element={<BookAppointmentPreviewPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
