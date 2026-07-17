import { useState } from 'react'
import { AlertTriangle, ShoppingCart } from 'lucide-react'
import { LicenseActivationModal } from './LicenseActivationModal'

interface TrialBannerProps {
  daysRemaining: number
}

export function TrialBanner({ daysRemaining }: TrialBannerProps) {
  const [showActivationModal, setShowActivationModal] = useState(false)

  const isUrgent = daysRemaining <= 3

  return (
    <>
      <div className={`${isUrgent ? 'bg-red-600' : 'bg-gradient-to-r from-blue-600 to-blue-700'} border-b border-opacity-20`}>
        <div className="flex items-center justify-between px-4 py-3 gap-4">
          <div className="flex items-center gap-3">
            <div className={`${isUrgent ? 'bg-red-700' : 'bg-blue-700'} p-2 rounded-lg`}>
              <AlertTriangle className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                FREE TRIAL - {daysRemaining} day{daysRemaining !== 1 ? 's' : ''} remaining
              </p>
              <p className="text-xs text-blue-100">
                {isUrgent 
                  ? 'Your trial is ending soon. Activate now to avoid interruption!' 
                  : 'Activate your license for unlimited access'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowActivationModal(true)}
            className="flex-shrink-0 bg-white hover:bg-gray-100 text-blue-600 font-semibold px-4 py-2 rounded-lg transition duration-200 flex items-center gap-2 text-sm shadow-lg"
          >
            <ShoppingCart className="w-4 h-4" />
            Buy Activation Key
          </button>
        </div>
      </div>

      {showActivationModal && (
        <LicenseActivationModal onClose={() => setShowActivationModal(false)} />
      )}
    </>
  )
}
