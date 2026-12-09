import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { AppRoutes } from '@/App'
import { DEPARTMENTS } from '@/data/departmentsData'

function renderRoute(initialEntry: string) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <AppRoutes />
    </MemoryRouter>,
  )
}

describe('Phase 1 Public Website Routes & Interactive Flows', () => {
  it('renders the visual home page with hero, departments, doctors, and ambulance numbers on /', () => {
    renderRoute('/')
    expect(
      screen.getByRole('heading', { level: 1, name: /Compassionate Healthcare for Every Life/i }),
    ).toBeInTheDocument()
    expect(screen.getAllByAltText('Manav Kalyan Kendra Logo')).toHaveLength(2)
    expect(screen.getAllByText('98926 99518').length).toBeGreaterThanOrEqual(2)
    expect(screen.getByText('98212 98086')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: /Specialities & Outpatient Units/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: /Meet Our Specialists/i }),
    ).toBeInTheDocument()
    expect(screen.getByText(/Prince Health Centre & Branches/i)).toBeInTheDocument()
    expect(screen.getByText(/Our Trustees & Social Workers/i)).toBeInTheDocument()
  })

  it('renders Prince Health Centre About Us, image, services, and branches on /about', () => {
    renderRoute('/about')
    expect(
      screen.getByRole('heading', { level: 1, name: /Prince Health Centre/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        /Prince Health Centre was established in 1991 by Shri Nemji Karamshi Gangar \(PhD\)/i,
      ),
    ).toBeInTheDocument()
    expect(within(screen.getByRole('main')).getAllByRole('img')).toHaveLength(21)
    expect(screen.getByAltText('Pharmacy')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: /^Our Services$/i })).toBeInTheDocument()
    expect(screen.getByText('Family and Internal Medicine')).toBeInTheDocument()
    expect(screen.getByText('Other Charitable Service')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: /Manav Kalyan Kendra – Branches/i }),
    ).toBeInTheDocument()
    expect(screen.getByText('Shri K.V.O. Jain Manav Seva Kendra')).toBeInTheDocument()
    expect(screen.getByText('8879928421')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /AYUSH & Wellness/i }))
    expect(screen.getByText('Ayurved & Homeopathy')).toBeInTheDocument()
    expect(screen.queryByText('Family and Internal Medicine')).not.toBeInTheDocument()
  })

  it('contains strictly the 53 official Manav Kalyan Kendra brochure departments', () => {
    expect(DEPARTMENTS).toHaveLength(53)
  })

  it.each([
    ['/trustees', /^Our Trustees$/i],
    ['/departments', /Our Medical Departments/i],
    ['/doctors', /Our Doctors/i],
    ['/doctors/dr-v-s-lokare', /Dr\. V\. S\. Lokare/i],
    ['/medical-services', /Medical Services/i],
    ['/diagnostics', /Diagnostic Services/i],
    ['/health-packages', /Health Check-up Packages/i],
    ['/activities', /Health Camps and Activities/i],
    ['/health-camps', /Health Camps and Activities/i],
    ['/gallery', /Hospital Gallery/i],
    ['/contact', /Contact Us/i],
    ['/faq', /Frequently Asked Questions/i],
    ['/privacy-policy', /Privacy Policy/i],
    ['/terms', /Terms and Conditions/i],
    ['/login', /Patient Login/i],
    ['/register', /Patient Registration/i],
    ['/verify-otp', /Verify OTP/i],
    ['/book-appointment', /Book an Appointment/i],
  ])('renders route %s', (route, expectedHeading) => {
    renderRoute(route)
    expect(
      screen.getByRole('heading', { level: 1, name: expectedHeading }),
    ).toBeInTheDocument()
  })

  it.each(DEPARTMENTS.map((dept) => [dept.slug, dept.name]))(
    'renders department detail route /departments/%s with required sections',
    (slug, name) => {
      renderRoute(`/departments/${slug}`)
      expect(screen.getByRole('heading', { level: 1, name })).toBeInTheDocument()
      expect(screen.getByRole('heading', { name: /Department Overview/i })).toBeInTheDocument()
      expect(screen.getByRole('heading', { name: /Conditions & Concerns Addressed/i })).toBeInTheDocument()
      expect(screen.getByRole('heading', { name: /Services Offered/i })).toBeInTheDocument()
      expect(screen.getByRole('heading', { name: /Related Departments/i })).toBeInTheDocument()
    },
  )

  it('renders the Our Trustees banner header and board members with village on /trustees', () => {
    renderRoute('/trustees')
    expect(screen.getByRole('heading', { level: 1, name: /^Our Trustees$/i })).toBeInTheDocument()
    expect(screen.getByText(/Trustee & Social Worker/i)).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: /^Trustees$/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: /^Donor Trustees$/i })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: /^Medical Advisory Committee$/i }),
    ).toBeInTheDocument()
    expect(screen.getByText('Dr. Nemji K. Gangar')).toBeInTheDocument()
    expect(screen.getByAltText('Dr. Nemji K. Gangar')).toBeInTheDocument()
    expect(screen.getByText('Shri. Chandrakant V. Gogri')).toBeInTheDocument()
    expect(screen.getByText('Shri Amarchand R. Gala')).toBeInTheDocument()
    expect(screen.getByText('Dr. Ramesh Dedhia')).toBeInTheDocument()
    const main = screen.getByRole('main')
    expect(within(main).queryByText(/Case Paper Fee/i)).not.toBeInTheDocument()
    expect(within(main).queryByText(/Book Appointment/i)).not.toBeInTheDocument()
    expect(within(main).queryByText(/View Profile/i)).not.toBeInTheDocument()
  })

  it('filters departments by all filter tabs and search on /departments', () => {
    renderRoute('/departments')
    expect(
      screen.getByRole('heading', { level: 3, name: 'Consulting (Physician)' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 3, name: 'Ayurveda' }),
    ).toBeInTheDocument()

    // Filter: Alternative Medicine
    fireEvent.click(screen.getByRole('tab', { name: /Alternative Medicine/i }))
    expect(
      screen.getByRole('heading', { level: 3, name: 'Ayurveda' }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { level: 3, name: 'Consulting (Physician)' }),
    ).not.toBeInTheDocument()

    // Filter: Diagnostic Services
    fireEvent.click(screen.getByRole('tab', { name: /Diagnostic Services/i }))
    expect(
      screen.getByRole('heading', { level: 3, name: 'Pathology' }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { level: 3, name: 'Ayurveda' }),
    ).not.toBeInTheDocument()

    // Filter: Surgical Specialities
    fireEvent.click(screen.getByRole('tab', { name: /Surgical Specialities/i }))
    expect(
      screen.getByRole('heading', { level: 3, name: 'Orthopaedic' }),
    ).toBeInTheDocument()

    // Filter: Medical Specialities + search empty state
    fireEvent.click(screen.getByRole('tab', { name: /Medical Specialities/i }))
    expect(
      screen.getByRole('heading', { level: 3, name: 'Consulting (Physician)' }),
    ).toBeInTheDocument()

    const searchBox = screen.getByPlaceholderText(/Search departments or medical specialities/i)
    fireEvent.change(searchBox, { target: { value: 'UnknownSpecialityXYZ' } })
    expect(screen.getByText(/No matching departments found/i)).toBeInTheDocument()
  })

  it('links Centres of Care spotlight cards directly to their corresponding department sections', () => {
    renderRoute('/departments')
    const sectionIds = [
      'section-medical_specialities',
      'section-surgical_super_speciality',
      'section-eye_ent_onco',
      'section-orthopaedics_rehab',
      'section-dental_specialities',
      'section-diagnostic_services',
      'section-alternative_wellness',
    ]

    const allLinks = screen.getAllByRole('link')
    for (const sectionId of sectionIds) {
      expect(
        allLinks.some((link) => link.getAttribute('href') === `#${sectionId}`),
        `Missing spotlight link to #${sectionId}`,
      ).toBe(true)
      expect(document.getElementById(sectionId)).toBeInTheDocument()
    }
  })

  it('connects department detail page to active associated doctors and booking links', () => {
    renderRoute('/departments/consulting-physician')
    expect(screen.getByText(/Dr\. V\. S\. Lokare/i)).toBeInTheDocument()
    const profileLinks = screen.getAllByRole('link', { name: /View Profile/i })
    expect(
      profileLinks.some((link) => link.getAttribute('href') === '/doctors/dr-v-s-lokare'),
    ).toBe(true)
    const bookLinks = screen.getAllByRole('link', { name: /Book Appointment/i })
    expect(
      bookLinks.some(
        (link) =>
          link.getAttribute('href') === '/book-appointment?department=consulting-physician',
      ),
    ).toBe(true)
  })

  it('filters doctors by search and speciality, renders Book Appointment links, and shows empty state on mismatch', () => {
    renderRoute('/doctors')
    const bookLinks = within(screen.getByRole('main')).getAllByText(/^Book Appointment$/i)
    expect(bookLinks.length).toBeGreaterThan(0)
    expect(bookLinks[0].closest('a')).toHaveAttribute(
      'href',
      expect.stringContaining('/book-appointment?'),
    )

    const searchInput = screen.getByLabelText(/Search doctors/i)
    fireEvent.change(searchInput, { target: { value: 'NonexistentSpecialityXYZ' } })
    expect(screen.getByText(/No matching doctor profiles found/i)).toBeInTheDocument()
  })

  it('opens the gallery lightbox modal when clicking a gallery preview card', () => {
    renderRoute('/gallery')
    fireEvent.click(
      screen.getByRole('button', {
        name: /Open lightbox for Hospital Reception & Patient Registration Desk/i,
      }),
    )
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByText(/Approved Photograph Pending Upload/i)).toBeInTheDocument()
  })

  it('validates the contact form and shows an honest development notice instead of faking success', async () => {
    renderRoute('/contact')
    fireEvent.click(screen.getByRole('button', { name: /Submit Enquiry/i }))
    expect(screen.getByRole('alert')).toHaveTextContent(/Please enter your full name/i)

    fireEvent.change(screen.getByLabelText(/Name \*/i), { target: { value: 'Aarav Sharma' } })
    fireEvent.change(screen.getByLabelText(/Mobile Number \*/i), { target: { value: '9820012345' } })
    fireEvent.change(screen.getByLabelText(/Message \*/i), {
      target: { value: 'Requesting OPD hours confirmation for Consulting Physician.' },
    })

    fireEvent.click(screen.getByRole('button', { name: /Submit Enquiry/i }))
    await waitFor(() => {
      expect(screen.getByText(/Development Notice \(Backend Not Connected\)/i)).toBeInTheDocument()
    })
  })

  it('validates Patient Login, Register, and Verify OTP without faking authentication', async () => {
    renderRoute('/login')
    fireEvent.click(screen.getByRole('button', { name: /Send OTP/i }))
    expect(screen.getByRole('alert')).toHaveTextContent(/valid 10-digit mobile number or email/i)

    fireEvent.change(screen.getByLabelText(/Mobile Number or Email/i), {
      target: { value: '9820012345' },
    })
    fireEvent.click(screen.getByRole('button', { name: /Send OTP/i }))
    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(/OTP delivery is not active yet/i)
    })
  })

  it('supports department-to-doctor filtering on /book-appointment without faking confirmed bookings', () => {
    renderRoute('/book-appointment')
    fireEvent.click(screen.getByRole('button', { name: /Continue/i }))
    expect(screen.getByRole('alert')).toHaveTextContent(/Please select a department/i)

    fireEvent.change(screen.getByLabelText(/Select Department/i), {
      target: { value: 'skin' },
    })
    fireEvent.change(screen.getByLabelText(/Select Doctor/i), {
      target: { value: 'dr-sunil-gandhi' },
    })
    fireEvent.click(screen.getByRole('button', { name: /Continue/i }))
    expect(screen.getByRole('status')).toHaveTextContent(/Backend Slot Engine Pending/i)
  })
})
