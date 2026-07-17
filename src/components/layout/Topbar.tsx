import React, { useState, useEffect } from 'react'
import { format } from 'date-fns'
import {
  Bell, Moon, Sun, Search, LogOut, User, Minus, Square, X, ChevronDown
} from 'lucide-react'
import { useAuthStore } from '../../store/authStore'
import { useSettingsStore } from '../../store/settingsStore'
import { useTabStore } from '../../store/tabStore'
import { cn } from '../../lib/utils'

export function Topbar() {
  const { user, logout } = useAuthStore()
  const { theme, toggleTheme, shopName } = useSettingsStore()
  const { openTab } = useTabStore()
  const [time, setTime] = useState(new Date())
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [showSearch, setShowSearch] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  const handleLogout = () => {
    logout()
    window.location.reload()
  }

  return (
    <header className="h-14 flex items-center justify-between px-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shrink-0 app-drag-region">
      {/* Shop name */}
      <div className="flex items-center gap-2 no-drag">
        <span className="font-semibold text-gray-900 dark:text-gray-100 hidden sm:block">{shopName}</span>
      </div>

      {/* Date/time */}
      <div className="text-sm text-gray-500 dark:text-gray-400 hidden md:flex flex-col items-center no-drag">
        <span className="font-medium text-gray-700 dark:text-gray-200">
          {format(time, 'HH:mm:ss')}
        </span>
        <span className="text-xs">{format(time, 'EEEE, dd MMM yyyy')}</span>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2 no-drag">
        {/* Search */}
        <button
          onClick={() => openTab({ id: 'search', label: 'Search', path: '/search' })}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400"
        >
          <Search className="h-4 w-4" />
        </button>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400"
        >
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        {/* Notifications */}
        <button
          onClick={() => openTab({ id: 'notifications', label: 'Notifications', path: '/notifications' })}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400 relative"
        >
          <Bell className="h-4 w-4" />
        </button>

        {/* User menu */}
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <div className="w-7 h-7 rounded-full bg-gold-600 flex items-center justify-center text-white text-xs font-bold">
              {user?.fullName?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-medium text-gray-900 dark:text-gray-100 leading-none">{user?.fullName}</span>
              <span className="text-xs text-gray-400 capitalize">{user?.role}</span>
            </div>
            <ChevronDown className="h-3 w-3 text-gray-400" />
          </button>

          {showUserMenu && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowUserMenu(false)} />
              <div className="absolute right-0 top-full mt-2 w-44 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 z-50 py-1">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </button>
              </div>
            </>
          )}
        </div>

        {/* Window controls (Electron) */}
        {window.electronAPI && (
          <div className="flex items-center gap-1 ml-2">
            <button
              onClick={() => window.electronAPI.minimize()}
              className="w-7 h-7 flex items-center justify-center rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500"
            >
              <Minus className="h-3 w-3" />
            </button>
            <button
              onClick={() => window.electronAPI.maximize()}
              className="w-7 h-7 flex items-center justify-center rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500"
            >
              <Square className="h-3 w-3" />
            </button>
            <button
              onClick={() => window.electronAPI.close()}
              className="w-7 h-7 flex items-center justify-center rounded hover:bg-red-500 hover:text-white text-gray-500 transition-colors"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        )}
      </div>
    </header>
  )
}
