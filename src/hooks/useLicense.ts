import { useQuery } from '@tanstack/react-query'

interface LicenseStatus {
  status: 'trial' | 'active' | 'grace' | 'blocked' | 'invalid'
  plan: string
  daysRemaining: number
  businessName: string
}

export function useLicense() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['license'],
    queryFn: async () => {
      if (!window.electronAPI) {
        throw new Error('Electron API not available')
      }
      const status = await window.electronAPI.getLicense()
      return status as LicenseStatus
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: 1,
  })

  return {
    status: data?.status || 'invalid',
    plan: data?.plan || 'none',
    daysRemaining: data?.daysRemaining || 0,
    businessName: data?.businessName || 'Unknown',
    isLoading,
    error,
    isTrial: data?.status === 'trial',
    isActive: data?.status === 'active',
    isGrace: data?.status === 'grace',
    isBlocked: data?.status === 'blocked' || data?.status === 'invalid',
  }
}
