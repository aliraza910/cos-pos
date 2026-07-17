import { useState } from 'react'
import { X, ShoppingCart, Clock, AlertCircle } from 'lucide-react'
import { LicenseActivationModal } from './LicenseActivationModal'
import { useLicense } from '../../hooks/useLicense'

interface TrialReminderPopupProps {
  onClose: () => void
}

export function TrialReminderPopup({ onClose }: TrialReminderPopupProps) {
  const [showActivationModal, setShowActivationModal] = useState(false)
  const { daysRemaining } = useLicense()

  const handleActivateNow = () => {
    setShowActivationModal(true)
  }

  if (showActivationModal) {
    return <LicenseActivationModal onClose={onClose} />
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in duration-300">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white hover:bg-white hover:bg-opacity-20 rounded-full p-1 transition"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3 text-white">
            <div className="bg-white bg-opacity-20 p-3 rounded-full">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Free Trial Active</h2>
              <p className="text-blue-100 text-sm">{daysRemaining} days remaining</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="mb-6">
            <div className="flex items-start gap-3 mb-4 p-4 bg-amber-50 rounded-lg border border-amber-200">
              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-amber-900 mb-1">
                  Upgrade to Premium Now!
                </p>
                <p className="text-xs text-amber-700">
                  Get unlimited access and premium features by activating your license key today.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold text-slate-900 text-sm">Premium Benefits:</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                  <span>Unlimited usage with no time restrictions</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                  <span>Priority customer support</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                  <span>Access to all premium features</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                  <span>Regular updates and improvements</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={handleActivateNow}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200 flex items-center justify-center gap-2"
            >
              <ShoppingCart className="w-4 h-4" />
              Activate Now
            </button>
            <button
              onClick={onClose}
              className="px-4 py-3 border border-slate-300 hover:bg-slate-50 text-slate-700 font-medium rounded-lg transition duration-200"
            >
              Remind Later
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
