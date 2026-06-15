import React from 'react'

const VARIANT_STYLES = {
  success: 'bg-emerald-50 border-emerald-200 text-emerald-800',
  error:   'bg-red-50 border-red-200 text-red-700',
  warning: 'bg-amber-50 border-amber-200 text-amber-800',
  info:    'bg-blue-50 border-blue-200 text-blue-800',
}

const VARIANT_ICON = {
  success: '✓',
  error:   '!',
  warning: '⚠',
  info:    'ℹ',
}

export default function Toast({ message, variant = 'info', onClose }) {
  return (
    <div
      className={`pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 shadow-lg max-w-sm w-full animate-[fadeIn_0.2s_ease] ${VARIANT_STYLES[variant] || VARIANT_STYLES.info}`}
      role="status"
    >
      <span className="font-bold text-sm leading-5 mt-0.5">{VARIANT_ICON[variant] || VARIANT_ICON.info}</span>
      <p className="flex-1 text-sm leading-5">{message}</p>
      <button
        onClick={onClose}
        className="text-sm leading-5 opacity-50 hover:opacity-100 transition-opacity"
        aria-label="Dismiss"
      >
        ✕
      </button>
    </div>
  )
}
