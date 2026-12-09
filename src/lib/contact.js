// Contact form delivery.
// With a Web3Forms access key (VITE_WEB3FORMS_KEY) the message is sent straight to your inbox from the page.
// Without one, the form falls back to opening a Gmail compose window and copying the message.
const KEY = import.meta.env.VITE_WEB3FORMS_KEY

export const canSendDirect = Boolean(KEY)

export async function sendDirect({ name, email, subject, message, botcheck }) {
  // A plain multipart form post is a "simple" request, so the browser doesn't need a CORS preflight.
  const body = new FormData()
  Object.entries({ access_key: KEY, name, email, subject, message, from_name: 'Portfolio contact form' }).forEach(([k, v]) => body.append(k, v))
  if (botcheck) body.append('botcheck', botcheck)
  const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body })
  const data = await res.json().catch(() => ({}))
  if (!res.ok || !data.success) throw new Error(data.message || 'Could not send the message')
}

export const gmailComposeUrl = ({ to, subject, body }) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
