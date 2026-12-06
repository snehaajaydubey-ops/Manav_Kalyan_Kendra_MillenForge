export interface OtpRequestPayload {
  identifier: string
  purpose: 'login' | 'register'
}

export interface RegisterPayload {
  fullName: string
  mobile: string
  email: string
  dob: string
  gender: 'male' | 'female' | 'other'
}

export interface VerifyOtpPayload {
  identifier: string
  otp: string
  purpose: 'login' | 'register'
}

export interface AuthServiceResult {
  status: 'ok' | 'backend_not_connected'
  message: string
}

/**
 * Backend-ready Patient Authentication service.
 * Never fakes authentication or stores tokens/OTPs in localStorage.
 */
export const authService = {
  async requestOtp(payload: OtpRequestPayload): Promise<AuthServiceResult> {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL as string | undefined
    const isBackendEnabled = import.meta.env.VITE_ENABLE_LIVE_API === 'true'

    if (!isBackendEnabled || !apiBaseUrl) {
      return {
        status: 'backend_not_connected',
        message:
          'OTP delivery is not active yet because the Phase 2–3 Laravel backend and SMS/Email provider are not connected. No OTP was sent and no session was created.',
      }
    }

    const res = await fetch(`${apiBaseUrl}/auth/otp/request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload),
    })

    if (!res.ok) {
      throw new Error('Failed to request OTP. Please check your details and try again.')
    }

    return { status: 'ok', message: 'OTP sent to your registered mobile/email.' }
  },

  async registerPatient(payload: RegisterPayload): Promise<AuthServiceResult> {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL as string | undefined
    const isBackendEnabled = import.meta.env.VITE_ENABLE_LIVE_API === 'true'

    if (!isBackendEnabled || !apiBaseUrl) {
      return {
        status: 'backend_not_connected',
        message:
          'Registration form validated, but patient account creation and OTP verification require the Laravel backend (Phase 3). No account was created.',
      }
    }

    const res = await fetch(`${apiBaseUrl}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload),
    })

    if (!res.ok) {
      throw new Error('Registration failed. Please verify your details.')
    }

    return { status: 'ok', message: 'OTP sent to verify your registration.' }
  },

  async verifyOtp(payload: VerifyOtpPayload): Promise<AuthServiceResult> {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL as string | undefined
    const isBackendEnabled = import.meta.env.VITE_ENABLE_LIVE_API === 'true'

    if (!isBackendEnabled || !apiBaseUrl) {
      return {
        status: 'backend_not_connected',
        message:
          'OTP verification cannot complete in Phase 1 because server-managed HttpOnly session verification is implemented in Phase 3.',
      }
    }

    const res = await fetch(`${apiBaseUrl}/auth/otp/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload),
    })

    if (!res.ok) {
      throw new Error('Invalid or expired OTP.')
    }

    return { status: 'ok', message: 'Verified.' }
  },
}
