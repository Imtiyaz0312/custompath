"use client"
// Custom path Result.jsx

import React, { useState } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import FeedbackPopup from '../components/Feedback.jsx'
import LicenceGate from '../components/layout/LicenceGate.jsx'
import { useToast } from '../components/ui/UI.jsx'
import { trackDownload } from '../services/sheetsService.js'
import { clearForm } from '../services/formPersistence.js'
import { Download } from 'lucide-react'

const API = import.meta.env.VITE_API_URL || ''
const TEST_PDF = import.meta.env.VITE_TEST_MODE || false

const LS_RESULT = 'cp_result'
const LS_PROFILE = 'cp_profile'
const LS_PDF_DOWNLOADED = 'cp_pdf_downloaded'
const LS_PDF_CONSUMED = 'cp_pdf_consumed'
const LS_REMAINING = 'cp_remaining'
const LS_KEY = 'cp_licence_key'
const LS_VIEW = 'cp_view'

const SECTION_ORDER = [
  'EXECUTIVE SUMMARY', 'RECOMMENDED BUSINESS', 'TARGET MARKET',
  'REVENUE MODEL', '90-DAY ACTION PLAN', 'MARKETING STRATEGY',
  'FINANCIAL PLAN', 'RISK MITIGATION', 'SCALING ROADMAP', 'COMPETITIVE ADVANTAGE',
]

const SECTION_ICONS = {
  'EXECUTIVE SUMMARY': '📋',
  'RECOMMENDED BUSINESS': '🏢',
  'TARGET MARKET': '🎯',
  'REVENUE MODEL': '💰',
  '90-DAY ACTION PLAN': '📅',
  'MARKETING STRATEGY': '📣',
  'FINANCIAL PLAN': '📊',
  'RISK MITIGATION': '🛡️',
  'SCALING ROADMAP': '🚀',
  'COMPETITIVE ADVANTAGE': '⚡',
}

function formatContent(text) {
  if (!text) return null
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .split('\n')
    .filter(l => l.trim())
    .map((line) => {
      const clean = line.trim()
      if (clean.startsWith('- ') || clean.startsWith('• ')) {
        return `<div class="flex gap-2.5 mb-2.5 items-start pl-1"><span class="text-blue-600 text-[10px] flex-shrink-0 mt-1.5">◦</span><span>${clean.slice(2)}</span></div>`
      }
      if (/^(Phase|Week|Month|Step|Stage)\s/.test(clean) && clean.includes(':')) {
        return `<p class="font-semibold text-[#1e3a5f] text-sm mt-4 mb-1.5">${clean}</p>`
      }
      return `<p class="mb-3">${clean}</p>`
    })
    .join('')
}

function pdfButtonLabel({ downloading, pdfProgress, pdfDownloaded, pdfConsumed }) {
  if (downloading) return `Generating PDF ${pdfProgress}%…`
  if (!pdfDownloaded) return <><Download className="size-4" /> Download PDF</>
  if (pdfDownloaded && !pdfConsumed) return <><Download className="size-4" /> Download Again</>
  return <><Download className="size-4" /> Download Again (Uses 1 Generation)</>
}

export default function Result() {
  const navigate = useNavigate()
  const location = useLocation()
  const toast = useToast()

  // Read result + profile from navigation state, fall back to localStorage
  const stateResult = location.state?.result ?? null
  const stateProfile = location.state?.profile ?? null
  const stateLicenceKey = location.state?.licenceKey ?? null

  const result = stateResult ?? (() => { try { return JSON.parse(localStorage.getItem(LS_RESULT)) } catch { return null } })()
  const profile = stateProfile ?? (() => { try { return JSON.parse(localStorage.getItem(LS_PROFILE)) } catch { return null } })()
  const licenceKey = stateLicenceKey ?? localStorage.getItem(LS_KEY) ?? null

  // If nothing in state or storage, bounce to form
  if (!result) {
    navigate('/form', { replace: true })
    return null
  }

  const [pdfDownloaded, setPdfDownloaded] = useState(() => localStorage.getItem(LS_PDF_DOWNLOADED) === 'true')
  const [pdfConsumed, setPdfConsumed] = useState(() => localStorage.getItem(LS_PDF_CONSUMED) === 'true')
  const [remaining, setRemaining] = useState(() => {
    const v = localStorage.getItem(LS_REMAINING)
    return v ? parseInt(v, 10) : null
  })

  const [tocOpen, setTocOpen] = useState(false)
  const [downloading, setDownloading] = useState(false)
  const [pdfProgress, setPdfProgress] = useState(0)
  const [showFeedback, setShowFeedback] = useState(false)
  const [showGate, setShowGate] = useState(false)

  // Custom Confirmation Modal States
  const [showPdfConfirm, setShowPdfConfirm] = useState(false)
  const [showRestartConfirm, setShowRestartConfirm] = useState(false)


  const rawSections = result?.sections || {}
  const sections = Object.fromEntries(
    Object.entries(rawSections.sections || rawSections).map(([k, v]) => [
      k, typeof v === 'string' ? v : JSON.stringify(v),
    ])
  )
  const presentSections = SECTION_ORDER.filter(s => sections[s])
  const completedCount = presentSections.length

  const getLoadingText = () => {
    if (pdfProgress < 30) return 'Structuring strategy…'
    if (pdfProgress < 70) return 'Designing layout…'
    return 'Finalizing PDF…'
  }

  // ── PDF DOWNLOAD ─────────────────────────────────────────────────
  async function handleDownloadClick() {
    if (!sections || Object.keys(sections).length === 0) {
      toast('Please generate a strategy first!', 'error')
      return
    }

    const currentKey = localStorage.getItem(LS_KEY)

    if (pdfDownloaded) {
      if (!currentKey) {
        setShowGate(true)
        return
      }

      // Open the styled confirmation modal instead of standard prompt
      setShowPdfConfirm(true)
      return
    }

    if (TEST_PDF) {
      await handleDownloadTestPDF()
    } else {
      await doDownload()
    }
  }

  async function handleConfirmRedownload() {
    setShowPdfConfirm(false)
    const currentKey = localStorage.getItem(LS_KEY)

    try {
      const res = await fetch(`${API}/api/key/consume`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ licence_key: currentKey }),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        // Key exhausted / invalid → show LicenceGate so user can enter a new key
        if (res.status === 403) {
          setShowGate(true)
          return
        }
        throw new Error(err.detail || 'Could not consume licence use')
      }
      const data = await res.json()
      if (data.remaining !== undefined) {
        setRemaining(data.remaining)
        localStorage.setItem(LS_REMAINING, String(data.remaining))
      }
    } catch (e) {
      toast('Licence error: ' + e.message, 'error')
      return
    }

    // After success, trigger actual download
    if (TEST_PDF) {
      await handleDownloadTestPDF()
    } else {
      await doDownload()
    }
  }

  function handleGateKey(key) {
    setShowGate(false)
    localStorage.setItem(LS_KEY, key)
    // Re-trigger download now that we have a fresh key
    handleDownloadClick()
  }

  async function handleDownloadTestPDF() {
    setDownloading(true)
    setPdfProgress(0)

    let progress = 0
    const interval = setInterval(() => {
      progress += Math.random() * 15
      if (progress >= 90) progress = 90
      setPdfProgress(Math.floor(progress))
    }, 400)

    try {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 2000))

      const a = document.createElement('a')
      a.href = '/test-strategy.pdf'
      a.download = `${(profile?.name || 'Strategy').replace(/\s+/g, '_')}_CustomPath.pdf`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)

      clearInterval(interval)
      setPdfProgress(100)

      const wasFirstDownload = !pdfDownloaded

      setPdfDownloaded(true)
      setPdfConsumed(true)
      localStorage.setItem(LS_PDF_DOWNLOADED, 'true')
      localStorage.setItem(LS_PDF_CONSUMED, 'true')

      const currentKey = localStorage.getItem(LS_KEY)
      trackDownload(profile, currentKey)

      setTimeout(() => {
        setDownloading(false)
        setPdfProgress(0)
        if (wasFirstDownload) setTimeout(() => setShowFeedback(true), 800)
      }, 500)
    } catch (e) {
      clearInterval(interval)
      setDownloading(false)
      setPdfProgress(0)
      toast('Test PDF download failed: ' + e.message, 'error')
    }
  }

  async function doDownload() {
    setDownloading(true)
    setPdfProgress(0)

    let progress = 0
    const interval = setInterval(() => {
      progress += Math.random() * 2.5
      if (progress >= 90) progress = 90
      setPdfProgress(Math.floor(progress))
    }, 1800)

    try {
      const sectionsToSend = sections
      const res = await fetch(`${API}/api/generate-pdf`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sections: sectionsToSend, profile }),
      })

      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.detail || 'PDF generation failed')
      }

      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${(profile?.name || 'Strategy').replace(/\s+/g, '_')}_CustomPath.pdf`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)

      clearInterval(interval)
      setPdfProgress(100)

      const wasFirstDownload = !pdfDownloaded

      // Mark state
      setPdfDownloaded(true)
      setPdfConsumed(true)
      localStorage.setItem(LS_PDF_DOWNLOADED, 'true')
      localStorage.setItem(LS_PDF_CONSUMED, 'true')

      // Track
      const currentKey = localStorage.getItem(LS_KEY)
      trackDownload(profile, currentKey)

      setTimeout(() => {
        setDownloading(false)
        setPdfProgress(0)
        // Show feedback popup after very first download
        if (wasFirstDownload) setTimeout(() => setShowFeedback(true), 800)
      }, 500)

    } catch (e) {
      clearInterval(interval)
      setDownloading(false)
      setPdfProgress(0)
      toast('PDF download failed: ' + e.message, 'error')
    }
  }

  // ── RESTART ─────────────────────────────────────────────────────
  // async function handleRestart() {
  //   const ok = window.confirm('Go back to the beginning? Your strategy will be lost.')
  //   if (!ok) return

  //   localStorage.removeItem(LS_VIEW)
  //   localStorage.removeItem(LS_RESULT)
  //   localStorage.removeItem(LS_PROFILE)
  //   localStorage.removeItem(LS_PDF_DOWNLOADED)
  //   localStorage.removeItem(LS_PDF_CONSUMED)
  //   clearForm()
  //   navigate('/', { replace: true })
  // }
  // ── RESTART ─────────────────────────────────────────────────────
  function handleRestart() {
    setShowRestartConfirm(true) // Just opens the modal
  }

  function confirmRestart() {
    setShowRestartConfirm(false)
    localStorage.removeItem(LS_VIEW)
    localStorage.removeItem(LS_RESULT)
    localStorage.removeItem(LS_PROFILE)
    localStorage.removeItem(LS_PDF_DOWNLOADED)
    localStorage.removeItem(LS_PDF_CONSUMED)
    clearForm()
    navigate('/', { replace: true })
  }

  const dlWarn = pdfConsumed && pdfDownloaded

  return (
    <>
      {showGate && (
        <LicenceGate onValidKey={handleGateKey} onClose={() => setShowGate(false)}>
          <div />
        </LicenceGate>
      )}

      {/* ── PDF re-download confirmation ── */}
      {showPdfConfirm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[10000] px-4">
          <div className="bg-white rounded-2xl w-full max-w-[380px] shadow-2xl overflow-hidden">
            <div className="h-1 bg-blue-600" />
            <div className="p-7 text-center">
              <div className="text-4xl mb-3">⬇️</div>
              <h2 className="text-lg font-semibold text-slate-900 mb-1">
                Download Again?
              </h2>
              <p className="text-xs text-slate-500 mb-5 leading-relaxed">
                You've already downloaded this strategy. Downloading again will use <strong className="text-slate-900 font-bold">1 generation</strong> from your active licence key.
              </p>
              {licenceKey && (
                <div className="bg-blue-50 border border-slate-200 rounded-xl px-4 py-2.5 mb-5 flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-slate-900 truncate">{licenceKey}</span>
                  <span className="text-xs text-blue-600 font-medium flex-shrink-0">
                    {remaining !== null ? `${remaining} left` : '? left'}
                  </span>
                </div>
              )}
              <div className="flex gap-3">
                <button
                  onClick={() => setShowPdfConfirm(false)}
                  className="flex-1 py-3 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:border-blue-600 hover:text-blue-600 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmRedownload}
                  className="flex-1 py-3 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-all shadow-[0_4px_14px_rgba(37,99,235,0.35)]"
                >
                  Use 1 & Download
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Restart confirmation modal ── */}
      {showRestartConfirm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[10000] px-4">
          <div className="bg-white rounded-2xl w-full max-w-[380px] shadow-2xl overflow-hidden">
            <div className="h-1 bg-blue-600" />
            <div className="p-7 text-center">
              <div className="text-4xl mb-3">⚠️</div>
              <h2 className="text-lg font-semibold text-slate-900 mb-1">
                Start Over?
              </h2>
              <p className="text-xs text-slate-500 mb-5 leading-relaxed">
                Are you sure you want to go back to the beginning? <strong className="text-slate-900 font-bold">Your current strategy will be lost.</strong>
              </p>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowRestartConfirm(false)}
                  className="flex-1 py-3 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:border-blue-600 hover:text-blue-600 transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmRestart}
                  className="flex-1 py-3 rounded-xl bg-red-500/90 text-white text-sm font-semibold hover:bg-red-600 transition-all shadow-[0_4px_14px_rgba(239,68,68,0.35)] cursor-pointer"
                >
                  Yes, Start Over
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="h-[90vh] flex flex-col overflow-hidden">

        {/* ── TOPBAR ───────────────────────────────────────────── */}
        <div className="flex justify-between items-center px-4 sm:px-8 py-3 bg-white border-b border-slate-200 sticky top-0 z-50">
          <Link
            to="/"
            className="font-bold text-xs sm:text-sm md:text-base no-underline text-inherit hover:opacity-80 transition-opacity logo-font"
          >
            Custom<span className="text-blue-600 logo-font">Path</span>
          </Link>

          <div className="flex items-center gap-2.5 ml-auto">
            {/* PDF Download Button */}
            <div className="flex flex-col items-end gap-1">
              <button
                className={`px-5 py-2.5 text-white rounded-lg text-[13px] flex items-center gap-1.5 transition-colors ${dlWarn ? 'bg-amber-500 hover:bg-amber-600' : 'bg-blue-600 hover:bg-blue-700 cursor-pointer'}`}
                onClick={handleDownloadClick}
                disabled={downloading}
                title={dlWarn ? 'Re-downloading costs 1 licence use' : 'Download your strategy as a PDF'}
              >
                {downloading && (
                  <span className="inline-flex items-center">
                    <svg width="16" height="16" viewBox="0 0 16 16">
                      <circle cx="8" cy="8" r="6" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
                      <circle
                        cx="8" cy="8" r="6" fill="none" stroke="#fff" strokeWidth="2"
                        strokeDasharray={`${2 * Math.PI * 6}`}
                        strokeDashoffset={`${2 * Math.PI * 6 * (1 - pdfProgress / 100)}`}
                        transform="rotate(-90 8 8)"
                        style={{ transition: 'stroke-dashoffset 0.4s ease' }}
                      />
                    </svg>
                  </span>
                )}
                {pdfButtonLabel({ downloading, pdfProgress, pdfDownloaded, pdfConsumed })}
              </button>
              {downloading && (
                <div className="text-[11px] text-slate-400 whitespace-nowrap">{getLoadingText()} — usually 3–5 mins</div>
              )}
            </div>

            <button className="hidden md:inline-flex px-4 py-3 bg-transparent border border-slate-200 rounded-lg text-[13px] hover:bg-slate-50 transition-colors cursor-pointer" onClick={handleRestart}>
              Start Over
            </button>
            <button
              className="hidden md:inline-flex px-4 py-3 bg-transparent border border-slate-200 rounded-lg text-[13px] hover:bg-slate-50 transition-colors cursor-pointer"
              onClick={() => setShowFeedback(true)}
            >
              Give Feedback
            </button>

            <button className="md:hidden bg-none border-none text-lg cursor-pointer ml-1" onClick={() => setTocOpen(true)}>☰</button>
          </div>
        </div>

        {/* ── MOBILE DRAWER ────────────────────────────────────── */}
        {tocOpen && (
          <div className="fixed inset-0 bg-black/40 z-[100]" onClick={() => setTocOpen(false)}>
            <div className="w-[260px] h-full bg-white p-4 animate-[slideIn_0.25s_ease]" onClick={e => e.stopPropagation()}>
              <div className="flex justify-between mb-4">
                <span>Contents</span>
                <button onClick={() => setTocOpen(false)} className='cursor-pointer'>✕</button>
              </div>
              <nav className="flex flex-col gap-1">
                {presentSections.map((sec, i) => (
                  <a key={sec} href={`#sec-${i}`} onClick={() => setTocOpen(false)} className="flex gap-2 p-1.5 no-underline hover:bg-slate-50 rounded">
                    <span className="text-[10px] text-slate-400">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-xs text-slate-500">{sec}</span>
                  </a>
                ))}
              </nav>
              <button className="mt-6 w-full text-center px-4 py-3 bg-transparent border border-slate-200 rounded-lg text-[13px] cursor-pointer" onClick={handleRestart}>Start Over</button>
              <button className="mt-2 w-full text-center px-4 py-3 bg-transparent border border-slate-200 rounded-lg text-[13px] cursor-pointer" onClick={() => setShowFeedback(true)}>Give Feedback</button>
            </div>
          </div>
        )}

        {/* ── LAYOUT ───────────────────────────────────────────── */}
        <div className="flex-1 overflow-hidden grid lg:grid-cols-[240px_1fr] max-w-[1200px] mx-auto w-full gap-8 px-4 sm:px-6">

          {/* Sidebar TOC */}
          <aside className="hidden lg:block pt-8 sticky top-[70px] overflow-y-auto h-full scrollbar-hide">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] text-slate-400 tracking-widest">CONTENTS</span>
              <span className="text-[11px] text-slate-400 font-medium">{completedCount} sections</span>
            </div>
            <nav className="flex flex-col gap-1">
              {presentSections.map((sec, i) => (
                <a key={sec} href={`#sec-${i}`} className="flex gap-2 p-1.5 no-underline hover:bg-slate-50 rounded transition-colors">
                  <span className="text-[10px] text-slate-400">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-xs text-slate-500">{sec}</span>
                </a>
              ))}
            </nav>
          </aside>

          {/* Main content */}
          <main className="py-8 overflow-y-auto h-full pr-2 scroll-smooth scrollbar-hide">

            {/* Header card */}
            <div className="bg-blue-600 rounded-2xl mb-8">
              <div className="px-5 sm:px-6 py-4">
                <div className="inline-block text-[10px] font-bold tracking-widest text-blue-600 bg-blue-50 border border-blue-200 rounded-full px-3 py-1 mb-3.5 uppercase">
                  BUSINESS STRATEGY
                </div>
                <h1 className="text-white text-xl sm:text-2xl">
                  {profile?.name ? `${profile.name}'s Custom Business Strategy` : 'Your Business Strategy'}
                </h1>
                {profile && (
                  <div className="flex flex-wrap gap-2 mt-3.5">
                    {[
                      profile.location,
                      profile.occupation,
                      profile.income_target && `Target: ${profile.income_target}/mo`,
                      profile.timeline,
                    ].filter(Boolean).map((item, i) => (
                      <span key={i} className="inline-block text-xs text-white/90 bg-white/15 border border-white/20 rounded-md px-2.5 py-1 font-medium">{item}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Strategy sections */}
            <div className="flex flex-col">
              {presentSections.map((sec, i) => {
                const content = sections[sec]
                const icon = SECTION_ICONS[sec] || '📄'
                return (
                  <section key={sec} id={`sec-${i}`} className="py-6 border-b border-slate-200 scroll-mt-20">
                    <div className="flex items-start gap-3.5 mb-4.5">
                      <span className="text-[22px] leading-none flex-shrink-0 mt-0.5">{icon}</span>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[11px] font-bold text-blue-600 tracking-wider">{String(i + 1).padStart(2, '0')}</span>
                        <h2 className="text-lg font-bold text-slate-900 leading-tight m-0">{sec}</h2>
                      </div>
                    </div>
                    <div
                      className="leading-[1.75] text-[15px] text-slate-700"
                      dangerouslySetInnerHTML={{ __html: formatContent(content) }}
                    />
                  </section>
                )
              })}
            </div>

            {/* Bottom CTA */}
            <div className="mt-12 p-6 sm:p-8 bg-gradient-to-br from-blue-50 to-emerald-50 border border-blue-200 rounded-2xl text-center">
              <p className="text-[15px] text-slate-600 mb-4 font-medium">Ready to take the next step?</p>
              <button
                className={`inline-flex items-center gap-2 px-7 py-3 text-[15px] text-white rounded-lg transition-colors ${dlWarn ? 'bg-amber-500 hover:bg-amber-600' : 'bg-blue-600 hover:bg-blue-700'}`}
                onClick={handleDownloadClick}
                disabled={downloading}
              >
                {downloading ? `Generating ${pdfProgress}%…` : <><Download className="size-4" /> Download Full PDF Strategy</>}
              </button>
            </div>

          </main>
        </div>

        {/* ── FEEDBACK POPUP ───────────────────────────────────── */}
        <FeedbackPopup
          isOpen={showFeedback}
          onClose={() => setShowFeedback(false)}
          onSubmit={async ({ feedback, rating }) => {
            try {
              const currentKey = localStorage.getItem(LS_KEY)
              await fetch(`${API}/api/feedback`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  licence_key: currentKey || null,
                  feedback,
                  rating,
                  profile: profile,
                }),
              })
              toast('Thank you for your feedback! 🙏', 'success')
            } catch (e) {
              console.error('Failed to save feedback', e)
            }
          }}
        />
      </div>
    </>
  )
}