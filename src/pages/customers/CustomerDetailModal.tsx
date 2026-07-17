import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Modal } from '../../components/ui/Modal'
import { Table } from '../../components/ui/Table'
import { Badge } from '../../components/ui/Badge'
import { dbQuery } from '../../lib/db'
import { formatCurrency, formatDate, statusColor } from '../../lib/utils'
import { cn } from '../../lib/utils'
import type { Customer } from '../../types'

const tabs = ['Info', 'Purchase History', 'Orders', 'Ledger'] as const
type Tab = typeof tabs[number]

interface Props { customerId: number; onClose: () => void }

export function CustomerDetailModal({ customerId, onClose }: Props) {
  const [tab, setTab] = useState<Tab>('Info')

  const { data: customer } = useQuery<Customer>({
    queryKey: ['customer', customerId],
    queryFn: () => dbQuery('customer', 'findFirst', { where: { id: customerId } }),
  })

  const { data: goldPurchases = [] } = useQuery({
    queryKey: ['customerGoldPurchases', customerId],
    queryFn: () => dbQuery('goldPurchase', 'findMany', {
      where: { customerId },
      include: { purity: true },
      orderBy: { createdAt: 'desc' },
    }),
    enabled: tab === 'Purchase History',
  })

  const { data: orders = [] } = useQuery({
    queryKey: ['customerOrders', customerId],
    queryFn: () => dbQuery('customerOrder', 'findMany', {
      where: { customerId },
      include: { category: true },
      orderBy: { createdAt: 'desc' },
    }),
    enabled: tab === 'Orders',
  })

  const { data: ledger = [] } = useQuery({
    queryKey: ['customerLedger', customerId],
    queryFn: () => dbQuery('ledgerEntry', 'findMany', {
      where: { customerId },
      orderBy: { createdAt: 'desc' },
      take: 50,
    }),
    enabled: tab === 'Ledger',
  })

  if (!customer) return null

  return (
    <Modal isOpen onClose={onClose} title={`Customer: ${customer.name}`} size="2xl">
      {/* Tab nav */}
      <div className="flex gap-1 border-b border-gray-200 dark:border-gray-700 mb-4 -mt-2">
        {tabs.map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={cn('px-4 py-2 text-sm font-medium border-b-2 -mb-px',
              tab === t ? 'border-gold-600 text-gold-600' : 'border-transparent text-gray-500 hover:text-gray-700'
            )}>
            {t}
          </button>
        ))}
      </div>

      {tab === 'Info' && (
        <div className="grid grid-cols-2 gap-3 text-sm">
          {[
            ['Code', customer.code],
            ['Name', customer.name],
            ['Phone', customer.phone || '-'],
            ['CNIC', customer.cnic || '-'],
            ['Address', customer.address || '-'],
            ['Balance', formatCurrency(customer.balance)],
            ['Status', customer.isActive ? 'Active' : 'Inactive'],
          ].map(([label, val]) => (
            <div key={label} className="flex flex-col gap-0.5">
              <span className="text-xs text-gray-500">{label}</span>
              <span className="font-medium text-gray-900 dark:text-gray-100">{val}</span>
            </div>
          ))}
          {customer.notes && (
            <div className="col-span-2 flex flex-col gap-0.5">
              <span className="text-xs text-gray-500">Notes</span>
              <span className="text-gray-700 dark:text-gray-300">{customer.notes}</span>
            </div>
          )}
        </div>
      )}

      {tab === 'Purchase History' && (
        <Table
          columns={[
            { key: 'receiptNumber', label: 'Receipt #', sortable: true },
            { key: 'date', label: 'Date', render: (v: string) => formatDate(v) },
            { key: 'purity', label: 'Purity', render: (_: any, row: any) => row.purity?.name || '-' },
            { key: 'netWeight', label: 'Net Wt (g)', render: (v: number) => v.toFixed(3) },
            { key: 'totalValue', label: 'Amount', render: (v: number) => formatCurrency(v) },
          ]}
          data={goldPurchases}
          emptyMessage="No purchases."
          searchable={false}
          pageSize={10}
        />
      )}

      {tab === 'Orders' && (
        <Table
          columns={[
            { key: 'orderNumber', label: 'Order #' },
            { key: 'date', label: 'Date', render: (v: string) => formatDate(v) },
            { key: 'description', label: 'Description' },
            { key: 'status', label: 'Status', render: (v: string) => <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium', statusColor(v))}>{v}</span> },
            { key: 'estimatedPrice', label: 'Est. Price', render: (v: number) => v ? formatCurrency(v) : '-' },
          ]}
          data={orders}
          emptyMessage="No orders."
          searchable={false}
          pageSize={10}
        />
      )}

      {tab === 'Ledger' && (
        <Table
          columns={[
            { key: 'date', label: 'Date', render: (v: string) => formatDate(v) },
            { key: 'description', label: 'Description' },
            { key: 'type', label: 'Type', render: (v: string) => <Badge variant={v === 'debit' ? 'danger' : 'success'}>{v}</Badge> },
            { key: 'amount', label: 'Amount', render: (v: number) => formatCurrency(v) },
            { key: 'balance', label: 'Balance', render: (v: number) => formatCurrency(v) },
          ]}
          data={ledger}
          emptyMessage="No ledger entries."
          searchable={false}
          pageSize={15}
        />
      )}
    </Modal>
  )
}
