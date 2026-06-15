import React, { createContext, useCallback, useContext, useRef, useState } from 'react'
import Toast from './Toast.jsx'
import Modal from './Modal.jsx'

/* ─────────────────────────────────────────────────────────
   TOAST PROVIDER
   usage: const toast = useToast(); toast('message', 'success', 4000)
───────────────────────────────────────────────────────── */
const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const idRef = useRef(0)

  const toast = useCallback((message, variant = 'info', duration = 3500) => {
    const id = ++idRef.current
    setToasts((prev) => [...prev, { id, message, variant }])
    if (duration > 0) {
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id))
      }, duration)
    }
    return id
  }, [])

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div className="fixed top-4 right-4 z-[10000] flex flex-col gap-2 pointer-events-none">
        {toasts.map((t) => (
          <Toast key={t.id} message={t.message} variant={t.variant} onClose={() => dismiss(t.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}

/* ─────────────────────────────────────────────────────────
   MODAL PROVIDER
   usage:
     const { confirm, alert } = useModal()
     const ok = await confirm('Are you sure?', { title, confirmLabel, cancelLabel, danger })
     await alert('Something happened', { type: 'error' })
───────────────────────────────────────────────────────── */
const ModalContext = createContext(null)

export function ModalProvider({ children }) {
  const [state, setState] = useState(null) // { mode, message, options, resolve }

  const confirm = useCallback((message, options = {}) => {
    return new Promise((resolve) => {
      setState({ mode: 'confirm', message, options, resolve })
    })
  }, [])

  const alert = useCallback((message, options = {}) => {
    return new Promise((resolve) => {
      setState({ mode: 'alert', message, options, resolve })
    })
  }, [])

  function handleConfirm() {
    if (state?.resolve) state.resolve(true)
    setState(null)
  }

  function handleCancel() {
    if (state?.resolve) state.resolve(state.mode === 'alert' ? undefined : false)
    setState(null)
  }

  const opts = state?.options || {}

  return (
    <ModalContext.Provider value={{ confirm, alert }}>
      {children}
      <Modal
        open={!!state}
        title={opts.title}
        message={state?.message}
        confirmLabel={opts.confirmLabel || (state?.mode === 'alert' ? 'OK' : 'Confirm')}
        cancelLabel={opts.cancelLabel || 'Cancel'}
        danger={opts.danger || opts.type === 'error'}
        showCancel={state?.mode === 'confirm'}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />
    </ModalContext.Provider>
  )
}

export function useModal() {
  const ctx = useContext(ModalContext)
  if (!ctx) throw new Error('useModal must be used within ModalProvider')
  return ctx
}
