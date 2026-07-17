import React from 'react'
import { Toaster } from 'react-hot-toast'
import { useAuthStore } from './store/authStore'
import { LoginPage } from './pages/auth/LoginPage'
import { AppLayout } from './components/layout/AppLayout'
import { LicenseGuard } from './components/auth/LicenseGuard'
import { TrialBanner } from './components/license/TrialBanner'
import { useLicense } from './hooks/useLicense'

function AppContent() {
  const { isAuthenticated } = useAuthStore()
  const { isTrial } = useLicense()

  return (
    <>
      {/* Always show trial banner when on trial, regardless of authentication */}
      {isTrial && <TrialBanner daysRemaining={useLicense().daysRemaining} />}
      {isAuthenticated ? <AppLayout /> : <LoginPage />}
    </>
  )
}

export default function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#1f2937',
            color: '#f9fafb',
            borderRadius: '12px',
            fontSize: '14px',
          },
          success: { iconTheme: { primary: '#d97706', secondary: '#fff' } },
        }}
      />
      <LicenseGuard>
        <AppContent />
      </LicenseGuard>
    </>
  )
}

