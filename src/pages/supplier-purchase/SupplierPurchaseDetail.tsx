import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { Printer } from 'lucide-react'
import { Modal } from '../../components/ui/Modal'
import { Table } from '../../components/ui/Table'
import { Button } from '../../components/ui/Button'
import { dbQuery } from '../../lib/db'
import { formatCurrency, formatDate } from '../../lib/utils'
import { createPDF } from '../../lib/printing'
import autoTable from 'jspdf-autotable'

interface Props { purchaseId: number; onClose: () => void }

function printSupplierPurchase(purchase: any) {
  const doc = createPDF('SUPPLIER PURCHASE')
  let y = 48

  doc.setFontSize(10)
  doc.text(`Invoice #: ${purchase.invoiceNumber}`, 10, y)
  doc.text(`Date: ${formatDate(purchase.date)}`, 140, y)
  y += 7
  doc.text(`Supplier: ${purchase.supplier?.name || '-'}`, 10, y)
  if (purchase.supplier?.phone) doc.text(`Phone: ${purchase.supplier.phone}`, 140, y)
  y += 7
  doc.text(`Payment: ${purchase.paymentMethod}`, 10, y)
  y += 5

  autoTable(doc, {
    head: [['Description', 'Gross Wt', 'Net Wt', 'Rate', 'Making', 'Qty', 'Total']],
    body: (purchase.items || []).map((item: any) => [
      item.description,
      item.grossWeight.toFixed(3) + ' g',
      item.netWeight.toFixed(3) + ' g',
      formatCurrency(item.rate),
      formatCurrency(item.makingCharges),
      item.quantity,
      formatCurrency(item.total),
    ]),
    startY: y,
    styles: { fontSize: 9 },
    headStyles: { fillColor: [180, 140, 50] },
  })

  const finalY = (doc as any).lastAutoTable.finalY + 5
  if (purchase.discount > 0) doc.text(`Discount: ${formatCurrency(purchase.discount)}`, 130, finalY)
  if (purchase.tax > 0) doc.text(`Tax: ${formatCurrency(purchase.tax)}`, 130, finalY + 6)
  doc.setFont('helvetica', 'bold')
  doc.text(`Grand Total: ${formatCurrency(purchase.grandTotal)}`, 130, finalY + 12)
  doc.setFont('helvetica', 'normal')
  doc.text(`Paid: ${formatCurrency(purchase.paid)}`, 130, finalY + 18)
  doc.text(`Remaining: ${formatCurrency(purchase.remaining)}`, 130, finalY + 24)

  doc.save(`purchase-${purchase.invoiceNumber}.pdf`)
}

export function SupplierPurchaseDetail({ purchaseId, onClose }: Props) {
  const { data: purchase } = useQuery({
    queryKey: ['supplierPurchase', purchaseId],
    queryFn: () => dbQuery('supplierPurchase', 'findFirst', {
      where: { id: purchaseId },
      include: { supplier: true, items: true },
    }),
  })

  if (!purchase) return null

  const p = purchase as any

  return (
    <Modal isOpen onClose={onClose} title={`Purchase: ${p.invoiceNumber}`} size="2xl"
      footer={
        <Button icon={<Printer className="h-4 w-4" />} onClick={() => printSupplierPurchase(p)}>
          Print Invoice
        </Button>
      }
    >
      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-3 text-sm">
          {[
            ['Supplier',   p.supplier?.name],
            ['Date',       formatDate(p.date)],
            ['Invoice #',  p.invoiceNumber],
            ['Payment',    p.paymentMethod],
            ['Grand Total', formatCurrency(p.grandTotal)],
            ['Paid',       formatCurrency(p.paid)],
            ['Remaining',  formatCurrency(p.remaining)],
            ['Notes',      p.notes || '-'],
          ].map(([label, val]) => (
            <div key={label} className="flex flex-col gap-0.5">
              <span className="text-xs text-gray-500">{label}</span>
              <span className="font-medium">{val}</span>
            </div>
          ))}
        </div>

        <Table
          columns={[
            { key: 'description',  label: 'Description' },
            { key: 'grossWeight',  label: 'Gross Wt',  render: (v: number) => v.toFixed(3) + ' g' },
            { key: 'netWeight',    label: 'Net Wt',    render: (v: number) => v.toFixed(3) + ' g' },
            { key: 'rate',         label: 'Rate',       render: (v: number) => formatCurrency(v) },
            { key: 'makingCharges', label: 'Making',   render: (v: number) => formatCurrency(v) },
            { key: 'quantity',     label: 'Qty' },
            { key: 'total',        label: 'Total', align: 'right' as const, render: (v: number) => formatCurrency(v) },
          ]}
          data={p.items || []}
          searchable={false}
          pageSize={20}
        />

        {/* Totals summary */}
        <div className="flex justify-end">
          <div className="w-56 space-y-1 text-sm border-t border-gray-200 dark:border-gray-700 pt-3">
            {p.discount > 0 && (
              <div className="flex justify-between"><span className="text-gray-500">Discount</span><span>- {formatCurrency(p.discount)}</span></div>
            )}
            {p.tax > 0 && (
              <div className="flex justify-between"><span className="text-gray-500">Tax</span><span>+ {formatCurrency(p.tax)}</span></div>
            )}
            <div className="flex justify-between font-bold text-base">
              <span>Grand Total</span><span>{formatCurrency(p.grandTotal)}</span>
            </div>
            <div className="flex justify-between text-green-600">
              <span>Paid</span><span>{formatCurrency(p.paid)}</span>
            </div>
            <div className={`flex justify-between font-semibold ${p.remaining > 0 ? 'text-red-600' : 'text-green-600'}`}>
              <span>Remaining</span><span>{formatCurrency(p.remaining)}</span>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  )
}
