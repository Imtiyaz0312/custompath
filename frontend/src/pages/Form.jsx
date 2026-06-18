"use client"
import React, { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import ProgressBar from '../components/forms/ProgressBar.jsx'
import StepHeader from '../components/forms/StepHeader.jsx'
import NavigationButtons from '../components/forms/NavigationButtons.jsx'
import LicenceGate from '../components/layout/LicenceGate.jsx'
import {
  Field, Chip, ChipsWrap, TextInput, TextArea, SelectInput,
  OccupationField, ProblemField, PreferenceField, GenderRadio, Slider, CityAutocomplete,
} from '../components/forms/QuestionField.jsx'
import {
  STEPS, STRENGTHS, INDUSTRIES, BIZ_MODELS, CAPITALS, INCOMES, TIMELINES, RISK_MAP,
  CHALLENGES, FOCUSES, EDUCATIONS, EXPERIENCE_LEVELS, WORK_RESTRICTIONS, PRICE_ZONES,
  PAGE_TITLES, PAGE_DESCS, getMissing, resetStepFields,
} from '../data/formConstants.js'
import {
  saveForm, loadForm, saveLocOk, loadLocOk, saveStep, loadStep, initForm, clearForm,
} from '../services/formPersistence.js'
import { useToast } from '../components/ui/UI.jsx'
import { trackLeadUnpaid, trackUserUnpaid } from '../services/sheetsService.js'

const API = import.meta.env.VITE_API_URL || ''
const LS_KEY = 'cp_licence_key'
const LS_REMAINING = 'cp_remaining'
const LS_PROFILE = 'cp_profile'

export default function Form() {
  const navigate = useNavigate()
  const location = useLocation()
  const toast = useToast()

  // Restore step from location state (failure recovery) or persistence
  const restoredStep = location.state?.restoreStep ?? null
  const restoredError = location.state?.error ?? null
  const resetStepFlag = location.state?.resetStep ?? false

  const [step, setStep] = useState(() => {
    if (resetStepFlag) return 1
    return restoredStep ?? loadStep()
  })

  const [form, setForm] = useState(() => initForm())
  const [locOk, setLocOk] = useState(() => loadLocOk())
  const [tried, setTried] = useState(false)
  const [externalError, setExternalError] = useState(restoredError)

  // Licence state & modals
  const [licenceKey, setLicenceKey] = useState(() => localStorage.getItem(LS_KEY) || null)
  const [remaining, setRemaining] = useState(() => {
    const v = localStorage.getItem(LS_REMAINING)
    return v ? parseInt(v, 10) : null
  })
  const [showGate, setShowGate] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [showKeyEdit, setShowKeyEdit] = useState(false)
  const [keyCopied, setKeyCopied] = useState(false)

  // Persist on every change
  useEffect(() => { saveForm(form) }, [form])
  useEffect(() => { saveStep(step) }, [step])
  useEffect(() => { saveLocOk(locOk) }, [locOk])

  // Persist licence state
  useEffect(() => {
    if (licenceKey) localStorage.setItem(LS_KEY, licenceKey)
    else localStorage.removeItem(LS_KEY)
  }, [licenceKey])
  useEffect(() => {
    if (remaining !== null) localStorage.setItem(LS_REMAINING, String(remaining))
  }, [remaining])

  // Clear location state error/reset flag after first render so refresh doesn't re-trigger it
  useEffect(() => {
    if (restoredError || resetStepFlag) {
      window.history.replaceState({}, '')
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))
  const togM = (k, v) => set(k, form[k].includes(v) ? form[k].filter(x => x !== v) : [...form[k], v])
  const togS = (k, v) => set(k, form[k] === v ? '' : v)

  const missing = getMissing(step, form, locOk)
  const ok = missing.length === 0
  const hasErr = (keyword) => tried && missing.some(m => m.toLowerCase().includes(keyword.toLowerCase()))

  function tryNext() { setTried(true); if (!ok) return; setTried(false); setStep(s => s + 1) }
  function goBack() { setTried(false); setStep(s => s - 1) }

  function resetStep() {
    setForm(f => resetStepFields(f, step))
    if (step === 4) setLocOk(false)
    setTried(false)
  }

  // ── SUBMIT ───────────────────────────────────────────────────────
  function doSubmit() {
    setTried(true)
    if (!ok) return

    // 1. Form is valid. Prepare and save profile data immediately.
    // Inside doSubmit() in Form.jsx
    const tempLeadId = `lead_${Date.now()}`
    localStorage.setItem('cp_temp_lead_id', tempLeadId)

    const profileData = {
      ...form,
      lead_id: tempLeadId, // Add this to the profile payload
      weekly_hours: String(form.weekly_hours),
      risk_level: RISK_MAP[form.risk_level],
    }
    
    localStorage.setItem(LS_PROFILE, JSON.stringify(profileData))
    // 2. Prepare user data (with a temporary unique email)
    const tempEmail = `user_${Date.now()}@temp.custompath.com`
    const userData = {
      name: form.name,
      age: String(form.age),
      occupation: form.occupation,
      email: tempEmail
    }
    // Save this email so the Generating page knows who to update later
    localStorage.setItem('cp_temp_email', tempEmail)



    // Track UNPAID lead right now
    trackLeadUnpaid(profileData, licenceKey)
    trackUserUnpaid(userData)

    // 3. Now check if they have a licence key
    if (!licenceKey) {
      setShowGate(true) // Show payment gate
      return
    }

    // 4. Open Confirmation Modal
    setShowConfirm(true)
  }

  function handleGateKey(key) {
    setLicenceKey(key)
    setShowGate(false)

    // Read the profile data we saved in doSubmit
    const profileData = JSON.parse(localStorage.getItem(LS_PROFILE))
    startGenerate(key, profileData)
  }

  function startGenerate(key, profileData) {
    // Navigate to /generating carrying the payload in state
    navigate('/generating', {
      state: { profile: profileData, licenceKey: key },
      replace: false,
    })
  }

  // ── RENDER ───────────────────────────────────────────────────────
  return (
    <>
      {showGate && (
        <LicenceGate onValidKey={handleGateKey} onClose={() => setShowGate(false)}>
          <div />
        </LicenceGate>
      )}

      {/* ── Confirm Use overlay ── */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[9999] px-4">
          <div className="bg-white rounded-2xl w-full max-w-[400px] shadow-2xl overflow-hidden">
            <div className="h-1 bg-blue-600" />
            <div className="p-8 text-center">
              <div className="text-4xl mb-4">🔑</div>
              <h2 className="text-xl font-semibold text-slate-900 mb-1">
                Confirm Strategy Generation
              </h2>
              <p className="text-xs text-slate-500 mb-5 leading-relaxed">
                This will use 1 generation from your licence key.
              </p>

              <div className="bg-blue-50 border-2 border-blue-600 rounded-xl p-4 mb-5">
                <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-2">Active Key</p>
                <p className="font-mono text-base font-bold text-slate-900 tracking-widest">{licenceKey}</p>
                {remaining !== null && (
                  <p className={`text-xs mt-2 font-medium ${remaining <= 1 ? 'text-orange-500' : 'text-blue-600'}`}>
                    {remaining} use{remaining !== 1 ? 's' : ''} remaining after this
                  </p>
                )}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => { setShowConfirm(false); setShowKeyEdit(false) }}
                  className="flex-1 py-3 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:border-blue-600 hover:text-blue-600 transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setShowConfirm(false)
                    setShowKeyEdit(false)
                    const profileData = JSON.parse(localStorage.getItem(LS_PROFILE))
                    startGenerate(licenceKey, profileData)
                  }}
                  className="flex-1 py-3 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-all shadow-[0_4px_14px_rgba(37,99,235,0.35)] cursor-pointer"
                >
                  ✦ Confirm
                </button>
              </div>

              {/* Edit key section */}
              {!showKeyEdit ? (
                <button
                  onClick={() => setShowKeyEdit(true)}
                  className="w-full mt-3 text-xs text-slate-400 hover:text-blue-600 transition-colors font-medium cursor-pointer"
                >
                  Use a different key?
                </button>
              ) : (
                <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl p-4 text-left">
                  <p className="text-xs font-bold text-amber-700 mb-1 flex items-center gap-1.5">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1L1 10h10L6 1z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" /><path d="M6 5v2.5M6 8.5v.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>
                    Warning — copy your key first
                  </p>
                  <p className="text-xs text-amber-700 mb-3 leading-relaxed">
                    Your current key will be removed from this device. You may need it again for remaining uses.
                  </p>
                  <div className="flex items-center justify-between gap-2 bg-white border border-amber-200 rounded-lg px-3 py-2 mb-3">
                    <span className="font-mono text-xs text-slate-900 tracking-widest truncate">{licenceKey}</span>
                    <button
                      onClick={() => { navigator.clipboard.writeText(licenceKey); setKeyCopied(true); setTimeout(() => setKeyCopied(false), 2000) }}
                      className="text-xs font-semibold text-blue-600 flex-shrink-0 hover:text-blue-700 transition-colors cursor-pointer"
                    >
                      {keyCopied ? '✓ Copied!' : 'Copy'}
                    </button>
                  </div>
                  <button
                    onClick={() => {
                      localStorage.removeItem(LS_KEY)
                      localStorage.removeItem(LS_REMAINING)
                      setLicenceKey('')
                      setRemaining(null)
                      setShowConfirm(false)
                      setShowKeyEdit(false)
                      setShowGate(true)
                    }}
                    className="w-full py-2.5 rounded-xl bg-amber-500 text-white text-xs font-semibold hover:bg-amber-600 transition-all cursor-pointer"
                  >
                    I've copied it — Change Key
                  </button>
                  <button onClick={() => setShowKeyEdit(false)} className="w-full mt-1.5 py-2 text-xs font-medium text-slate-400 hover:text-slate-500 transition-colors cursor-pointer">
                    Keep current key
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="min-h-screen flex flex-col bg-[#F5F8FF]">
        <ProgressBar
          step={step}
          onBack={() => {
            if (step === 1) navigate(-1)
            else goBack()
          }}
          onStepClick={(targetStep) => {
            if (targetStep < step) {
              setTried(false);
              setStep(targetStep);
            }
          }}
        />

        <div className="flex-1 flex justify-center px-4 sm:px-6 py-8 pb-24">
          <div className="w-full max-w-[680px] bg-white border border-blue-100 shadow-[0_8px_30px_rgba(37,99,235,0.08)] rounded-xl p-6 sm:p-10">

            <StepHeader step={step} title={PAGE_TITLES[step - 1]} desc={PAGE_DESCS[step - 1]} />

            {/* ═══ STEP 1 ═══ */}
            {step === 1 && (
              <div className="animate-[fadeIn_0.3s_ease]">
                <Field label="Full Name" required err={hasErr('name')}>
                  <TextInput value={form.name} onChange={v => set('name', v)} placeholder="Your full name" err={hasErr('name')} />
                </Field>

                <div className="flex gap-5 items-start mb-6">
                  <div className="w-2/5 md:w-3/5">
                    <Field label="Age" required err={hasErr('age')}>
                      <TextInput type="number" min="16" max="75" placeholder="e.g. 28" value={form.age} onChange={v => set('age', v)} err={hasErr('age')} />
                    </Field>
                  </div>
                  <div className="w-3/5 md:w-2/5">
                    <Field label="Gender" required err={hasErr('gender')}>
                      <GenderRadio value={form.gender} onChange={v => set('gender', v)} />
                    </Field>
                  </div>
                </div>

                <Field label="Occupation / Role" required err={hasErr('occupation')}>
                  <OccupationField value={form.occupation} onChange={v => set('occupation', v)} hasError={hasErr('occupation')} />
                </Field>

                <Field label="Education Level" required err={hasErr('education')}>
                  <SelectInput value={form.education} onChange={v => set('education', v)} options={EDUCATIONS} placeholder="Select your education…" err={hasErr('education')} />
                </Field>

                <Field label="Personal Strengths" hint="Pick all that apply" required err={hasErr('strength')}>
                  <ChipsWrap err={hasErr('strength')}>
                    {STRENGTHS.map(s => <Chip key={s} label={s} on={form.strengths.includes(s)} onClick={() => togM('strengths', s)} />)}
                  </ChipsWrap>
                </Field>

                <Field label="Work Style Preference" required err={hasErr('preference')}>
                  <PreferenceField value={form.preference} onChange={v => set('preference', v)} hasError={hasErr('preference')} />
                </Field>

                <Field label={`Weekly hours — ${form.weekly_hours}h`} hint="Drag to adjust">
                  <Slider
                    value={form.weekly_hours} onChange={v => set('weekly_hours', v)}
                    min={2} max={60} leftLabel="2h" rightLabel="60h" valueLabel={`${form.weekly_hours}h/wk`}
                  />
                </Field>
              </div>
            )}

            {/* ═══ STEP 2 ═══ */}
            {step === 2 && (
              <div className="animate-[fadeIn_0.3s_ease]">
                <Field label="Industries of interest" hint="Multi-select" required err={hasErr('industry')}>
                  <ChipsWrap err={hasErr('industry')}>
                    {INDUSTRIES.map(s => <Chip key={s} label={s} on={form.industries.includes(s)} onClick={() => togM('industries', s)} />)}
                  </ChipsWrap>
                </Field>

                <Field label="Main Problem You Want to Solve" required err={hasErr('problem')}>
                  <ProblemField value={form.problem} onChange={v => set('problem', v)} hasError={hasErr('problem')} />
                </Field>

                <Field label="Preferred business model" hint="Multi-select" required err={hasErr('business model')}>
                  <ChipsWrap err={hasErr('business model')}>
                    {BIZ_MODELS.map(s => <Chip key={s} label={s} on={form.business_model.includes(s)} onClick={() => togM('business_model', s)} />)}
                  </ChipsWrap>
                </Field>

                <Field label="Past Results / Experience Level" hint="Optional">
                  <SelectInput value={form.experience} onChange={v => set('experience', v)} options={EXPERIENCE_LEVELS} placeholder="Select experience level…" />
                </Field>

                <Field label="Describe your business idea" hint="Be specific — even a rough paragraph helps" required err={hasErr('business idea')}>
                  <TextArea rows={4} value={form.business_idea} onChange={v => set('business_idea', v)}
                    placeholder="e.g. An app connecting tutors with students in Tier 2 cities, charging 12% commission…"
                    err={hasErr('business idea')} />
                </Field>
              </div>
            )}

            {/* ═══ STEP 3 ═══ */}
            {step === 3 && (
              <div className="animate-[fadeIn_0.3s_ease]">
                <Field label="Startup capital available" required err={hasErr('capital')}>
                  <ChipsWrap err={hasErr('capital')}>
                    {CAPITALS.map(s => <Chip key={s} label={s} on={form.capital === s} onClick={() => togS('capital', s)} />)}
                  </ChipsWrap>
                </Field>

                <Field label="Target monthly income" required err={hasErr('income')}>
                  <ChipsWrap err={hasErr('income')}>
                    {INCOMES.map(s => <Chip key={s} label={s} on={form.income_target === s} onClick={() => togS('income_target', s)} />)}
                  </ChipsWrap>
                </Field>

                <Field label="Price Comfort Zone" hint="Optional">
                  <SelectInput value={form.price_zone} onChange={v => set('price_zone', v)} options={PRICE_ZONES} placeholder="Select price range…" />
                </Field>

                <Field label="Timeline to first revenue" required err={hasErr('timeline')}>
                  <ChipsWrap err={hasErr('timeline')}>
                    {TIMELINES.map(s => <Chip key={s} label={s} on={form.timeline === s} onClick={() => togS('timeline', s)} />)}
                  </ChipsWrap>
                </Field>

                <Field label={`Risk appetite — ${RISK_MAP[form.risk_level]}`}>
                  <Slider
                    value={form.risk_level} onChange={v => set('risk_level', v)}
                    min={1} max={5} leftLabel="Safe" rightLabel="Bold" valueLabel={RISK_MAP[form.risk_level]}
                  />
                </Field>
              </div>
            )}

            {/* ═══ STEP 4 ═══ */}
            {step === 4 && (
              <div className="animate-[fadeIn_0.3s_ease]">
                <Field label="Your city" hint="Select from dropdown — or use manual entry if not found" required>
                  <CityAutocomplete value={form.location} onChange={v => set('location', v)} onValidChange={setLocOk} />
                  {tried && !locOk && (
                    <div className="mt-1.5 text-xs font-medium text-red-500">
                      ⚠ Confirm your city from the dropdown, or use "Enter city manually"
                    </div>
                  )}
                </Field>

                <Field label="Challenges you foresee" hint="Pick all that apply" required err={hasErr('challenge')}>
                  <ChipsWrap err={hasErr('challenge')}>
                    {CHALLENGES.map(s => <Chip key={s} label={s} on={form.challenges.includes(s)} onClick={() => togM('challenges', s)} />)}
                  </ChipsWrap>
                </Field>

                <Field label="Work Restrictions" required err={hasErr('restriction')}>
                  <SelectInput value={form.restriction} onChange={v => set('restriction', v)} options={WORK_RESTRICTIONS} placeholder="Select restriction…" err={hasErr('restriction')} />
                </Field>

                <Field label="Existing assets" hint="Skills, contacts, tools, audience, expertise" required err={hasErr('assets')}>
                  <TextArea rows={3} value={form.assets} onChange={v => set('assets', v)}
                    placeholder="e.g. 5 years in HR, Python skills, 3K LinkedIn followers…" err={hasErr('assets')} />
                </Field>

                <Field label="Anything else?" hint="Optional">
                  <TextArea rows={2} value={form.extra_context} onChange={v => set('extra_context', v)}
                    placeholder="Previous failures, location advantages, family context…" />
                </Field>
              </div>
            )}

            {/* ═══ STEP 5 ═══ */}
            {step === 5 && (
              <div className="animate-[fadeIn_0.3s_ease]">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-slate-200 border border-slate-200 rounded-lg overflow-hidden mb-8">
                  {[
                    { l: 'Name & Age', v: [form.name, form.age].filter(Boolean).join(', ') || '—' },
                    { l: 'Role', v: form.occupation || '—' },
                    { l: 'Education', v: form.education || '—' },
                    { l: 'Strengths', v: form.strengths.slice(0, 3).join(', ') + (form.strengths.length > 3 ? ` +${form.strengths.length - 3}` : '') || '—' },
                    { l: 'Industries', v: form.industries.slice(0, 2).join(', ') + (form.industries.length > 2 ? ` +${form.industries.length - 2}` : '') || '—' },
                    { l: 'Capital', v: form.capital || '—' },
                    { l: 'Target/mo', v: form.income_target || '—' },
                    { l: 'Timeline', v: form.timeline || '—' },
                    { l: 'Location', v: form.location || '—' },
                  ].map((c, i) => (
                    <div key={i} className="bg-slate-50 px-4 py-3 flex flex-col gap-1 transition-colors hover:bg-amber-50/40">
                      <span className="font-mono text-[9px] font-medium text-slate-300 uppercase tracking-wide">{c.l}</span>
                      <span className="text-[12.5px] text-slate-700 font-semibold leading-snug">{c.v}</span>
                    </div>
                  ))}
                </div>

                <Field label="Preferred Output Language" required err={hasErr('language')}>
                  <select
                    className="w-full border-[1.5px] rounded-lg bg-white text-[#2C2C2C] text-sm px-3.5 py-2.5 outline-none transition-colors border-blue-100 focus:border-blue-600 focus:ring-[3px] focus:ring-blue-600/15 appearance-none cursor-pointer"
                    value={form.language}
                    onChange={e => set('language', e.target.value)}
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg width='11' height='7' viewBox='0 0 11 7' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l4.5 4.5L10 1' stroke='%23CBCBCB' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E")`,
                      backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center',
                    }}
                  >
                    <option value="English">English</option>
                    <option value="Roman Hindi">Hinglish (Roman Hindi)</option>
                  </select>
                </Field>

                <Field label="Strategy direction" hint="Choose one to guide the AI's emphasis" required err={hasErr('strategy')}>
                  <ChipsWrap err={hasErr('strategy')}>
                    {FOCUSES.map(s => <Chip key={s} label={s} on={form.strategy_focus === s} onClick={() => togS('strategy_focus', s)} />)}
                  </ChipsWrap>
                </Field>

                {externalError && (
                  <div className="flex items-start gap-2 bg-red-50 border-[1.5px] border-red-200 rounded-lg px-4 py-3.5 mt-4 text-[13px] font-medium text-red-600">
                    <span>!</span> {externalError}
                  </div>
                )}
              </div>
            )}

            {/* MISSING FIELDS PANEL */}
            {tried && !ok && (
              <div className="mt-5 px-4.5 py-3.5 bg-amber-50/70 border-[1.5px] border-amber-300 rounded-lg animate-[fadeIn_0.2s_ease]">
                <p className="flex items-center gap-1.5 text-[12.5px] font-bold text-amber-800 mb-2">
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                    <circle cx="6.5" cy="6.5" r="5.5" stroke="currentColor" strokeWidth="1.2" />
                    <path d="M6.5 3.5V7M6.5 9v.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                  </svg>
                  Complete these required fields:
                </p>
                <ul className="flex flex-col gap-0.5 pl-[18px]">
                  {missing.map((m, i) => (
                    <li key={i} className="relative text-xs text-amber-800 before:content-['–'] before:absolute before:-left-3.5 before:text-amber-400">{m}</li>
                  ))}
                </ul>
              </div>
            )}

            <NavigationButtons
              step={step}
              totalSteps={STEPS.length}
              onBack={goBack}
              onNext={tryNext}
              onSubmit={doSubmit}
              onResetStep={resetStep}
            />
          </div>
        </div>
      </div>
    </>
  )
}