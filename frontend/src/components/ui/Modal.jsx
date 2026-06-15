import React from 'react'

export default function Modal({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  danger = false,
  showCancel = true,
  onConfirm,
  onCancel,
}) {
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
      onClick={onCancel}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`h-1 ${danger ? 'bg-red-500' : 'bg-blue-600'}`} />
        <div className="p-6">
          {title && (
            <h2 className="text-lg font-semibold text-slate-900 mb-2">{title}</h2>
          )}
          {message && (
            <p className="text-sm text-slate-600 leading-relaxed mb-6">{message}</p>
          )}
          <div className="flex gap-3">
            {showCancel && (
              <button
                onClick={onCancel}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:border-slate-300 hover:text-slate-800 transition-all"
              >
                {cancelLabel}
              </button>
            )}
            <button
              onClick={onConfirm}
              className={`flex-1 py-2.5 rounded-xl text-sm font-semibold text-white transition-all ${
                danger ? 'bg-red-500 hover:bg-red-600' : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {confirmLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
