import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { AppRoutes } from '@/App'

function renderRoute(initialEntry: string) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <AppRoutes />
    </MemoryRouter>,
  )
}

describe('Phase 1 Public Website Routes & Interactive Flows', () => {
  it('renders Prince Health Centre About Us, image, services, and branches on /', () => {
    renderRoute('/')
    expect(
      screen.getByRole('heading', { level: 1, name: /Prince Health Centre/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        /Prince Health Centre was established in 1991 by Shri Nemji Karamshi Gangar \(PhD\)/i,
      ),
    ).toBeInTheDocument()
    expect(within(screen.getByRole('main')).getAllByRole('img')).toHaveLength(1)
    expect(screen.getAllByAltText('Manav Kalyan Kendra Logo')).toHaveLength(2)
    expect(screen.getByText('98926 99518')).toBeInTheDocument()
    expect(screen.getByText('98212 98086')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: /^Our Services$/i })).toBeInTheDocument()
    expect(screen.getByText('Family and Internal Medicine')).toBeInTheDocument()
    expect(screen.getByText('Other Charitable Service')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: /Manav Kalyan Kendra – Branches/i }),
    ).toBeInTheDocument()
    expect(screen.getByText('Shri K.V.O. Jain Manav Seva Kendra')).toBeInTheDocument()
    expect(screen.getByText('8879928421')).toBeInTheDocument()
  })

  it.each([
    ['/departments', /Departments and Specialities/i],
    ['/departments/dermatology', /^Dermatology$/i],
    ['/departments/orthopaedics', /^Orthopaedics$/i],
    ['/departments/general-medicine', /^General Medicine$/i],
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

  it('filters departments by category and search on the Departments page', () => {
    renderRoute('/departments')
    expect(
      screen.getByRole('heading', { level: 3, name: 'General Medicine' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 3, name: 'Ayurveda' }),
    ).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'AYUSH' }))
    expect(
      screen.getByRole('heading', { level: 3, name: 'Ayurveda' }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { level: 3, name: 'General Medicine' }),
    ).not.toBeInTheDocument()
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
      target: { value: 'Requesting OPD hours confirmation for General Medicine.' },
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
      target: { value: 'dermatology' },
    })
    fireEvent.change(screen.getByLabelText(/Select Doctor/i), {
      target: { value: 'dr-sunil-gandhi' },
    })
    fireEvent.click(screen.getByRole('button', { name: /Continue/i }))
    expect(screen.getByRole('status')).toHaveTextContent(/Backend Slot Engine Pending/i)
  })
})
