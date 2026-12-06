export interface ContactEnquiryPayload {
  name: string
  phone: string
  email?: string
  subject: string
  message: string
}

export interface ServiceSubmissionResult {
  status: 'submitted' | 'backend_not_connected'
  message: string
}

/**
 * Backend-ready contact enquiry submission service.
 * In Phase 1 (before Laravel backend is connected), explicitly reports
 * `backend_not_connected` instead of faking a successful delivery.
 */
export async function submitContactEnquiry(
  payload: ContactEnquiryPayload,
): Promise<ServiceSubmissionResult> {
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL as string | undefined
  const isBackendEnabled = import.meta.env.VITE_ENABLE_LIVE_API === 'true'

  if (!isBackendEnabled || !apiBaseUrl) {
    return {
      status: 'backend_not_connected',
      message:
        'Form validation succeeded, but the backend enquiry API is not connected yet in Phase 1. No enquiry was transmitted; live submission will activate in Phase 2.',
    }
  }

  const response = await fetch(`${apiBaseUrl}/public/contact-enquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    throw new Error('Unable to submit your enquiry right now. Please try again shortly.')
  }

  return {
    status: 'submitted',
    message: 'Your enquiry has been received by the Manav Kalyan Kendra reception team.',
  }
}
