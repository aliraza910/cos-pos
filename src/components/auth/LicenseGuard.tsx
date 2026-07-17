import { ReactNode, useEffect, useState } from 'react'
import { useLicense } from '../../hooks/useLicense'
import { LicenseActivationScreen } from '../license/LicenseActivationScreen'
import { TrialReminderPopup } from '../license/TrialReminderPopup'
import { Loader } from 'lucide-react'

interface LicenseGuardProps {
  children: ReactNode
}

export function LicenseGuard({ children }: LicenseGuardProps) {
  const { status, isLoading, isTrial } = useLicense()
  const [showTrialPopup, setShowTrialPopup] = useState(false)

  // Show trial reminder popup every 10 minutes
  useEffect(() => {
    if (!isTrial) return

    // Show popup after 10 minutes initially
    const initialTimer = setTimeout(() => {
      setShowTrialPopup(true)
    }, 10 * 60 * 1000) // 10 minutes

    // Then show every 10 minutes
    const interval = setInterval(() => {
      setShowTrialPopup(true)
    }, 10 * 60 * 1000) // 10 minutes

    return () => {
      clearTimeout(initialTimer)
      clearInterval(interval)
    }
  }, [isTrial])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <Loader className="w-8 h-8 text-blue-500 animate-spin" />
      </div>
    )
  }

  // Block access if license is invalid or expired - show activation screen
  if (status === 'blocked' || status === 'invalid') {
    return <LicenseActivationScreen isExpired={status === 'blocked'} />
  }

  // Allow access for trial, active, or grace period
  return (
    <>
      {children}
      {isTrial && showTrialPopup && (
        <TrialReminderPopup onClose={() => setShowTrialPopup(false)} />
      )}
    </>
  )
}
