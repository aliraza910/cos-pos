import React, { useState } from 'react'
import { cn } from '../../lib/utils'
import { useTabStore } from '../../store/tabStore'
import { useAuthStore } from '../../store/authStore'
import {
  LayoutDashboard, Users, Truck, ShoppingCart, Package, TrendingDown,
  DollarSign, Landmark, BarChart3, Settings, Activity, ChevronLeft, ChevronRight
} from 'lucide-react'

interface NavItem {
  id: string
  label: string
  path: string
  icon: React.ReactNode
  roles?: string[]
  children?: NavItem[]
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard className="h-5 w-5" /> },

  // Masters
  { id: 'customers', label: 'Customers', path: '/customers', icon: <Users className="h-5 w-5" /> },
  { id: 'suppliers', label: 'Suppliers', path: '/suppliers', icon: <Truck className="h-5 w-5" /> },

  // POS & Sales
  { id: 'pos', label: 'POS', path: '/pos', icon: <ShoppingCart className="h-5 w-5" /> },
  { id: 'products', label: 'Products', path: '/products', icon: <Package className="h-5 w-5" /> },
  { id: 'sales', label: 'Sales History', path: '/sales', icon: <BarChart3 className="h-5 w-5" /> },

  // Stock & Receiving
  { id: 'supplier-purchase', label: 'Stock Receiving', path: '/supplier-purchase', icon: <Truck className="h-5 w-5" /> },

  // Finance
  { id: 'expenses', label: 'Expenses', path: '/expenses', icon: <TrendingDown className="h-5 w-5" /> },
  { id: 'cashbook', label: 'Cash Book', path: '/cashbook', icon: <DollarSign className="h-5 w-5" /> },
  { id: 'bankbook', label: 'Bank Book', path: '/bankbook', icon: <Landmark className="h-5 w-5" /> },

  // Admin
  { id: 'audit', label: 'Audit Log', path: '/audit', icon: <Activity className="h-5 w-5" />, roles: ['admin'] },
  { id: 'settings', label: 'Settings', path: '/settings', icon: <Settings className="h-5 w-5" />, roles: ['admin'] },
]

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const { openTab } = useTabStore()
  const { user } = useAuthStore()

  const handleNav = (item: NavItem) => {
    openTab({ id: item.id, label: item.label, path: item.path, icon: undefined })
  }

  const filteredItems = navItems.filter(item => {
    if (!item.roles) return true
    return user && item.roles.includes(user.role)
  })

  return (
    <aside className={cn(
      'flex flex-col bg-gray-900 dark:bg-gray-950 text-gray-100 transition-all duration-200 shrink-0',
      collapsed ? 'w-16' : 'w-56'
    )}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-4 border-b border-gray-800 h-14">
        <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center shrink-0">
          <ShoppingCart className="h-4 w-4 text-white" />
        </div>
        {!collapsed && (
          <span className="font-bold text-sm leading-tight text-white truncate">
            Cosmetic POS<br/>
            <span className="text-blue-400 font-normal text-xs">Manager</span>
          </span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-2 px-2 space-y-0.5">
        {filteredItems.map(item => (
          <SidebarItem
            key={item.id}
            item={item}
            collapsed={collapsed}
            onClick={() => handleNav(item)}
          />
        ))}
      </nav>

      {/* Collapse toggle */}
      <div className="border-t border-gray-800 p-2">
        <button
          onClick={onToggle}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-gray-200 transition-colors"
        >
          {collapsed
            ? <ChevronRight className="h-4 w-4" />
            : <><ChevronLeft className="h-4 w-4" /><span className="text-xs">Collapse</span></>
          }
        </button>
      </div>
    </aside>
  )
}

function SidebarItem({ item, collapsed, onClick }: { item: NavItem; collapsed: boolean; onClick: () => void }) {
  const { activeTabId } = useTabStore()
  const isActive = activeTabId === item.id

  return (
    <button
      onClick={onClick}
      title={collapsed ? item.label : undefined}
      className={cn(
        'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors text-left',
        isActive
          ? 'bg-blue-600/20 text-blue-400 border border-blue-600/30'
          : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
      )}
    >
      <span className="shrink-0">{item.icon}</span>
      {!collapsed && <span className="truncate">{item.label}</span>}
    </button>
  )
}
