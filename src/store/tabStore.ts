import { create } from 'zustand'

export interface Tab {
  id: string
  label: string
  path: string
  icon?: string
}

interface TabState {
  tabs: Tab[]
  activeTabId: string
  openTab: (tab: Tab) => void
  closeTab: (id: string) => void
  setActiveTab: (id: string) => void
}

const DEFAULT_TAB: Tab = { id: 'dashboard', label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' }

export const useTabStore = create<TabState>((set, get) => ({
  tabs: [DEFAULT_TAB],
  activeTabId: 'dashboard',

  openTab: (tab) => {
    const { tabs } = get()
    const exists = tabs.find(t => t.id === tab.id)
    if (!exists) {
      set({ tabs: [...tabs, tab], activeTabId: tab.id })
    } else {
      set({ activeTabId: tab.id })
    }
  },

  closeTab: (id) => {
    const { tabs, activeTabId } = get()
    if (id === 'dashboard') return // dashboard cannot be closed
    const newTabs = tabs.filter(t => t.id !== id)
    const newActive = activeTabId === id
      ? (newTabs[newTabs.length - 1]?.id || 'dashboard')
      : activeTabId
    set({ tabs: newTabs, activeTabId: newActive })
  },

  setActiveTab: (id) => set({ activeTabId: id }),
}))
