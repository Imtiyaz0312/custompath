// sheetsService.js
// Frontend service to trigger analytics and lead tracking via backend.

const API = import.meta.env.VITE_API_URL || ''

function post(path, body) {
  try {
    fetch(`${API}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }).catch(() => {})
  } catch {}
}

// ── PROFILE LEADS (SHEET 2 & 3) ─────────────────────────────────

// Called when user clicks "Generate Strategy" (before payment/licence logic)
export function trackLeadUnpaid(profile, licenceKey) {
  post('/api/leads/profile', {
    profile,
    licence_key: licenceKey || null,
    payment: false,
  })
}

// Called after successful payment/key consumption
export function trackLeadPaid(profile, licenceKey) {
  post('/api/leads/profile/update-status', {
    profile,
    licence_key: licenceKey || null, // Used to find and update the record
    payment: true,
  })
}

// ── USERS (SHEET 4 & 5) - FUTURE ADDITION ───────────────────────

export function trackUserUnpaid(user) {
  post('/api/leads/user', {
    user, // expects { name, age, occupation, email }
    paid_user: false,
  })
}

export function trackUserPaid(email) {
  post('/api/leads/user/update-status', {
    email, // Used to find and update the record
    paid_user: true,
  })
}

export function trackDownload(profile, licenceKey) {
  post('/api/leads/track', {
    profile,
    licence_key: licenceKey || null,
    event: 'download',
  })
}