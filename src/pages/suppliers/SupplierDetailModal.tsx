import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Modal } from '../../components/ui/Modal'
import { Table } from '../../components/ui/Table'
import { Badge } from '../../components/ui/Badge'
import { dbQuery } from '../../lib/db'
import { formatCurrency, formatDate } from '../../lib/utils'
import { cn } from '../../lib/utils'
import type { Supplier } from '../../types'

const tabs = ['Info', 'Purchases', 'Ledger'] as const
type Tab = typeof tabs[number]

interface Props { supplierId: number; onClose: () => void }

export function SupplierDetailModal({ supplierId, onClose }: Props) {
  const [tab, setTab] = useState<Tab>('Info')

  const { data: supplier } = useQuery<Supplier>({
    queryKey: ['supplier', supplierId],
    queryFn: () => dbQuery('supplier', 'findFirst', { where: { id: supplierId } }),
  })

  const { data: purchases = [] } = useQuery({
    queryKey: ['supplierPurchases', supplierId],
    queryFn: () => dbQuery('supplierPurchase', 'findMany', {
      where: { supplierId },
      orderBy: { createdAt: 'desc' },
    }),
    enabled: tab === 'Purchases',
  })

  const { data: ledger = [] } = useQuery({
    queryKey: ['supplierLedger', supplierId],
    queryFn: () => dbQuery('ledgerEntry', 'findMany', {
      where: { supplierId },
      orderBy: { createdAt: 'desc' },
      take: 50,
    }),
    enabled: tab === 'Ledger',
  })

  if (!supplier) return null

  return (
    <Modal isOpen onClose={onClose} title={`Supplier: ${supplier.name}`} size="2xl">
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
            ['Code', supplier.code],
            ['Name', supplier.name],
            ['Company', supplier.company || '-'],
            ['Phone', supplier.phone || '-'],
            ['Address', supplier.address || '-'],
            ['Outstanding Due', formatCurrency(supplier.balance)],
          ].map(([label, val]) => (
            <div key={label} className="flex flex-col gap-0.5">
              <span className="text-xs text-gray-500">{label}</span>
              <span className="font-medium text-gray-900 dark:text-gray-100">{val}</span>
            </div>
          ))}
        </div>
      )}

      {tab === 'Purchases' && (
        <Table
          columns={[
            { key: 'invoiceNumber', label: 'Invoice #', sortable: true },
            { key: 'date', label: 'Date', render: (v: string) => formatDate(v) },
            { key: 'grandTotal', label: 'Total', render: (v: number) => formatCurrency(v) },
            { key: 'paid', label: 'Paid', render: (v: number) => formatCurrency(v) },
            { key: 'remaining', label: 'Remaining', render: (v: number) => (
              <span className={v > 0 ? 'text-red-600 font-medium' : ''}>{formatCurrency(v)}</span>
            )},
          ]}
          data={purchases}
          emptyMessage="No purchases."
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
