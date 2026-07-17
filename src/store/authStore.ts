import { create } from 'zustand'
import type { User } from '../types'

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  login: (user: User, token: string) => void
  logout: () => void
}

// Simple zustand store without persistence dependency initially
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  login: (user, token) => {
    set({ user, token, isAuthenticated: true })
    sessionStorage.setItem('auth_user', JSON.stringify(user))
    sessionStorage.setItem('auth_token', token)
  },
  logout: () => {
    set({ user: null, token: null, isAuthenticated: false })
    sessionStorage.removeItem('auth_user')
    sessionStorage.removeItem('auth_token')
  },
}))

// Rehydrate from sessionStorage on app start
const savedUser = sessionStorage.getItem('auth_user')
const savedToken = sessionStorage.getItem('auth_token')
if (savedUser && savedToken) {
  useAuthStore.setState({
    user: JSON.parse(savedUser),
    token: savedToken,
    isAuthenticated: true,
  })
}
