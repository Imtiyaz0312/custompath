// Form persistence — localStorage wrapper.
// Keys preserved from the original implementation so existing user
// progress in browsers is not lost during the migration.

import { defaultForm } from '../data/formConstants.js'

const LS_FORM = 'cp_form'
const LS_STEP = 'cp_step'
const LS_LOCOK = 'cp_loc_ok'

export function saveForm(form) {
  try { localStorage.setItem(LS_FORM, JSON.stringify(form)) } catch { }
}

export function loadForm() {
  try {
    const raw = localStorage.getItem(LS_FORM)
    if (!raw) return null
    return JSON.parse(raw)
  } catch { return null }
}

export function saveStep(step) {
  try { localStorage.setItem(LS_STEP, String(step)) } catch { }
}

export function loadStep() {
  try {
    const v = localStorage.getItem(LS_STEP)
    const n = v ? parseInt(v, 10) : 1
    return Number.isFinite(n) && n >= 1 && n <= 5 ? n : 1
  } catch { return 1 }
}

export function saveLocOk(ok) {
  try { localStorage.setItem(LS_LOCOK, ok ? 'true' : 'false') } catch { }
}

export function loadLocOk() {
  try { return localStorage.getItem(LS_LOCOK) === 'true' } catch { return false }
}

export function initForm() {
  const saved = loadForm()
  if (saved) return saved
  return defaultForm()
}

export function clearForm() {
  try {
    localStorage.removeItem(LS_FORM)
    localStorage.removeItem(LS_STEP)
    localStorage.removeItem(LS_LOCOK)
  } catch { }
}
