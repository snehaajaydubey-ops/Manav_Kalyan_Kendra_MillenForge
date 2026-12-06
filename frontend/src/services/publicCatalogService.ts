import {
  DEPARTMENTS,
  DIAGNOSTIC_SERVICES,
  DOCTORS_DIRECTORY_PLACEHOLDERS,
  FAQS,
  GALLERY_ITEMS,
  HEALTH_CAMPS,
  HEALTH_PACKAGES,
  HOSPITAL_PROFILE,
  MEDICAL_SERVICES,
  TRUSTEES_PLACEHOLDER,
} from '@/data/hospitalData'

/**
 * Phase 1 public catalog service.
 * Phase 2 will fetch directly from Laravel REST API endpoints (`/api/v1/public/*`).
 */
export const publicCatalogService = {
  getHospitalProfile: () => HOSPITAL_PROFILE,
  getDepartments: () => DEPARTMENTS.filter((dept) => dept.isActive),
  getAllDepartments: () => DEPARTMENTS,
  getDepartmentBySlug: (slug: string) =>
    DEPARTMENTS.find((dept) => dept.slug === slug && dept.isActive),
  getDoctors: () => DOCTORS_DIRECTORY_PLACEHOLDERS.filter((doc) => doc.isActive),
  getDoctorBySlug: (slug: string) =>
    DOCTORS_DIRECTORY_PLACEHOLDERS.find((doc) => doc.slug === slug && doc.isActive),
  getDoctorsByDepartmentSlug: (departmentSlug: string) =>
    DOCTORS_DIRECTORY_PLACEHOLDERS.filter(
      (doc) => doc.departmentSlug === departmentSlug && doc.isActive,
    ),
  getTrustees: () => TRUSTEES_PLACEHOLDER,
  getMedicalServices: () => MEDICAL_SERVICES,
  getDiagnosticServices: () => DIAGNOSTIC_SERVICES,
  getHealthPackages: () => HEALTH_PACKAGES,
  getHealthCamps: () => HEALTH_CAMPS,
  getGalleryItems: () => GALLERY_ITEMS,
  getFaqs: () => FAQS,
}
