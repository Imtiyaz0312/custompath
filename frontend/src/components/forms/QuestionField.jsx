import React, { useEffect, useRef, useState } from 'react'
import { INDIAN_CITIES, OCCUPATIONS, WORK_STYLES, PROBLEMS } from '../../data/formConstants.js'

/* ── Field wrapper ── */
export function Field({ label, hint, required, err, children }) {
  return (
    <div className="mb-6">
      <div className="flex justify-between items-baseline mb-2">
        <span className="text-[11.5px] font-bold text-slate-800 uppercase tracking-wide">
          {label}{required && <span className="text-amber-500"> *</span>}
        </span>
        {hint && <span className="text-[10.5px] text-slate-400">{hint}</span>}
      </div>
      {children}
      {err && false}
    </div>
  )
}

/* ── Chip ── */
export function Chip({ label, on, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[12.5px] font-medium rounded-full border transition-all select-none cursor-pointer
        ${on
          ? 'bg-blue-600 border-blue-600 text-white font-semibold'
          : 'bg-white border-slate-200 text-slate-500 hover:border-blue-600 hover:bg-blue-50'}`}
    >
      {on && <span className="text-[9px] opacity-85">✓</span>}{label}
    </button>
  )
}

export function ChipsWrap({ err, children }) {
  return (
    <div className={`flex flex-wrap gap-[7px] ${err ? 'p-2 bg-red-50 rounded-lg border border-dashed border-red-300' : ''}`}>
      {children}
    </div>
  )
}

/* ── Standard input / textarea / select styles ── */
const baseInput = 'w-full border-[1.5px] rounded-lg bg-white text-[#2C2C2C] text-sm px-3.5 py-2.5 outline-none transition-colors'
const okBorder = 'border-blue-100 focus:border-blue-600 focus:ring-[3px] focus:ring-blue-600/15'
const errBorder = 'border-red-300 bg-red-50/40 focus:ring-[3px] focus:ring-red-300/20'

export function TextInput({ value, onChange, placeholder, type = 'text', err, ...rest }) {
  return (
    <input
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      className={`${baseInput} ${err ? errBorder : okBorder}`}
      {...rest}
    />
  )
}

export function TextArea({ value, onChange, placeholder, rows = 3, err }) {
  return (
    <textarea
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className={`${baseInput} resize-vertical ${err ? errBorder : okBorder}`}
    />
  )
}

export function SelectInput({ value, onChange, options, placeholder, err }) {
  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      className={`${baseInput} appearance-none cursor-pointer pr-9 ${err ? errBorder : okBorder}`}
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='11' height='7' viewBox='0 0 11 7' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l4.5 4.5L10 1' stroke='%23CBCBCB' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'right 12px center',
      }}
    >
      <option value="">{placeholder}</option>
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
  )
}

/* ── Occupation field with "Other" custom input ── */
export function OccupationField({ value, onChange, hasError }) {
  const [custom, setCustom] = useState('')
  const isOther = value === 'Other' || (value && !OCCUPATIONS.includes(value))
  const dropVal = OCCUPATIONS.includes(value) ? value : (isOther ? 'Other' : value)

  function handleSelect(v) {
    if (v === 'Other') { onChange('Other') } else { onChange(v); setCustom('') }
  }
  function handleCustom(v) { setCustom(v); onChange(v) }

  return (
    <div>
      <SelectInput value={dropVal} onChange={handleSelect} options={OCCUPATIONS} placeholder="Select your role…" err={hasError} />
      {isOther && (
        <div className="mt-2">
          <TextInput value={custom} onChange={handleCustom} placeholder="Please describe your occupation…" />
        </div>
      )}
    </div>
  )
}

/* ── Problem field with "Other" custom input ── */
export function ProblemField({ value, onChange, hasError }) {
  const [custom, setCustom] = useState('')
  const isOther = value === 'Other' || (value && !PROBLEMS.includes(value))
  const dropVal = PROBLEMS.includes(value) ? value : (isOther ? 'Other' : value)

  function handleSelect(v) {
    if (v === 'Other') { onChange('Other') } else { onChange(v); setCustom('') }
  }
  function handleCustom(v) { setCustom(v); onChange(v) }

  return (
    <div>
      <SelectInput value={dropVal} onChange={handleSelect} options={PROBLEMS} placeholder="Select main problem…" err={hasError} />
      {isOther && (
        <div className="mt-2">
          <TextInput value={custom} onChange={handleCustom} placeholder="Describe your problem…" />
        </div>
      )}
    </div>
  )
}

/* ── Work-style preference dropdown ── */
export function PreferenceField({ value, onChange, hasError }) {
  return <SelectInput value={value} onChange={onChange} options={WORK_STYLES} placeholder="Select your work style…" err={hasError} />
}

/* ── Gender radio group ── */
export function GenderRadio({ value, onChange }) {
  return (
    <div className="flex items-center gap-7 h-[55px]">
      {['male', 'female'].map(g => (
        <label key={g} className="flex items-center gap-1.5 cursor-pointer">
          <input
            type="radio"
            name="gender"
            value={g}
            checked={value === g}
            onChange={e => onChange(e.target.value)}
            className="h-4 w-4 accent-blue-600"
          />
          <span className="text-[15px] font-medium text-slate-700 mt-3">{g === 'male' ? 'Male' : 'Female'}</span>
        </label>
      ))}
    </div>
  )
}

/* ── Slider ── */
export function Slider({ value, onChange, min, max, leftLabel, rightLabel, valueLabel }) {
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div className="flex items-center gap-2.5 bg-slate-50 border-[1.5px] border-slate-200 rounded-lg px-4 py-2.5">
      <span className="font-mono text-[10px] text-slate-300 whitespace-nowrap">{leftLabel}</span>
      <div className="flex-1 relative h-1.5 bg-slate-200 rounded-sm">
        <div className="absolute left-0 top-0 bottom-0 bg-blue-600 rounded-sm pointer-events-none transition-[width] duration-100" style={{ width: `${pct}%` }} />
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-blue-600 border-[2.5px] border-white shadow-[0_2px_10px_rgba(37,99,235,0.3)] pointer-events-none transition-[left] duration-100 linear"
          style={{ left: `${pct}%` }}
        />

        <input
          type="range" min={min} max={max} step="1" value={value}
          onChange={e => onChange(Number(e.target.value))}
          className="absolute inset-0 w-full h-full -top-4 opacity-0 cursor-pointer m-0"
        />
      </div>
      <span className="font-mono text-[10px] text-slate-300 whitespace-nowrap">{rightLabel}</span>
      <span className="font-mono text-[11px] font-semibold text-slate-700 min-w-[80px] text-right">{valueLabel}</span>
    </div>
  )
}

/* ════════════════════════════════════════════════════════
   CITY AUTOCOMPLETE — STRICT: valid only via dropdown click
   or explicit manual-entry mode.
   ════════════════════════════════════════════════════════ */
export function CityAutocomplete({ value, onChange, onValidChange }) {
  const [query, setQuery] = useState(value || '')
  const [list, setList] = useState([])
  const [open, setOpen] = useState(false)
  const [focus, setFocus] = useState(false)
  const [picked, setPicked] = useState(false)
  const [manual, setManual] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!value) { setQuery(''); setPicked(false); setManual(false) }
  }, [value])

  useEffect(() => {
    if (!query.trim()) { setList([]); return }
    const q = query.trim().toLowerCase()
    setList(INDIAN_CITIES.filter(c => c.toLowerCase().startsWith(q)).slice(0, 10))
  }, [query])

  useEffect(() => {
    const fn = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', fn)
    return () => document.removeEventListener('mousedown', fn)
  }, [])

  function pick(city) {
    setQuery(city); onChange(city)
    setPicked(true); onValidChange(true)
    setManual(false); setOpen(false); setList([])
  }

  function handleType(e) {
    if (manual) {
      const v = e.target.value
      setQuery(v); onChange(v)
      onValidChange(v.trim().length >= 2)
      return
    }
    setQuery(e.target.value); onChange(e.target.value)
    setPicked(false); onValidChange(false)
    setOpen(true)
  }

  function enableManual() {
    setManual(true); setPicked(false)
    setOpen(false); setList([])
    setQuery(''); onChange('')
    onValidChange(false)
  }

  function clear() {
    setQuery(''); onChange('')
    setPicked(false); onValidChange(false)
    setList([]); setOpen(false); setManual(false)
  }

  const showNoResults = open && query.trim() && list.length === 0 && !manual

  const boxState =
    picked || (manual && query.trim().length >= 2) ? 'ok'
      : query && !picked && !manual ? 'warn'
        : 'default'

  const boxClasses = {
    default: 'border-slate-300',
    ok: 'border-emerald-500 ring-[3px] ring-emerald-500/10',
    warn: 'border-amber-400 ring-[3px] ring-amber-400/10',
  }[boxState]

  return (
    <div className="relative" ref={ref}>
      {manual && (
        <div className="flex items-center justify-between gap-2.5 mb-1.5 px-3.5 py-2 bg-slate-500/10 border border-slate-500/25 rounded-md text-xs text-slate-500 font-medium">
          ✏ Manual entry mode — type your city name
          <button type="button" className="bg-none border-none cursor-pointer text-[11px] text-slate-700 underline p-0 whitespace-nowrap" onClick={clear}>
            Switch back to search
          </button>
        </div>
      )}

      <div className={`flex items-center gap-2 bg-slate-50 border-[1.5px] rounded-lg px-3.5 transition-all ${focus ? 'border-slate-500 ring-[3px] ring-slate-500/15 bg-white' : boxClasses} ${focus ? '' : ''}`}>
        <svg className="text-slate-300 flex-shrink-0" width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M7 1C4.79 1 3 2.79 3 5c0 3.5 4 8 4 8s4-4.5 4-8c0-2.21-1.79-4-4-4z" stroke="currentColor" strokeWidth="1.3" fill="none" />
          <circle cx="7" cy="5" r="1.5" fill="currentColor" />
        </svg>

        <input
          className="flex-1 border-none mb-2 outline-none bg-transparent text-sm text-[#2C2C2C] py-2.5"
          type="text"
          autoComplete="off"
          spellCheck={false}
          placeholder={manual ? 'Type your city or town name…' : 'Type to search your city…'}
          value={query}
          onChange={handleType}
          onFocus={() => { setFocus(true); if (query && !picked && !manual) setOpen(true) }}
          onBlur={() => setFocus(false)}
        />

        {picked && <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 whitespace-nowrap">✓ Confirmed</span>}
        {manual && query.trim().length >= 2 && <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 whitespace-nowrap">✓ Entered</span>}
        {query && !picked && !manual && <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 whitespace-nowrap">↓ Pick from list</span>}
        {query && (
          <button className="bg-none border-none cursor-pointer text-slate-300 text-[11px] p-1 rounded-full hover:bg-slate-100 hover:text-slate-700 transition-colors" type="button" onMouseDown={e => { e.preventDefault(); clear() }}>✕</button>
        )}
      </div>

      {open && list.length > 0 && (
        <ul className="absolute top-[calc(100%+5px)] left-0 right-0 list-none bg-white border-[1.5px] border-slate-300 rounded-lg shadow-xl z-[100] overflow-hidden max-h-[280px] overflow-y-auto animate-[fadeIn_0.15s_ease]">
          {list.map((city, i) => (
            <li key={i} className="flex items-center gap-2 w-full px-4 py-2.5 text-[13.5px] text-slate-700 cursor-pointer hover:bg-blue-50 transition-colors"
              onMouseDown={e => { e.preventDefault(); pick(city) }}>
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="text-slate-300 flex-shrink-0">
                <path d="M5 1C3.34 1 2 2.34 2 4c0 2.5 3 6 3 6s3-3.5 3-6c0-1.66-1.34-3-3-3z" stroke="currentColor" strokeWidth="1.2" fill="none" />
                <circle cx="5" cy="3.8" r="1" fill="currentColor" />
              </svg>
              {city}
            </li>
          ))}
          <li className="px-4 py-2 text-[10.5px] text-slate-300 border-t border-slate-100 italic text-center list-none">
            Click a city to confirm your selection
          </li>
        </ul>
      )}

      {showNoResults && (
        <div className="absolute top-[calc(100%+5px)] left-0 right-0 bg-white border-[1.5px] border-slate-300 rounded-lg px-4 py-3 flex items-center justify-between gap-2.5 shadow-lg text-[12.5px] text-slate-500 z-[100]">
          <span>No results for "<strong>{query}</strong>"</span>
          <button type="button" className="bg-slate-700 text-amber-50 border-none rounded-md px-3 py-1.5 text-xs font-semibold cursor-pointer whitespace-nowrap hover:bg-slate-800 transition-colors"
            onMouseDown={e => { e.preventDefault(); enableManual() }}>
            Enter city manually →
          </button>
        </div>
      )}
    </div>
  )
}
