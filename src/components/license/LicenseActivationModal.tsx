import { useState } from 'react'
import { X, AlertCircle, CheckCircle, Loader, Key } from 'lucide-react'
import toast from 'react-hot-toast'

interface LicenseActivationModalProps {
  onClose: () => void
}

export function LicenseActivationModal({ onClose }: LicenseActivationModalProps) {
  const [licenseKey, setLicenseKey] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleActivate = async () => {
    if (!licenseKey.trim()) {
      setError('Please enter a license key')
      return
    }

    if (!window.electronAPI) {
      setError('Electron API not available - this app must run as a desktop application')
      return
    }

    setLoading(true)
    setError('')

    try {
      const result = await window.electronAPI.validateLicense({ licenseKey })
      
      if (result.success) {
        toast.success('License activated successfully!', { duration: 3000 })
        setTimeout(() => {
          window.location.reload()
        }, 1000)
      } else {
        setError(result.error || 'Failed to validate license')
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !loading) {
      handleActivate()
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in duration-300">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white hover:bg-white hover:bg-opacity-20 rounded-full p-1 transition"
            disabled={loading}
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3 text-white">
            <div className="bg-white bg-opacity-20 p-3 rounded-full">
              <Key className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Activate License</h2>
              <p className="text-blue-100 text-sm">Enter your license key to continue</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="space-y-4 mb-6">
            <label className="block text-sm font-medium text-slate-700">
              License Key
            </label>
            <input
              type="text"
              value={licenseKey}
              onChange={(e) => {
                setLicenseKey(e.target.value)
                setError('')
              }}
              onKeyDown={handleKeyDown}
              placeholder="XXXX-XXXXXXXX-XXXX"
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center font-mono text-lg"
              disabled={loading}
              autoFocus
            />
            <p className="text-xs text-slate-500 text-center">
              Enter the license key you received after purchase
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={handleActivate}
              disabled={loading}
              className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition duration-200 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader className="w-4 h-4 animate-spin" />
                  Validating...
                </>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4" />
                  Activate License
                </>
              )}
            </button>
            <button
              onClick={onClose}
              disabled={loading}
              className="px-4 py-3 border border-slate-300 hover:bg-slate-50 disabled:opacity-50 text-slate-700 font-medium rounded-lg transition duration-200"
            >
              Cancel
            </button>
          </div>

          {/* Support Link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-slate-600">
              Don't have a license?{' '}
              <a
                href="https://cosmeticpos.com/contact-sales"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Contact Sales
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
