import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { Modal } from '../../components/ui/Modal'
import { Table } from '../../components/ui/Table'
import { Button } from '../../components/ui/Button'
import { Printer } from 'lucide-react'
import { dbQuery } from '../../lib/db'
import { formatCurrency, formatDate } from '../../lib/utils'
import { printSalesInvoice } from '../../lib/printing'

interface Props { saleId: number; onClose: () => void }

export function SaleDetailModal({ saleId, onClose }: Props) {
  const { data: sale } = useQuery({
    queryKey: ['sale', saleId],
    queryFn: () => dbQuery('sale', 'findFirst', {
      where: { id: saleId },
      include: { customer: true, items: { include: { jewelryItem: { include: { category: true, purity: true } } } } },
    }),
  })

  if (!sale) return null

  const s = sale as any

  return (
    <Modal isOpen onClose={onClose} title={`Invoice: ${s.invoiceNumber}`} size="2xl"
      footer={
        <Button icon={<Printer className="h-4 w-4" />} onClick={() => printSalesInvoice(sale)}>
          Print Invoice
        </Button>
      }
    >
      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-3 text-sm">
          {[
            ['Date', formatDate(s.date)],
            ['Customer', s.customer?.name || 'Walk-in'],
            ['Payment', s.paymentMethod],
            ['Grand Total', formatCurrency(s.grandTotal)],
            ['Paid', formatCurrency(s.paid)],
            ['Remaining', formatCurrency(s.remaining)],
          ].map(([label, val]) => (
            <div key={label} className="flex flex-col gap-0.5">
              <span className="text-xs text-gray-500">{label}</span>
              <span className="font-medium">{val}</span>
            </div>
          ))}
        </div>

        <Table
          columns={[
            { key: 'sku', label: 'SKU', render: (_: any, row: any) => row.jewelryItem?.sku || '-' },
            { key: 'category', label: 'Category', render: (_: any, row: any) => row.jewelryItem?.category?.name || '-' },
            { key: 'purity', label: 'Purity', render: (_: any, row: any) => row.jewelryItem?.purity?.name || '-' },
            { key: 'quantity', label: 'Qty' },
            { key: 'makingCharges', label: 'Making', render: (v: number) => formatCurrency(v) },
            { key: 'stoneCharges', label: 'Stone', render: (v: number) => formatCurrency(v) },
            { key: 'sellingPrice', label: 'Price', render: (v: number) => formatCurrency(v) },
            { key: 'profit', label: 'Profit', render: (v: number) => <span className={v > 0 ? 'text-green-600 font-medium' : 'text-red-600'}>{formatCurrency(v)}</span> },
          ]}
          data={s.items || []}
          searchable={false}
          pageSize={20}
        />
      </div>
    </Modal>
  )
}
