import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Plus, Eye } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { formatCurrency, formatDate } from '../../lib/utils'
import toast from 'react-hot-toast'

export function SupplierPurchasePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedPurchase, setSelectedPurchase] = useState<any>(null)
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')

  const { data: purchases, isLoading } = useQuery({
    queryKey: ['supplier-purchases', searchQuery, dateFrom, dateTo],
    queryFn: async () => {
      let sql = `
        SELECT sp.*, s.name as supplierName, COUNT(spi.id) as itemCount
        FROM SupplierPurchase sp
        LEFT JOIN Supplier s ON sp.supplierId = s.id
        LEFT JOIN SupplierPurchaseItem spi ON sp.id = spi.purchaseId
        WHERE 1=1
      `
      const params: any[] = []

      if (searchQuery) {
        sql += ' AND (sp.invoiceNumber LIKE ? OR s.name LIKE ?)'
        params.push(`%${searchQuery}%`, `%${searchQuery}%`)
      }

      if (dateFrom) {
        sql += ' AND sp.date >= ?'
        params.push(dateFrom)
      }

      if (dateTo) {
        sql += ' AND sp.date <= ?'
        params.push(dateTo)
      }

      sql += ' GROUP BY sp.id ORDER BY sp.date DESC'

      const result = await window.electronAPI.dbRaw({ sql, params })
      return result?.data || []
    },
  })

  const { data: purchaseDetails } = useQuery({
    queryKey: ['purchase-details', selectedPurchase?.id],
    queryFn: async () => {
      if (!selectedPurchase) return null
      const result = await window.electronAPI.dbRaw({
        sql: `
          SELECT spi.*, cp.name, cp.sku
          FROM SupplierPurchaseItem spi
          JOIN CosmeticProduct cp ON spi.productId = cp.id
          WHERE spi.purchaseId = ?
        `,
        params: [selectedPurchase.id]
      })
      return result?.data || []
    },
    enabled: !!selectedPurchase,
  })

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Stock Receiving</h1>
        <Button icon={<Plus className="h-4 w-4" />}>New Purchase</Button>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Search Invoice/Supplier</label>
            <Input
              placeholder="Invoice # or Supplier name"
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
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Purchase List */}
        <Card title="Purchases" className="lg:col-span-2">
          {isLoading ? (
            <div className="text-center py-8 text-gray-500">Loading...</div>
          ) : purchases && purchases.length > 0 ? (
            <div className="space-y-2">
              {purchases.map((purchase: any) => (
                <button
                  key={purchase.id}
                  onClick={() => setSelectedPurchase(purchase)}
                  className={`w-full p-3 text-left rounded-lg border transition-colors ${
                    selectedPurchase?.id === purchase.id
                      ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-300 dark:border-blue-700'
                      : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-gray-100">{purchase.invoiceNumber}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        {purchase.supplierName} • {purchase.itemCount} items
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900 dark:text-gray-100">{formatCurrency(purchase.grandTotal)}</p>
                      <p className="text-xs text-gray-500">{formatDate(purchase.date)}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">No purchases found</div>
          )}
        </Card>

        {/* Purchase Details */}
        <Card title="Purchase Details">
          {selectedPurchase ? (
            <div className="space-y-4">
              <div>
                <p className="text-xs text-gray-500 uppercase">Invoice Number</p>
                <p className="font-medium text-gray-900 dark:text-gray-100">{selectedPurchase.invoiceNumber}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase">Date</p>
                <p className="font-medium text-gray-900 dark:text-gray-100">{formatDate(selectedPurchase.date)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase">Supplier</p>
                <p className="font-medium text-gray-900 dark:text-gray-100">{selectedPurchase.supplierName}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase">Payment Method</p>
                <p className="font-medium text-gray-900 dark:text-gray-100">{selectedPurchase.paymentMethod}</p>
              </div>

              {/* Items */}
              <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase mb-3">Items Received</p>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {purchaseDetails?.map((item: any, i: number) => (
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
                  <span>{formatCurrency(selectedPurchase.grandTotal - selectedPurchase.discount - selectedPurchase.tax)}</span>
                </div>
                {selectedPurchase.discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Discount:</span>
                    <span className="text-red-600">-{formatCurrency(selectedPurchase.discount)}</span>
                  </div>
                )}
                {selectedPurchase.tax > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Tax:</span>
                    <span className="text-green-600">+{formatCurrency(selectedPurchase.tax)}</span>
                  </div>
                )}
                <div className="border-t border-gray-200 dark:border-gray-700 pt-2 flex justify-between font-bold">
                  <span>Total:</span>
                  <span className="text-blue-600">{formatCurrency(selectedPurchase.grandTotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Paid:</span>
                  <span className="font-medium">{formatCurrency(selectedPurchase.paid)}</span>
                </div>
                {selectedPurchase.remaining > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Remaining:</span>
                    <span className="text-red-600 font-medium">{formatCurrency(selectedPurchase.remaining)}</span>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-500 py-8">Select a purchase to view details</div>
          )}
        </Card>
      </div>
    </div>
  )
}
