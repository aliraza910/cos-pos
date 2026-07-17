import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Printer, Eye, Download } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { formatCurrency, formatDate } from '../../lib/utils'
import toast from 'react-hot-toast'

export function SalesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSale, setSelectedSale] = useState<any>(null)
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')

  const { data: sales, isLoading } = useQuery({
    queryKey: ['cosmetic-sales', searchQuery, dateFrom, dateTo],
    queryFn: async () => {
      let sql = `
        SELECT cs.*, c.name as customerName, COUNT(csi.id) as itemCount
        FROM CosmeticSale cs
        LEFT JOIN Customer c ON cs.customerId = c.id
        LEFT JOIN CosmeticSaleItem csi ON cs.id = csi.saleId
        WHERE 1=1
      `
      const params: any[] = []

      if (searchQuery) {
        sql += ' AND (cs.invoiceNumber LIKE ? OR c.name LIKE ?)'
        params.push(`%${searchQuery}%`, `%${searchQuery}%`)
      }

      if (dateFrom) {
        sql += ' AND cs.date >= ?'
        params.push(dateFrom)
      }

      if (dateTo) {
        sql += ' AND cs.date <= ?'
        params.push(dateTo)
      }

      sql += ' GROUP BY cs.id ORDER BY cs.date DESC'

      const result = await window.electronAPI.dbRaw({ sql, params })
      return result?.data || []
    },
  })

  const { data: saleDetails } = useQuery({
    queryKey: ['sale-details', selectedSale?.id],
    queryFn: async () => {
      if (!selectedSale) return null
      const result = await window.electronAPI.dbRaw({
        sql: `
          SELECT csi.*, cp.name, cp.sku
          FROM CosmeticSaleItem csi
          JOIN CosmeticProduct cp ON csi.productId = cp.id
          WHERE csi.saleId = ?
        `,
        params: [selectedSale.id]
      })
      return result?.data || []
    },
    enabled: !!selectedSale,
  })

  const handleExport = () => {
    toast.success('Export functionality coming soon')
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Sales History</h1>

      {/* Filters */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Search Invoice/Customer</label>
            <Input
              placeholder="Invoice # or Customer name"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">From</label>
            <Input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">To</label>
            <Input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
          </div>
          <div className="flex items-end">
            <Button
              variant="outline"
              icon={<Download className="h-4 w-4" />}
              onClick={handleExport}
              className="w-full"
            >
              Export
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales List */}
        <Card title="Sales" className="lg:col-span-2">
          {isLoading ? (
            <div className="text-center py-8 text-gray-500">Loading...</div>
          ) : sales && sales.length > 0 ? (
            <div className="space-y-2">
              {sales.map((sale: any) => (
                <button
                  key={sale.id}
                  onClick={() => setSelectedSale(sale)}
                  className={`w-full p-3 text-left rounded-lg border transition-colors ${
                    selectedSale?.id === sale.id
                      ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-300 dark:border-blue-700'
                      : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-gray-100">{sale.invoiceNumber}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        {sale.customerName || 'Walk-in'} • {sale.itemCount} items
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900 dark:text-gray-100">{formatCurrency(sale.grandTotal)}</p>
                      <p className="text-xs text-gray-500">{formatDate(sale.date)}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">No sales found</div>
          )}
        </Card>

        {/* Sale Details */}
        <Card title="Sale Details">
          {selectedSale ? (
            <div className="space-y-4">
              <div>
                <p className="text-xs text-gray-500 uppercase">Invoice Number</p>
                <p className="font-medium text-gray-900 dark:text-gray-100">{selectedSale.invoiceNumber}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase">Date</p>
                <p className="font-medium text-gray-900 dark:text-gray-100">{formatDate(selectedSale.date)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase">Customer</p>
                <p className="font-medium text-gray-900 dark:text-gray-100">{selectedSale.customerName || 'Walk-in'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase">Payment Method</p>
                <p className="font-medium text-gray-900 dark:text-gray-100">{selectedSale.paymentMethod}</p>
              </div>

              {/* Items */}
              <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase mb-3">Items</p>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {saleDetails?.map((item: any, i: number) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">
                        {item.name} x {item.quantity}
                      </span>
                      <span className="font-medium">{formatCurrency(item.lineTotal)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Totals */}
              <div className="border-t border-gray-200 dark:border-gray-700 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal:</span>
                  <span>{formatCurrency(selectedSale.grandTotal - selectedSale.discount - selectedSale.tax)}</span>
                </div>
                {selectedSale.discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Discount:</span>
                    <span className="text-red-600">-{formatCurrency(selectedSale.discount)}</span>
                  </div>
                )}
                {selectedSale.tax > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Tax:</span>
                    <span className="text-green-600">+{formatCurrency(selectedSale.tax)}</span>
                  </div>
                )}
                <div className="border-t border-gray-200 dark:border-gray-700 pt-2 flex justify-between font-bold">
                  <span>Total:</span>
                  <span className="text-blue-600">{formatCurrency(selectedSale.grandTotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Paid:</span>
                  <span className="font-medium">{formatCurrency(selectedSale.paid)}</span>
                </div>
                {selectedSale.remaining > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Remaining:</span>
                    <span className="text-red-600 font-medium">{formatCurrency(selectedSale.remaining)}</span>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-4">
                <Button variant="outline" className="flex-1" icon={<Printer className="h-4 w-4" />}>
                  Print
                </Button>
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-500 py-8">Select a sale to view details</div>
          )}
        </Card>
      </div>
    </div>
  )
}
