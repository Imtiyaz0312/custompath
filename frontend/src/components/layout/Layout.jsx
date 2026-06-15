import React from 'react'
import { Outlet } from 'react-router-dom'
import { ToastProvider } from '../ui/UI.jsx'
import { ModalProvider } from '../ui/UI.jsx'

export default function Layout() {
  return (
    <ToastProvider>
      <ModalProvider>
        <Outlet />
      </ModalProvider>
    </ToastProvider>
  )
}
