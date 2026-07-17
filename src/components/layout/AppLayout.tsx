import React, { useState } from 'react'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'
import { TabBar } from './TabBar'
import { useTabStore } from '../../store/tabStore'

// Page imports
import { Dashboard } from '../../pages/dashboard/Dashboard'
import { POSPage } from '../../pages/pos/POSPage'
import { CosmeticProductsPage } from '../../pages/products/CosmeticProductsPage'
import { CustomersPage } from '../../pages/customers/CustomersPage'
import { SuppliersPage } from '../../pages/suppliers/SuppliersPage'
import { SupplierPurchasePage } from '../../pages/supplier-purchase/SupplierPurchasePage'
import { SalesPage } from '../../pages/sales/SalesPage'
import { ExpensesPage } from '../../pages/expenses/ExpensesPage'
import { CashBookPage } from '../../pages/cashbook/CashBookPage'
import { BankBookPage } from '../../pages/bankbook/BankBookPage'
import { SettingsPage } from '../../pages/settings/SettingsPage'
import { AuditPage } from '../../pages/audit/AuditPage'

const pageMap: Record<string, React.ReactNode> = {
  dashboard: <Dashboard />,
  pos: <POSPage />,
  products: <CosmeticProductsPage />,
  customers: <CustomersPage />,
  suppliers: <SuppliersPage />,
  'supplier-purchase': <SupplierPurchasePage />,
  sales: <SalesPage />,
  expenses: <ExpensesPage />,
  cashbook: <CashBookPage />,
  bankbook: <BankBookPage />,
  settings: <SettingsPage />,
  audit: <AuditPage />,
  notifications: <div className="p-6 text-gray-500">Notifications coming soon</div>,
}

export function AppLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const { tabs, activeTabId } = useTabStore()

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900 overflow-hidden">
      {/* Sidebar */}
      <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />

      {/* Main */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <Topbar />
        <TabBar />

        {/* Page content – render all tabs, hide inactive ones for state preservation */}
        <main className="flex-1 overflow-auto">
          {tabs.map(tab => (
            <div key={tab.id} className={tab.id === activeTabId ? 'block h-full' : 'hidden'}>
              {pageMap[tab.id] || (
                <div className="p-6 text-gray-500">Page not found: {tab.id}</div>
              )}
            </div>
          ))}
        </main>
      </div>
    </div>
  )
}
