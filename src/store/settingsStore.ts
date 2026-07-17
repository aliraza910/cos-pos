import { create } from 'zustand'

interface SettingsState {
  shopName: string
  shopAddress: string
  shopPhone: string
  currency: string
  theme: 'light' | 'dark'
  language: string
  invoiceFooter: string
  lowStockThreshold: number
  setSettings: (settings: Partial<SettingsState>) => void
  toggleTheme: () => void
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  shopName: localStorage.getItem('shopName') || 'Gold & Jewelry Shop',
  shopAddress: localStorage.getItem('shopAddress') || '',
  shopPhone: localStorage.getItem('shopPhone') || '',
  currency: localStorage.getItem('currency') || 'PKR',
  theme: (localStorage.getItem('theme') as 'light' | 'dark') || 'light',
  language: localStorage.getItem('language') || 'en',
  invoiceFooter: localStorage.getItem('invoiceFooter') || 'Thank you for your business!',
  lowStockThreshold: Number(localStorage.getItem('lowStockThreshold') || '5'),

  setSettings: (settings) => {
    set(settings as any)
    Object.entries(settings).forEach(([k, v]) => {
      if (v !== undefined) localStorage.setItem(k, String(v))
    })
    // Apply theme
    if (settings.theme) {
      if (settings.theme === 'dark') {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    }
  },

  toggleTheme: () => {
    const { theme, setSettings } = get()
    setSettings({ theme: theme === 'dark' ? 'light' : 'dark' })
  },
}))

// Apply theme on init
const savedTheme = localStorage.getItem('theme')
if (savedTheme === 'dark') {
  document.documentElement.classList.add('dark')
}
