import { useState } from 'react'
import { AlertCircle, CheckCircle, Loader, Key, Lock } from 'lucide-react'
import toast from 'react-hot-toast'

interface LicenseActivationScreenProps {
  isExpired?: boolean
}

export function LicenseActivationScreen({ isExpired = false }: LicenseActivationScreenProps) {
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
        toast.success('License activated successfully!')
        setLicenseKey('')
        // Force a page reload to refresh license status
        window.location.reload()
      } else {
        setError(result.error || 'Failed to validate license')
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-lg shadow-2xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              {isExpired ? (
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                  <Lock className="w-8 h-8 text-red-600" />
                </div>
              ) : (
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <Key className="w-8 h-8 text-blue-600" />
                </div>
              )}
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">
              Cosmetic POS Manager
            </h1>
            <p className={`text-sm ${isExpired ? 'text-red-600 font-semibold' : 'text-slate-600'}`}>
              {isExpired ? 'License Expired - Activation Required' : 'License Activation Required'}
            </p>
            {isExpired && (
              <p className="text-xs text-slate-500 mt-2">
                Your license has expired. Please enter a valid license key to continue using the software.
              </p>
            )}
          </div>

          {/* License Key Input */}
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
              placeholder="Enter your license key"
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={loading}
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {/* Activate Button */}
          <button
            onClick={handleActivate}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium py-3 rounded-lg transition duration-200 flex items-center justify-center gap-2"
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
