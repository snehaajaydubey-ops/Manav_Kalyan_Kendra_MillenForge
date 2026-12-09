export type DepartmentCategory = 'allopathic' | 'ayush' | 'diagnostics' | 'allied'

export type DepartmentFilterGroup =
  | 'medical'
  | 'surgical'
  | 'diagnostics'
  | 'alternative'

export type DepartmentSectionGroup =
  | 'medical_specialities'
  | 'eye_ent_onco'
  | 'surgical_super_speciality'
  | 'orthopaedics_rehab'
  | 'dental_specialities'
  | 'diagnostic_services'
  | 'alternative_wellness'

export type TrusteeGroup = 'board' | 'donor' | 'advisory'

export interface HospitalProfile {
  name: string
  subtitle: string
  tagline: string
  addressLine: string
  city: string
  state: string
  country: string
  opdHoursLabel: string
  opdHoursVerified: boolean
  phoneLabel: string
  phoneVerified: boolean
  emailLabel: string
  emailVerified: boolean
  emergencyNote: string
  mapsQuery: string
}

export interface Department {
  id: string
  deptCode: string
  slug: string
  name: string
  category: DepartmentCategory
  filterGroup: DepartmentFilterGroup
  sectionGroup: DepartmentSectionGroup
  appointmentOnly?: boolean
  summary: string
  overview: string
  conditionsAddressed: string[]
  services: string[]
  faqs: Array<{ question: string; answer: string }>
  imageUrl: string
  imageAlt: string
  iconName: string
  isActive: boolean
  isVerifiedReference: boolean
}

export interface ProposedServiceNoticeItem {
  name: string
  sectionGroup: DepartmentSectionGroup
  statusLabel: string
}

export interface DoctorDirectoryEntry {
  id: string
  slug: string
  doctorCode: string
  name: string
  isPlaceholder: boolean
  departmentSlug: string
  departmentName: string
  qualification: string
  specialisation: string
  experienceLabel: string
  registrationLabel: string
  feeLabel: string
  availabilityLabel: string
  biography: string
  isActive: boolean
}

export interface TrusteeEntry {
  id: string
  group: TrusteeGroup
  name: string
  designation: string
  biography: string
  professionalDetails: string
  isPlaceholder: boolean
}

export interface MedicalServiceItem {
  id: string
  title: string
  category: string
  description: string
  highlights: string[]
  isSubjectToVerification: boolean
}

export interface DiagnosticServiceItem {
  id: string
  name: string
  category: 'pathology' | 'radiology' | 'cardiology' | 'other'
  description: string
  preparation: string
  priceLabel: string
  turnaroundLabel: string
  isSubjectToVerification: boolean
}

export interface HealthPackageItem {
  id: string
  name: string
  targetGroup: string
  description: string
  includedTests: string[]
  priceLabel: string
  isSubjectToVerification: boolean
}

export interface HealthCampItem {
  id: string
  title: string
  category: 'camp' | 'charitable' | 'awareness' | 'community'
  scheduleLabel: string
  locationLabel: string
  summary: string
  isPlaceholder: boolean
}

export interface GalleryItem {
  id: string
  title: string
  category: 'facility' | 'diagnostics' | 'camps' | 'community'
  caption: string
  imageUrl?: string
  isPlaceholder: boolean
}

export interface FaqItem {
  id: string
  category: string
  question: string
  answer: string
  verificationNote?: string
}
