import { DEPARTMENTS } from '@/data/departmentsData'
import {
  DIAGNOSTIC_SERVICES,
  DOCTORS_DIRECTORY_PLACEHOLDERS,
  FAQS,
  GALLERY_ITEMS,
  HEALTH_CAMPS,
  HEALTH_PACKAGES,
  HOSPITAL_PROFILE,
  MEDICAL_SERVICES,
  PROPOSED_SERVICES_PENDING_CONFIRMATION,
  TRUSTEES_PLACEHOLDER,
} from '@/data/hospitalData'

const DEPARTMENT_SLUG_ALIASES: Record<string, string[]> = {
  'consulting-physician': ['consulting-physician', 'general-medicine'],
  'chest-tb': ['chest-tb', 'general-medicine'],
  'diabetic-physician': ['diabetic-physician', 'general-medicine'],
  cardiologist: ['cardiologist', 'cardiology'],
  '2d-echo': ['2d-echo', 'cardiology'],
  skin: ['skin', 'dermatology'],
  orthopaedic: ['orthopaedic', 'orthopaedics'],
  'arthroscopy-knee-and-shoulder': ['arthroscopy-knee-and-shoulder', 'orthopaedics'],
  'spine-specialist': ['spine-specialist', 'orthopaedics'],
  'paediatric-orthopaedic': ['paediatric-orthopaedic', 'orthopaedics'],
  'ortho-onco': ['ortho-onco', 'orthopaedics', 'oncology'],
  paediatric: ['paediatric', 'paediatrics'],
  gastrology: ['gastrology', 'gastroenterology'],
  nephrologist: ['nephrologist', 'nephrology'],
  'neuro-physician': ['neuro-physician', 'neurology'],
  'neuro-surgeon': ['neuro-surgeon', 'neurology'],
  'cancer-surgeon': ['cancer-surgeon', 'oncology'],
  'chemo-radiation-therapy': ['chemo-radiation-therapy', 'oncology'],
  'ent-onco': ['ent-onco', 'ent', 'oncology'],
  psychiatrist: ['psychiatrist', 'psychiatry'],
  psychologist: ['psychologist', 'psychiatry'],
  'xray-reporting': ['xray-reporting', 'radiology'],
  sonography: ['sonography', 'radiology'],
  'uro-surgeon': ['uro-surgeon', 'urology'],
  'dental-root-canal': ['dental-root-canal', 'dental'],
  'dental-orthodontist': ['dental-orthodontist', 'dental'],
  'oral-surgeon': ['oral-surgeon', 'dental'],
  'dental-scaling': ['dental-scaling', 'dental'],
  periodontics: ['periodontics', 'dental'],
  pedodontics: ['pedodontics', 'dental'],
  prosthodontics: ['prosthodontics', 'dental'],
  oculoplasty: ['oculoplasty', 'ophthalmology'],
  retina: ['retina', 'ophthalmology'],
  'piles-ayurvedic': ['piles-ayurvedic', 'ayurveda'],
}

function matchesDepartmentSlug(doctorDeptSlug: string, targetDeptSlug: string): boolean {
  if (doctorDeptSlug === targetDeptSlug) return true
  const aliases = DEPARTMENT_SLUG_ALIASES[targetDeptSlug]
  return aliases ? aliases.includes(doctorDeptSlug) : false
}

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
  getRelatedDepartments: (slug: string, limit = 3) => {
    const current = DEPARTMENTS.find((dept) => dept.slug === slug)
    if (!current) return DEPARTMENTS.filter((dept) => dept.isActive).slice(0, limit)
    const sameGroup = DEPARTMENTS.filter(
      (dept) =>
        dept.isActive &&
        dept.slug !== slug &&
        (dept.sectionGroup === current.sectionGroup || dept.filterGroup === current.filterGroup),
    )
    const others = DEPARTMENTS.filter(
      (dept) =>
        dept.isActive &&
        dept.slug !== slug &&
        !sameGroup.some((item) => item.slug === dept.slug),
    )
    return [...sameGroup, ...others].slice(0, limit)
  },
  getProposedServicesPendingConfirmation: () => PROPOSED_SERVICES_PENDING_CONFIRMATION,
  getDoctors: () => DOCTORS_DIRECTORY_PLACEHOLDERS.filter((doc) => doc.isActive),
  getDoctorBySlug: (slug: string) =>
    DOCTORS_DIRECTORY_PLACEHOLDERS.find((doc) => doc.slug === slug && doc.isActive),
  matchesDepartmentSlug,
  getDoctorsByDepartmentSlug: (departmentSlug: string) =>
    DOCTORS_DIRECTORY_PLACEHOLDERS.filter(
      (doc) => doc.isActive && matchesDepartmentSlug(doc.departmentSlug, departmentSlug),
    ),
  getTrustees: () => TRUSTEES_PLACEHOLDER,
  getMedicalServices: () => MEDICAL_SERVICES,
  getDiagnosticServices: () => DIAGNOSTIC_SERVICES,
  getHealthPackages: () => HEALTH_PACKAGES,
  getHealthCamps: () => HEALTH_CAMPS,
  getGalleryItems: () => GALLERY_ITEMS,
  getFaqs: () => FAQS,
}
