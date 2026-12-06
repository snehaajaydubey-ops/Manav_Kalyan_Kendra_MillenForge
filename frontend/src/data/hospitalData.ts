import type {
  Department,
  DiagnosticServiceItem,
  DoctorDirectoryEntry,
  FaqItem,
  GalleryItem,
  HealthCampItem,
  HealthPackageItem,
  HospitalProfile,
  MedicalServiceItem,
  TrusteeEntry,
} from '@/types/hospital'

export const HOSPITAL_PROFILE: HospitalProfile = {
  name: 'Manav Kalyan Kendra',
  subtitle: 'Healthcare with Compassion',
  tagline: 'Compassionate Healthcare for Every Life',
  addressLine: 'Dahisar East, S.V. Road',
  city: 'Mumbai',
  state: 'Maharashtra',
  country: 'India',
  opdHoursLabel: 'OPD Hours: Configurable via Admin Panel (Pending Confirmation)',
  opdHoursVerified: false,
  phoneLabel: 'Hospital Reception Phone (Pending Verification)',
  phoneVerified: false,
  emailLabel: 'Official Hospital Email (Pending Verification)',
  emailVerified: false,
  emergencyNote:
    'For acute medical emergencies, please visit the nearest emergency casualty centre or call local emergency services (108 / 112).',
  mapsQuery: 'Manav Kalyan Kendra, Dahisar East, S.V. Road, Mumbai, Maharashtra, India',
}

export const DEPARTMENTS: Department[] = [
  {
    id: 'dept-general-medicine',
    slug: 'general-medicine',
    name: 'General Medicine',
    category: 'allopathic',
    summary:
      'Primary adult medical care covering fever, infections, diabetes, hypertension, thyroid disorders, and preventive health guidance.',
    services: ['Outpatient Consultation', 'Chronic Disease Review', 'Preventive Screenings'],
    iconName: 'Stethoscope',
    isActive: true,
    isVerifiedReference: true,
  },
  {
    id: 'dept-dermatology',
    slug: 'dermatology',
    name: 'Dermatology',
    category: 'allopathic',
    summary:
      'Diagnosis and management of skin, hair, and nail conditions including allergies, eczema, and chronic dermatological care.',
    services: ['Skin & Allergy Consultation', 'Hair & Scalp Evaluation', 'Dermatological Care'],
    iconName: 'Sparkles',
    isActive: true,
    isVerifiedReference: true,
  },
  {
    id: 'dept-orthopaedics',
    slug: 'orthopaedics',
    name: 'Orthopaedics',
    category: 'allopathic',
    summary:
      'Musculoskeletal assessment for joint pain, arthritis, fractures, spine discomfort, and mobility rehabilitation.',
    services: ['Joint & Bone Consultation', 'Fracture Follow-up', 'Arthritis Management'],
    iconName: 'Bone',
    isActive: true,
    isVerifiedReference: true,
  },
  {
    id: 'dept-dental',
    slug: 'dental',
    name: 'Dental',
    category: 'allopathic',
    summary:
      'Comprehensive oral healthcare including dental check-ups, restorative care, scaling, and preventive dental guidance.',
    services: ['Oral Examination', 'Restorative Dentistry', 'Preventive Dental Care'],
    iconName: 'Smile',
    isActive: true,
    isVerifiedReference: true,
  },
  {
    id: 'dept-ent',
    slug: 'ent',
    name: 'ENT',
    category: 'allopathic',
    summary:
      'Ear, nose, throat, sinus, and hearing evaluations for adults and children.',
    services: ['Ear & Hearing Check', 'Sinus & Nasal Care', 'Throat Evaluation'],
    iconName: 'Ear',
    isActive: true,
    isVerifiedReference: true,
  },
  {
    id: 'dept-ophthalmology',
    slug: 'ophthalmology',
    name: 'Ophthalmology',
    category: 'allopathic',
    summary:
      'Eye examinations, vision testing, cataract screening, and management of common ocular conditions.',
    services: ['Vision & Refraction Check', 'Cataract Screening', 'Eye Health Review'],
    iconName: 'Eye',
    isActive: true,
    isVerifiedReference: true,
  },
  {
    id: 'dept-cardiology',
    slug: 'cardiology',
    name: 'Cardiology',
    category: 'allopathic',
    summary:
      'Heart health evaluation, blood pressure management, ECG assessment, and cardiac risk counselling.',
    services: ['Cardiac OPD Consultation', 'ECG & Risk Review', 'Hypertension Care'],
    iconName: 'HeartPulse',
    isActive: true,
    isVerifiedReference: true,
  },
  {
    id: 'dept-gynaecology',
    slug: 'gynaecology',
    name: 'Gynaecology',
    category: 'allopathic',
    summary:
      'Women’s health consultations, reproductive wellness, antenatal guidance, and preventive screenings.',
    services: ['Women’s Wellness OPD', 'Antenatal Guidance', 'Gynaecological Care'],
    iconName: 'HeartHandshake',
    isActive: true,
    isVerifiedReference: true,
  },
  {
    id: 'dept-paediatrics',
    slug: 'paediatrics',
    name: 'Paediatrics',
    category: 'allopathic',
    summary:
      'Dedicated medical care for infants, children, and adolescents including growth monitoring and immunisation guidance.',
    services: ['Child Wellness OPD', 'Growth Monitoring', 'Paediatric Consultations'],
    iconName: 'Baby',
    isActive: true,
    isVerifiedReference: true,
  },
  {
    id: 'dept-psychiatry',
    slug: 'psychiatry',
    name: 'Psychiatry',
    category: 'allopathic',
    summary:
      'Confidential mental health and behavioural care supporting stress management, mood disorders, and emotional well-being.',
    services: ['Mental Health Consultation', 'Stress & Sleep Support', 'Counselling Guidance'],
    iconName: 'Brain',
    isActive: true,
    isVerifiedReference: true,
  },
  {
    id: 'dept-urology',
    slug: 'urology',
    name: 'Urology',
    category: 'allopathic',
    summary:
      'Evaluation and treatment guidance for urinary tract, kidney stone, and urological health conditions.',
    services: ['Urological Consultation', 'Kidney Stone Evaluation', 'Follow-up Care'],
    iconName: 'Activity',
    isActive: true,
    isVerifiedReference: true,
  },
  {
    id: 'dept-physiotherapy',
    slug: 'physiotherapy',
    name: 'Physiotherapy',
    category: 'allied',
    summary:
      'Structured physical rehabilitation, post-injury recovery, posture correction, and pain management therapy.',
    services: ['Exercise Rehabilitation', 'Pain Relief Therapy', 'Post-Orthopaedic Recovery'],
    iconName: 'PersonStanding',
    isActive: true,
    isVerifiedReference: true,
  },
  {
    id: 'dept-pathology',
    slug: 'pathology',
    name: 'Pathology',
    category: 'diagnostics',
    summary:
      'Clinical laboratory investigations covering blood tests, biochemistry, haematology, and routine diagnostic panels.',
    services: ['Blood & Urine Investigations', 'Routine Health Panels', 'Diagnostic Reporting'],
    iconName: 'FlaskConical',
    isActive: true,
    isVerifiedReference: true,
  },
  {
    id: 'dept-radiology',
    slug: 'radiology',
    name: 'Radiology',
    category: 'diagnostics',
    summary:
      'Diagnostic imaging services supporting accurate outpatient clinical assessment and specialist follow-up.',
    services: ['X-Ray Imaging', 'Sonography / Ultrasound', 'Diagnostic Reporting'],
    iconName: 'Scan',
    isActive: true,
    isVerifiedReference: true,
  },
  {
    id: 'dept-ayurveda',
    slug: 'ayurveda',
    name: 'Ayurveda',
    category: 'ayush',
    summary:
      'Traditional Ayurvedic consultations focusing on holistic wellness, lifestyle balance, and chronic care support.',
    services: ['Ayurvedic Consultation', 'Prakriti Assessment', 'Holistic Wellness Advice'],
    iconName: 'Leaf',
    isActive: true,
    isVerifiedReference: true,
  },
  {
    id: 'dept-homeopathy',
    slug: 'homeopathy',
    name: 'Homeopathy',
    category: 'ayush',
    summary:
      'Individualised homeopathic outpatient care for acute and chronic health concerns across age groups.',
    services: ['Homeopathic Case Evaluation', 'Chronic Care Support', 'Follow-up Reviews'],
    iconName: 'Droplets',
    isActive: true,
    isVerifiedReference: true,
  },
  {
    id: 'dept-naturopathy',
    slug: 'naturopathy',
    name: 'Naturopathy',
    category: 'ayush',
    summary:
      'Non-invasive natural wellness guidance integrating nutrition, lifestyle modification, and preventive therapies.',
    services: ['Lifestyle Counselling', 'Diet & Wellness Guidance', 'Preventive Care'],
    iconName: 'Sun',
    isActive: true,
    isVerifiedReference: true,
  },
]

export const TRUSTEES_PLACEHOLDER: TrusteeEntry[] = [
  {
    id: 'trustee-board-1',
    group: 'board',
    name: 'Board Trustee 1 (Placeholder)',
    designation: 'Chairperson / Managing Trustee (Placeholder Designation)',
    biography:
      'Verified trustee biography will be updated via the Hospital Admin Panel once provided by Manav Kalyan Kendra.',
    professionalDetails: 'Governance & charitable trust profile pending official verification.',
    isPlaceholder: true,
  },
  {
    id: 'trustee-board-2',
    group: 'board',
    name: 'Board Trustee 2 (Placeholder)',
    designation: 'Hon. Secretary (Placeholder Designation)',
    biography:
      'Verified trustee biography and community service record will be populated from the Trustee Management module.',
    professionalDetails: 'Trust administration credentials pending official verification.',
    isPlaceholder: true,
  },
  {
    id: 'trustee-board-3',
    group: 'board',
    name: 'Board Trustee 3 (Placeholder)',
    designation: 'Hon. Treasurer (Placeholder Designation)',
    biography:
      'Verified trustee biography covering financial oversight and charitable healthcare initiatives will appear here.',
    professionalDetails: 'Financial governance credentials pending official verification.',
    isPlaceholder: true,
  },
  {
    id: 'trustee-donor-1',
    group: 'donor',
    name: 'Donor Trustee 1 (Placeholder)',
    designation: 'Honorable Donor Trustee (Placeholder Designation)',
    biography:
      'Philanthropic contribution and community healthcare support details will be published once confirmed by trust management.',
    professionalDetails: 'Donor trustee details pending official verification.',
    isPlaceholder: true,
  },
  {
    id: 'trustee-donor-2',
    group: 'donor',
    name: 'Donor Trustee 2 (Placeholder)',
    designation: 'Honorable Donor Trustee (Placeholder Designation)',
    biography:
      'Verified patron and donor trustee profile supporting patient welfare initiatives at Manav Kalyan Kendra.',
    professionalDetails: 'Donor trustee details pending official verification.',
    isPlaceholder: true,
  },
  {
    id: 'trustee-advisory-1',
    group: 'advisory',
    name: 'Medical Advisor 1 (Placeholder)',
    designation: 'Medical Advisory Committee Member (Placeholder Designation)',
    biography:
      'Clinical quality advisory profile guiding outpatient medical protocols and community health standards.',
    professionalDetails: 'Medical qualification and council registration pending verification.',
    isPlaceholder: true,
  },
  {
    id: 'trustee-advisory-2',
    group: 'advisory',
    name: 'Medical Advisor 2 (Placeholder)',
    designation: 'Medical Advisory Committee Member (Placeholder Designation)',
    biography:
      'Advisory committee clinician profile supporting diagnostic quality and preventive care programmes.',
    professionalDetails: 'Medical qualification and council registration pending verification.',
    isPlaceholder: true,
  },
]

export const DOCTORS_DIRECTORY_PLACEHOLDERS: DoctorDirectoryEntry[] = [
  {
    id: 'doc-placeholder-1',
    slug: 'consultant-general-medicine-placeholder',
    doctorCode: 'MKK-DOC-001 (Sample)',
    name: 'Consultant Physician (Placeholder Profile)',
    isPlaceholder: true,
    departmentSlug: 'general-medicine',
    departmentName: 'General Medicine',
    qualification: 'Qualification Pending Verification',
    specialisation: 'General Medicine & Chronic Care',
    experienceLabel: 'Experience Pending Verification',
    registrationLabel: 'Medical Council Reg. No. Pending Verification',
    feeLabel: 'Managed via Admin Panel',
    availabilityLabel: 'Available days loaded dynamically from database',
    biography:
      'Development placeholder profile representing a General Medicine outpatient consultant. Verified doctor details, timings, and consultation fee will be fetched from the Laravel API.',
    isActive: true,
  },
  {
    id: 'doc-placeholder-2',
    slug: 'consultant-dermatology-placeholder',
    doctorCode: 'MKK-DOC-002 (Sample)',
    name: 'Consultant Dermatologist (Placeholder Profile)',
    isPlaceholder: true,
    departmentSlug: 'dermatology',
    departmentName: 'Dermatology',
    qualification: 'Qualification Pending Verification',
    specialisation: 'Clinical Dermatology & Skin Care',
    experienceLabel: 'Experience Pending Verification',
    registrationLabel: 'Medical Council Reg. No. Pending Verification',
    feeLabel: 'Managed via Admin Panel',
    availabilityLabel: 'Available days loaded dynamically from database',
    biography:
      'Development placeholder profile representing a Dermatology outpatient specialist. Real clinician credentials and schedules will be managed in the Hospital Admin Panel.',
    isActive: true,
  },
  {
    id: 'doc-placeholder-3',
    slug: 'consultant-orthopaedics-placeholder',
    doctorCode: 'MKK-DOC-003 (Sample)',
    name: 'Consultant Orthopaedic Surgeon (Placeholder Profile)',
    isPlaceholder: true,
    departmentSlug: 'orthopaedics',
    departmentName: 'Orthopaedics',
    qualification: 'Qualification Pending Verification',
    specialisation: 'Orthopaedics & Joint Care',
    experienceLabel: 'Experience Pending Verification',
    registrationLabel: 'Medical Council Reg. No. Pending Verification',
    feeLabel: 'Managed via Admin Panel',
    availabilityLabel: 'Available days loaded dynamically from database',
    biography:
      'Development placeholder profile representing an Orthopaedics outpatient consultant. Real clinician details and slot timings will be populated from the database.',
    isActive: true,
  },
  {
    id: 'doc-placeholder-4',
    slug: 'consultant-paediatrics-placeholder',
    doctorCode: 'MKK-DOC-004 (Sample)',
    name: 'Consultant Paediatrician (Placeholder Profile)',
    isPlaceholder: true,
    departmentSlug: 'paediatrics',
    departmentName: 'Paediatrics',
    qualification: 'Qualification Pending Verification',
    specialisation: 'Child & Adolescent Health',
    experienceLabel: 'Experience Pending Verification',
    registrationLabel: 'Medical Council Reg. No. Pending Verification',
    feeLabel: 'Managed via Admin Panel',
    availabilityLabel: 'Available days loaded dynamically from database',
    biography:
      'Development placeholder profile representing a Paediatrics specialist. Verified doctor schedule and fees will load from the hospital backend.',
    isActive: true,
  },
  {
    id: 'doc-placeholder-5',
    slug: 'consultant-gynaecology-placeholder',
    doctorCode: 'MKK-DOC-005 (Sample)',
    name: 'Consultant Gynaecologist (Placeholder Profile)',
    isPlaceholder: true,
    departmentSlug: 'gynaecology',
    departmentName: 'Gynaecology',
    qualification: 'Qualification Pending Verification',
    specialisation: 'Women’s Health & Obstetrics Care',
    experienceLabel: 'Experience Pending Verification',
    registrationLabel: 'Medical Council Reg. No. Pending Verification',
    feeLabel: 'Managed via Admin Panel',
    availabilityLabel: 'Available days loaded dynamically from database',
    biography:
      'Development placeholder profile representing a Gynaecology specialist. Verified clinician details and OPD availability will be controlled by hospital administration.',
    isActive: true,
  },
  {
    id: 'doc-placeholder-6',
    slug: 'consultant-cardiology-placeholder',
    doctorCode: 'MKK-DOC-006 (Sample)',
    name: 'Consultant Cardiologist (Placeholder Profile)',
    isPlaceholder: true,
    departmentSlug: 'cardiology',
    departmentName: 'Cardiology',
    qualification: 'Qualification Pending Verification',
    specialisation: 'Preventive & Clinical Cardiology',
    experienceLabel: 'Experience Pending Verification',
    registrationLabel: 'Medical Council Reg. No. Pending Verification',
    feeLabel: 'Managed via Admin Panel',
    availabilityLabel: 'Available days loaded dynamically from database',
    biography:
      'Development placeholder profile representing a Cardiology consultant. Verified qualifications, schedule, and fees will come from the backend API.',
    isActive: true,
  },
]

export const MEDICAL_SERVICES: MedicalServiceItem[] = [
  {
    id: 'svc-opd',
    title: 'Multispeciality Outpatient Clinics (OPD)',
    category: 'Outpatient Care',
    description:
      'Scheduled specialist consultations across modern medicine and AYUSH departments with structured queue management.',
    highlights: ['Specialist consultations', 'Digital queue tokens', 'Reconsultation follow-up policy'],
    isSubjectToVerification: true,
  },
  {
    id: 'svc-physio',
    title: 'Physiotherapy & Rehabilitation Unit',
    category: 'Rehabilitation',
    description:
      'Guided therapeutic exercise and physical rehabilitation supporting orthopaedic recovery and mobility.',
    highlights: ['Mobility assessment', 'Musculoskeletal rehab', 'Post-injury therapy'],
    isSubjectToVerification: true,
  },
  {
    id: 'svc-dental',
    title: 'Dental Care Clinic',
    category: 'Oral Health',
    description:
      'Outpatient dental check-ups, preventive oral hygiene counselling, and standard dental procedures.',
    highlights: ['Routine dental check-ups', 'Preventive oral hygiene', 'Restorative procedures'],
    isSubjectToVerification: true,
  },
  {
    id: 'svc-eye',
    title: 'Eye Care & Vision Screening',
    category: 'Ophthalmology',
    description:
      'Comprehensive vision checks, refractive evaluations, and cataract screening programmes for the community.',
    highlights: ['Refraction screening', 'Cataract check-up camps', 'Senior citizen eye care'],
    isSubjectToVerification: true,
  },
  {
    id: 'svc-ayush',
    title: 'Integrated AYUSH Clinics',
    category: 'Holistic Wellness',
    description:
      'Ayurveda, Homeopathy, and Naturopathy consultations offering integrative preventive and chronic wellness support.',
    highlights: ['Ayurveda OPD', 'Homeopathy OPD', 'Naturopathy & lifestyle care'],
    isSubjectToVerification: true,
  },
  {
    id: 'svc-charitable',
    title: 'Charitable & Community Healthcare Support',
    category: 'Community Outreach',
    description:
      'Subsidised outpatient consultations, diagnostic support, and periodic medical camps for underserved residents.',
    highlights: ['Community health camps', 'Preventive screenings', 'Accessible care model'],
    isSubjectToVerification: true,
  },
]

export const DIAGNOSTIC_SERVICES: DiagnosticServiceItem[] = [
  {
    id: 'diag-cbc',
    name: 'Pathology & Blood Investigations',
    category: 'pathology',
    description:
      'Complete Blood Count (CBC), glucose, HbA1c, lipid, liver, and kidney function panels for accurate clinical evaluation.',
    preparation: 'Fasting requirements depend on specific test parameters.',
    priceLabel: 'Approved Tariff Managed via Admin',
    turnaroundLabel: 'Turnaround Confirmed at Lab Desk',
    isSubjectToVerification: true,
  },
  {
    id: 'diag-xray',
    name: 'Digital X-Ray Imaging',
    category: 'radiology',
    description:
      'Outpatient radiographic imaging for chest, joints, and skeletal assessment as advised by consulting clinicians.',
    preparation: 'Bring clinician prescription and prior imaging if available.',
    priceLabel: 'Approved Tariff Managed via Admin',
    turnaroundLabel: 'Turnaround Confirmed at Radiology Desk',
    isSubjectToVerification: true,
  },
  {
    id: 'diag-usg',
    name: 'Sonography / Ultrasound',
    category: 'radiology',
    description:
      'Non-invasive diagnostic sonography for abdominal, pelvic, and soft-tissue evaluation.',
    preparation: 'Fasting or full bladder guidance confirmed during scheduling.',
    priceLabel: 'Approved Tariff Managed via Admin',
    turnaroundLabel: 'Turnaround Confirmed at Radiology Desk',
    isSubjectToVerification: true,
  },
  {
    id: 'diag-ecg',
    name: '12-Lead Electrocardiogram (ECG)',
    category: 'cardiology',
    description:
      'Resting cardiac electrical rhythm testing supporting cardiology and general medicine consultations.',
    preparation: 'Wear comfortable clothing prior to resting ECG recording.',
    priceLabel: 'Approved Tariff Managed via Admin',
    turnaroundLabel: 'Same-day Report Availability',
    isSubjectToVerification: true,
  },
  {
    id: 'diag-diabetes-panel',
    name: 'Diabetes & Metabolic Screening',
    category: 'pathology',
    description:
      'Fasting, post-prandial glucose, and HbA1c assessments supporting diabetes prevention and management.',
    preparation: '8–10 hours fasting recommended for fasting blood glucose.',
    priceLabel: 'Approved Tariff Managed via Admin',
    turnaroundLabel: 'Turnaround Confirmed at Lab Desk',
    isSubjectToVerification: true,
  },
  {
    id: 'diag-other',
    name: 'Preventive & Urine Diagnostic Panels',
    category: 'other',
    description:
      'Routine urine analysis and physician-recommended baseline diagnostic investigations.',
    preparation: 'Standard sample collection instructions provided at reception.',
    priceLabel: 'Approved Tariff Managed via Admin',
    turnaroundLabel: 'Turnaround Confirmed at Lab Desk',
    isSubjectToVerification: true,
  },
]

export const HEALTH_PACKAGES: HealthPackageItem[] = [
  {
    id: 'pkg-basic-wellness',
    name: 'Essential Preventive Health Check-up (Sample Structure)',
    targetGroup: 'Adults (18+ years)',
    description:
      'Foundational screening package designed for annual health monitoring across blood, metabolic, and physician review.',
    includedTests: [
      'Complete Blood Count (CBC)',
      'Fasting Blood Glucose',
      'Urine Routine Examination',
      'Physician Consultation Review (Subject to policy)',
    ],
    priceLabel: 'Package Tariff Configured in Admin',
    isSubjectToVerification: true,
  },
  {
    id: 'pkg-comprehensive',
    name: 'Comprehensive Wellness Check-up (Sample Structure)',
    targetGroup: 'Working Professionals & Adults (30+)',
    description:
      'Extended diagnostic profile covering liver, kidney, lipid, thyroid, and cardiac screening indicators.',
    includedTests: [
      'CBC & ESR',
      'Lipid Profile & HbA1c',
      'Liver Function Test (LFT) & Kidney Function Test (KFT)',
      'Thyroid Profile (TSH)',
      'Resting ECG',
    ],
    priceLabel: 'Package Tariff Configured in Admin',
    isSubjectToVerification: true,
  },
  {
    id: 'pkg-senior-care',
    name: 'Senior Citizen Health Check-up (Sample Structure)',
    targetGroup: 'Senior Citizens (60+ years)',
    description:
      'Focused preventive evaluation supporting cardiovascular, metabolic, bone, and vision health in older adults.',
    includedTests: [
      'Complete Metabolic & Blood Profile',
      'HbA1c & Lipid Profile',
      'Resting ECG & Vision Screening',
      'Follow-up Medical Review',
    ],
    priceLabel: 'Package Tariff Configured in Admin',
    isSubjectToVerification: true,
  },
]

export const HEALTH_CAMPS: HealthCampItem[] = [
  {
    id: 'camp-1',
    title: 'Community Medical & Screening Camp (Placeholder)',
    category: 'camp',
    scheduleLabel: 'Schedule Managed via Admin CMS',
    locationLabel: 'Manav Kalyan Kendra Campus, Dahisar East',
    summary:
      'Periodic medical camps providing blood pressure checks, blood sugar screening, and physician guidance for residents.',
    isPlaceholder: true,
  },
  {
    id: 'camp-2',
    title: 'Health Awareness & Preventive Education Programme (Placeholder)',
    category: 'awareness',
    scheduleLabel: 'Schedule Managed via Admin CMS',
    locationLabel: 'Dahisar East & Surrounding Community Centres',
    summary:
      'Interactive awareness sessions covering diabetes care, maternal & child nutrition, and seasonal illness prevention.',
    isPlaceholder: true,
  },
  {
    id: 'camp-3',
    title: 'Charitable Eye & Senior Citizen Care Initiative (Placeholder)',
    category: 'charitable',
    scheduleLabel: 'Schedule Managed via Admin CMS',
    locationLabel: 'Manav Kalyan Kendra Campus, S.V. Road',
    summary:
      'Charitable outreach supporting vision screening and accessible specialist referrals for elderly and underserved citizens.',
    isPlaceholder: true,
  },
  {
    id: 'camp-4',
    title: 'Community Blood Donation & Wellness Event (Placeholder)',
    category: 'community',
    scheduleLabel: 'Schedule Managed via Admin CMS',
    locationLabel: 'Dahisar East, Mumbai',
    summary:
      'Collaborative community events fostering preventive wellness, voluntary participation, and civic health awareness.',
    isPlaceholder: true,
  },
]

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Hospital Reception & Patient Registration Desk',
    category: 'facility',
    caption: 'Sample Placeholder — Verified campus photograph to be uploaded from Admin Gallery Management.',
    isPlaceholder: true,
  },
  {
    id: 'gal-2',
    title: 'Outpatient Consultation Wing',
    category: 'facility',
    caption: 'Sample Placeholder — Verified OPD consultation area photograph pending hospital upload.',
    isPlaceholder: true,
  },
  {
    id: 'gal-3',
    title: 'Pathology & Diagnostic Laboratory',
    category: 'diagnostics',
    caption: 'Sample Placeholder — Verified diagnostic laboratory photograph pending hospital upload.',
    isPlaceholder: true,
  },
  {
    id: 'gal-4',
    title: 'Radiology & Sonography Unit',
    category: 'diagnostics',
    caption: 'Sample Placeholder — Verified imaging unit photograph pending hospital upload.',
    isPlaceholder: true,
  },
  {
    id: 'gal-5',
    title: 'Community Health Camp Outreach',
    category: 'camps',
    caption: 'Sample Placeholder — Verified medical camp photograph pending hospital upload.',
    isPlaceholder: true,
  },
  {
    id: 'gal-6',
    title: 'Charitable Healthcare & Community Event',
    category: 'community',
    caption: 'Sample Placeholder — Verified community initiative photograph pending hospital upload.',
    isPlaceholder: true,
  },
]

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Appointments',
    question: 'How will online appointment booking work at Manav Kalyan Kendra?',
    answer:
      'Patients will be able to select a department, choose an active doctor, pick an available date and real-time slot from the hospital database, enter patient or family member details, complete secure Razorpay payment, and receive a verified digital receipt with QR verification.',
  },
  {
    id: 'faq-2',
    category: 'Reconsultation Policy',
    question: 'What is the consultation validity / free reconsultation policy?',
    answer:
      'Publicly listed FAQ material references an 8-day consultation validity period for follow-up visits. In this platform, the exact validity duration, maximum free reconsultations, and visited-status requirement are configurable by hospital management in the Admin Panel and enforced on the server.',
    verificationNote: '8-day policy is subject to final confirmation by Manav Kalyan Kendra management.',
  },
  {
    id: 'faq-3',
    category: 'Departments & Doctors',
    question: 'Where can I verify exact doctor timings and consultation fees?',
    answer:
      'Doctor schedules, leave dates, and consultation fees are maintained directly by hospital administration in the live management system rather than hardcoded on the website. Please check with the hospital reception desk until online slot booking is activated in the upcoming phases.',
  },
  {
    id: 'faq-4',
    category: 'Diagnostics & Reports',
    question: 'How will diagnostic test bookings and medical reports be accessed?',
    answer:
      'Patients will be able to book approved pathology, radiology, and cardiac diagnostic tests online or at reception, and download their PDF medical reports privately through their authenticated Patient Dashboard.',
  },
  {
    id: 'faq-5',
    category: 'Privacy & Data Security',
    question: 'How is patient medical information protected?',
    answer:
      'Patient profiles, OTP logins, and medical reports follow strict server-side access controls, HttpOnly cookie sessions, private encrypted file storage, and audit logging aligned with Indian healthcare privacy principles (DPDP framework).',
  },
]
