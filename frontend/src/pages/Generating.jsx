"use client"
import React, { useEffect, useRef, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { clearForm } from '../services/formPersistence.js'
import { trackLeadPaid, trackUserPaid } from '../services/sheetsService.js' // Add this

const API = import.meta.env.VITE_API_URL || ''
const TEST_MODE = import.meta.env.VITE_TEST_MODE || 'false'

const LS_RESULT = 'cp_result'
const LS_PDF_DOWNLOADED = 'cp_pdf_downloaded'
const LS_PDF_CONSUMED = 'cp_pdf_consumed'
const LS_REMAINING = 'cp_remaining'
const LS_KEY = 'cp_licence_key'

const STEPS = [
  { id: 1, label: 'Parsing your personal profile', dur: 10000 },
  { id: 2, label: 'Matching market opportunities', dur: 15000 },
  { id: 3, label: 'Building financial projections', dur: 5000 },
  { id: 4, label: 'Writing 90-day action plan', dur: 20000 },
  { id: 5, label: 'Generating competitive analysis', dur: 20000 },
  { id: 6, label: 'Assembling strategy document', dur: 18000 },
]

const QUOTES = [
  '"Strategy without tactics is the slowest route to victory." — Sun Tzu',
  '"The best time to start was yesterday. The next best time is now."',
  '"An idea without a plan is just a dream."',
  '"Execution separates the entrepreneurs from the dreamers."',
]

export default function Generating() {
  const navigate = useNavigate()
  const location = useLocation()

  const { profile, licenceKey } = location.state || {}

  const [activeStep, setActiveStep] = useState(0)
  const [doneSteps, setDoneSteps] = useState([])
  const [quoteIdx, setQuoteIdx] = useState(0)
  const [dots, setDots] = useState('')
  const [error, setError] = useState(null)

  const calledRef = useRef(false)

  // ── Guard: if arrived without state, send back to form ─────────
  useEffect(() => {
    if (!profile || !licenceKey) {
      navigate('/form', { replace: true })
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // ── Step progress animation ─────────────────────────────────────
  useEffect(() => {
    let i = 0
    const run = () => {
      if (i >= STEPS.length) return
      setActiveStep(i)
      setTimeout(() => {
        setDoneSteps(prev => [...prev, i])
        i++
        run()
      }, STEPS[i].dur)
    }
    run()
  }, [])

  // ── Quotes rotation ─────────────────────────────────────────────
  useEffect(() => {
    const id = setInterval(() => setQuoteIdx(p => (p + 1) % QUOTES.length), 5000)
    return () => clearInterval(id)
  }, [])

  // ── Dots animation ──────────────────────────────────────────────
  useEffect(() => {
    const id = setInterval(() => setDots(d => d.length >= 3 ? '' : d + '.'), 500)
    return () => clearInterval(id)
  }, [])

  // ── API call ────────────────────────────────────────────────────
  useEffect(() => {
    if (!profile || !licenceKey) return
    if (calledRef.current) return
    calledRef.current = true

    async function generate() {
      try {
        const res = await fetch(`${API}/api/generate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ profile, licence_key: licenceKey }),
        })

        if (!res.ok) {
          const err = await res.json().catch(() => ({}))

          // Key exhausted / invalid → send back to form, gate will re-open
          if (res.status === 403) {
            localStorage.removeItem(LS_KEY)
            navigate('/form', {
              replace: true,
              state: {
                restoreStep: 5,
                error: err.detail || 'Your licence key is no longer valid. Please enter a new key.',
              },
            })
            return
          }

          throw new Error(err.detail || `Server error ${res.status}`)
        }

        const data = await res.json()

        if (data.remaining_generations !== undefined) {
          localStorage.setItem(LS_REMAINING, String(data.remaining_generations))
        }

        // Reset PDF tracking for fresh result
        localStorage.setItem(LS_PDF_DOWNLOADED, 'false')
        localStorage.setItem(LS_PDF_CONSUMED, 'false')
        localStorage.setItem(LS_RESULT, JSON.stringify(data))

        if (TEST_MODE == 'false')
          clearForm()
        // NEW: Mark the lead as PAID in MongoDB and move them to Sheet 3
        const savedLeadId = localStorage.getItem('cp_temp_lead_id')
        const payloadProfile = { ...profile, lead_id: savedLeadId }

        trackLeadPaid(payloadProfile, licenceKey)
        // Grab the temp email we saved in Form.jsx and update the user
        const savedEmail = localStorage.getItem('cp_temp_email')
        if (savedEmail) {
          trackUserPaid(savedEmail)
        }

        navigate('/results', {
          replace: true,
          state: { result: data, profile, licenceKey },
        })

      } catch (e) {
        console.error('Generate error:', e)
        // On failure → go back to form at step 5, restore all answers, show error
        navigate('/form', {
          replace: true,
          state: {
            restoreStep: 5,
            error: e.message || 'Strategy generation failed. Please try again.',
          },
        })
      }
    }

    generate()
  }, [profile, licenceKey, navigate])

  const pct = Math.round((doneSteps.length / STEPS.length) * 100)

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#f5f7fb] px-4">
      <div className="w-full max-w-3xl text-center max-h-[90vh] flex flex-col">

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-2 mt-2">
          Building your strategy{dots}
        </h1>

        <p className="text-sm text-gray-500 mb-10">
          We're analyzing your inputs and crafting your personalized plan.
        </p>

        {/* PROGRESS CIRCLE */}
        <div className="flex justify-center mb-10">
          <div className="relative w-32 h-32 sm:w-40 sm:h-40">
            <svg viewBox="0 0 180 180" className="w-full h-full">
              <circle cx="90" cy="90" r="76" stroke="rgba(37,99,235,0.15)" strokeWidth="5" fill="none" />
              <circle
                cx="90" cy="90" r="76"
                stroke="#2563EB" strokeWidth="5" fill="none"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 76}`}
                strokeDashoffset={`${2 * Math.PI * 76 * (1 - pct / 100)}`}
                transform="rotate(-90 90 90)"
                style={{ transition: 'stroke-dashoffset 0.6s ease' }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-3xl font-semibold">
              {pct}<span className="text-lg ml-1">%</span>
            </div>
          </div>
        </div>

        {/* STEPS BOX */}
        <div className="bg-white rounded-xl shadow-sm p-6 text-left max-w-lg mx-auto">
          {STEPS.map((s, i) => {
            const done = doneSteps.includes(i)
            const active = activeStep === i && !done

            if (i === 0) {
              return (
                <div key={s.id} className="mb-4">
                  <div className="text-sm font-medium text-black mb-1">{s.label}</div>
                  <div className="h-[2px] bg-gray-200 rounded-full overflow-hidden">
                    <div className={`h-full transition-all duration-500 ${done ? 'w-full bg-green-500' : 'w-1/2 bg-blue-500'}`} />
                  </div>
                </div>
              )
            }

            return (
              <div key={s.id} className="flex items-start gap-3 py-2">
                <div className="flex flex-col items-center">
                  <span className={`w-2.5 h-2.5 rounded-full mt-1 ${done ? 'bg-green-500' : active ? 'bg-blue-500' : 'bg-gray-300'}`} />
                  {i !== STEPS.length - 1 && <div className="w-[2px] h-6 bg-gray-200 mt-1" />}
                </div>
                <div className="flex-1 text-sm text-gray-600">{s.label}</div>
                {active && <span className="w-3 h-3 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mt-1" />}
              </div>
            )
          })}
        </div>

        <p className="mt-8 text-sm text-gray-500 italic max-w-md mx-auto">
          {QUOTES[quoteIdx]}
        </p>
      </div>
    </div>
  )
}
