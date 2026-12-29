// The contact form posts to the IELTS platform's API, which emails the office
// (reply goes to the visitor) and sends the visitor a confirmation.
// The email wording is edited in the IELTS admin: Email templates → Website.
const DEFAULT_API_URL = 'https://api.ielts.globaltalenteducation.org/api/v1'

export async function sendContactEmails(formData) {
  const apiUrl = (import.meta.env.VITE_CONTACT_API_URL || DEFAULT_API_URL).replace(/\/+$/, '')

  let response
  try {
    response = await fetch(`${apiUrl}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        phone: formData.phone || '',
        subject: formData.subject || '',
        message: formData.message,
        source: formData.source || 'Website Contact Form',
        // Hidden from people; bots fill it in.
        website: formData.website || '',
      }),
    })
  } catch {
    throw new Error('Unable to send right now. Please check your connection and try again.')
  }

  if (!response.ok) {
    const data = await response.json().catch(() => null)
    throw new Error(data?.error?.message || 'Unable to send right now. Please try again in a moment.')
  }
}
