import React, { useState, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Search, Trash2, Plus, Minus, ShoppingCart } from 'lucide-react'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { usePOSStore } from '../../store/posStore'
import { useBarcodeScanner } from '../../hooks/useBarcodeScanner'
import { formatCurrency } from '../../lib/utils'
import toast from 'react-hot-toast'

export function POSPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const { items, addItem, removeItem, updateQuantity, clearCart, getGrandTotal, discount, tax } = usePOSStore()

  // Fetch products
  const { data: products } = useQuery({
    queryKey: ['pos-products', searchQuery],
    queryFn: async () => {
      let sql = 'SELECT * FROM CosmeticProduct WHERE isActive = 1'
      const params: any[] = []

      if (searchQuery) {
        sql += ' AND (name LIKE ? OR sku LIKE ? OR barcode LIKE ?)'
        params.push(`%${searchQuery}%`, `%${searchQuery}%`, `%${searchQuery}%`)
      }

      sql += ' ORDER BY name LIMIT 50'
      const result = await window.electronAPI.dbRaw({ sql, params })
      return result?.data || []
    },
    staleTime: 60000,
  })

  // Barcode scanner
  const handleBarcode = (barcode: string) => {
    const product = products?.find((p: any) => p.barcode === barcode || p.sku === barcode)
    if (product) {
      const existingItem = items.find(i => i.productId === product.id)
      if (existingItem) {
        updateQuantity(product.id, existingItem.quantity + 1)
      } else {
        addItem({
          productId: product.id,
          name: product.name,
          brand: product.brand,
          quantity: 1,
          unitPrice: product.sellingPrice,
          discount: 0,
          lineTotal: product.sellingPrice,
        })
      }
      toast.success('Product added to cart')
    } else {
      toast.error('Product not found')
    }
  }

  useBarcodeScanner(handleBarcode)

  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0)
  const grandTotal = subtotal - discount + tax

  return (
    <div className="h-full flex gap-6 p-6 overflow-hidden">
      {/* Left: Product Search */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Card title="Product Search" className="flex-1 flex flex-col overflow-hidden">
          <div className="mb-4">
            <Input
              placeholder="Search by name, SKU, or scan barcode..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              prefix={<Search className="h-4 w-4" />}
              autoFocus
            />
          </div>

          <div className="flex-1 overflow-y-auto space-y-2">
            {products && products.length > 0 ? (
              products.map((product: any) => (
                <button
                  key={product.id}
                  onClick={() => {
                    const existing = items.find(i => i.productId === product.id)
                    if (existing) {
                      updateQuantity(product.id, existing.quantity + 1)
                    } else {
                      addItem({
                        productId: product.id,
                        name: product.name,
                        brand: product.brand,
                        quantity: 1,
                        unitPrice: product.sellingPrice,
                        discount: 0,
                        lineTotal: product.sellingPrice,
                      })
                    }
                  }}
                  className="w-full p-3 text-left rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-gray-100">{product.name}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">{product.sku}</p>
                    </div>
                    <p className="font-semibold text-blue-600">{formatCurrency(product.sellingPrice)}</p>
                  </div>
                </button>
              ))
            ) : (
              <div className="text-center text-gray-500 py-8">No products found</div>
            )}
          </div>
        </Card>
      </div>

      {/* Right: Cart */}
      <div className="w-80 flex flex-col gap-6 overflow-hidden">
        {/* Cart Items */}
        <Card title={`Cart (${items.length})`} className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto space-y-2 mb-4">
            {items.length > 0 ? (
              items.map((item) => (
                <div key={item.productId} className="p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-gray-100">{item.name}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">{formatCurrency(item.unitPrice)} each</p>
                    </div>
                    <button
                      onClick={() => removeItem(item.productId)}
                      className="text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 p-1 rounded"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <p className="font-semibold">{formatCurrency(item.lineTotal)}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center text-gray-500 py-8">Cart is empty</div>
            )}
          </div>
        </Card>

        {/* Totals & Checkout */}
        <Card className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Subtotal:</span>
            <span className="font-medium">{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Discount:</span>
            <span className="font-medium text-red-600">-{formatCurrency(discount)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Tax:</span>
            <span className="font-medium text-green-600">+{formatCurrency(tax)}</span>
          </div>
          <div className="border-t border-gray-200 dark:border-gray-700 pt-3 flex justify-between">
            <span className="font-bold text-gray-900 dark:text-gray-100">Total:</span>
            <span className="text-lg font-bold text-blue-600">{formatCurrency(grandTotal)}</span>
          </div>
          <div className="flex gap-2 pt-2">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => clearCart()}
              disabled={items.length === 0}
            >
              Clear
            </Button>
            <Button
              className="flex-1"
              icon={<ShoppingCart className="h-4 w-4" />}
              disabled={items.length === 0}
            >
              Checkout
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
