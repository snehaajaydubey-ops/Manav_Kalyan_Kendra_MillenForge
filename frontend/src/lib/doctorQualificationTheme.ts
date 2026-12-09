export interface QualificationTheme {
  tierLabel: string
  cardClass: string
  accentBarClass: string
  avatarClass: string
  badgeClass: string
  infoBoxClass: string
  iconClass: string
  buttonClass: string
}

const THEMES: Record<
  'superSpecialist' | 'physicianMd' | 'surgicalSpecialist' | 'ayushHolistic' | 'alliedPrimary',
  QualificationTheme
> = {
  superSpecialist: {
    tierLabel: 'Super Specialist (DM / MCh / PhD)',
    cardClass:
      'border-indigo-200/90 bg-gradient-to-br from-indigo-50/90 via-white to-medical-50/70 hover:border-indigo-300',
    accentBarClass: 'from-indigo-600 via-medical-600 to-indigo-500',
    avatarClass: 'border-indigo-200 bg-gradient-to-br from-indigo-100 to-medical-100 text-indigo-700',
    badgeClass: 'border-indigo-200 bg-indigo-100/90 text-indigo-800',
    infoBoxClass: 'border-indigo-100 bg-indigo-50/75 group-hover:bg-indigo-100/60',
    iconClass: 'text-indigo-600',
    buttonClass:
      'border-indigo-600 text-indigo-700 hover:bg-indigo-600 hover:text-white',
  },
  physicianMd: {
    tierLabel: 'Medical Post-Graduate (MD)',
    cardClass:
      'border-medical-200/90 bg-gradient-to-br from-medical-50/95 via-white to-sky-50/75 hover:border-medical-300',
    accentBarClass: 'from-medical-600 via-sky-500 to-medical-500',
    avatarClass: 'border-medical-200 bg-gradient-to-br from-medical-100 to-sky-100 text-medical-700',
    badgeClass: 'border-medical-200 bg-medical-100/90 text-medical-800',
    infoBoxClass: 'border-medical-100 bg-medical-50/85 group-hover:bg-medical-100/60',
    iconClass: 'text-medical-600',
    buttonClass:
      'border-medical-600 text-medical-700 hover:bg-medical-600 hover:text-white',
  },
  surgicalSpecialist: {
    tierLabel: 'Surgical & Specialist (MS / DNB / MDS)',
    cardClass:
      'border-teal-200/90 bg-gradient-to-br from-teal-50/90 via-white to-emerald-50/55 hover:border-teal-300',
    accentBarClass: 'from-teal-600 via-emerald-500 to-teal-500',
    avatarClass: 'border-teal-200 bg-gradient-to-br from-teal-100 to-emerald-50 text-teal-700',
    badgeClass: 'border-teal-200 bg-teal-100/90 text-teal-800',
    infoBoxClass: 'border-teal-100 bg-teal-50/75 group-hover:bg-teal-100/60',
    iconClass: 'text-teal-600',
    buttonClass:
      'border-teal-600 text-teal-700 hover:bg-teal-600 hover:text-white',
  },
  ayushHolistic: {
    tierLabel: 'AYUSH & Holistic (BHMS / DHMS / Ayurvedic)',
    cardClass:
      'border-emerald-200/90 bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/60 hover:border-emerald-300',
    accentBarClass: 'from-emerald-600 via-teal-500 to-emerald-500',
    avatarClass: 'border-emerald-200 bg-gradient-to-br from-emerald-100 to-teal-50 text-emerald-700',
    badgeClass: 'border-emerald-200 bg-emerald-100/90 text-emerald-800',
    infoBoxClass: 'border-emerald-100 bg-emerald-50/75 group-hover:bg-emerald-100/60',
    iconClass: 'text-emerald-600',
    buttonClass:
      'border-emerald-600 text-emerald-700 hover:bg-emerald-600 hover:text-white',
  },
  alliedPrimary: {
    tierLabel: 'Dental, Physio & Primary (BDS / MPT / MBBS)',
    cardClass:
      'border-cyan-200/90 bg-gradient-to-br from-cyan-50/90 via-white to-sky-50/65 hover:border-cyan-300',
    accentBarClass: 'from-cyan-600 via-sky-500 to-teal-500',
    avatarClass: 'border-cyan-200 bg-gradient-to-br from-cyan-100 to-sky-50 text-cyan-700',
    badgeClass: 'border-cyan-200 bg-cyan-100/90 text-cyan-800',
    infoBoxClass: 'border-cyan-100 bg-cyan-50/75 group-hover:bg-cyan-100/60',
    iconClass: 'text-cyan-600',
    buttonClass:
      'border-cyan-600 text-cyan-700 hover:bg-cyan-600 hover:text-white',
  },
}

export const QUALIFICATION_LEGEND = [
  { label: 'DM / MCh / PhD', dotClass: 'bg-indigo-500' },
  { label: 'MD', dotClass: 'bg-medical-600' },
  { label: 'MS / DNB / MDS', dotClass: 'bg-teal-500' },
  { label: 'AYUSH / Holistic', dotClass: 'bg-emerald-500' },
  { label: 'BDS / MPT / MBBS', dotClass: 'bg-cyan-500' },
]

/**
 * Returns a healthcare-appropriate color theme based on the doctor's education qualification.
 */
export function getQualificationTheme(qualification: string): QualificationTheme {
  const q = qualification.toUpperCase()

  if (/\bD\.?M\.?\b|\bM\.?CH\.?\b|\bPH\.?D\.?\b/.test(q)) {
    return THEMES.superSpecialist
  }
  if (/AYURVED|B\.?H\.?M\.?S|D\.?H\.?M\.?S|A\.?C\.?V/.test(q)) {
    return THEMES.ayushHolistic
  }
  if (/\bM\.?S\.?\b|\bM\.?D\.?S\.?\b|\bD\.?N\.?B\.?E?\b|\bF\.?C\.?P\.?S\.?\b|\bD\.?O\.?M\.?S\.?\b|ORTHO/.test(q)) {
    return THEMES.surgicalSpecialist
  }
  if (/\bM\.?D\.?\b/.test(q)) {
    return THEMES.physicianMd
  }
  return THEMES.alliedPrimary
}
