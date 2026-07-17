import React, { useState } from 'react'
import { useQuery, useMutation } from '@tanstack/react-query'
import { Plus, Search, Edit2, Trash2 } from 'lucide-react'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { formatCurrency } from '../../lib/utils'
import { Input } from '../../components/ui/Input'
import { ProductForm } from './ProductForm'
import { dbQuery, dbRaw } from '../../lib/db'
import toast from 'react-hot-toast'

export function CosmeticProductsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [editingProductId, setEditingProductId] = useState<number | undefined>()

  const { data: products, isLoading, refetch } = useQuery({
    queryKey: ['cosmetic-products', searchQuery, selectedCategory],
    queryFn: async () => {
      let sql = 'SELECT cp.*, cc.name as categoryName FROM CosmeticProduct cp LEFT JOIN CosmeticCategory cc ON cp.categoryId = cc.id WHERE 1=1'
      const params: any[] = []

      if (searchQuery) {
        sql += ' AND (cp.name LIKE ? OR cp.sku LIKE ? OR cp.barcode LIKE ?)'
        params.push(`%${searchQuery}%`, `%${searchQuery}%`, `%${searchQuery}%`)
      }

      if (selectedCategory) {
        sql += ' AND cp.categoryId = ?'
        params.push(parseInt(selectedCategory))
      }

      sql += ' ORDER BY cp.name'

      const result = await dbRaw(sql, params)
      return result || []
    },
  })

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const result = await dbRaw('SELECT * FROM CosmeticCategory WHERE isActive = 1 ORDER BY name')
      return result || []
    },
  })

  const deleteMutation = useMutation({
    mutationFn: (id: number) => dbQuery('cosmeticProduct', 'delete', { where: { id } }),
    onSuccess: () => {
      toast.success('Product deleted successfully')
      refetch()
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to delete product')
    },
  })

  const handleAddProduct = () => {
    setEditingProductId(undefined)
    setFormOpen(true)
  }

  const handleEditProduct = (id: number) => {
    setEditingProductId(id)
    setFormOpen(true)
  }

  const handleDeleteProduct = (id: number) => {
    if (confirm('Are you sure you want to delete this product?')) {
      deleteMutation.mutate(id)
    }
  }

  const handleFormClose = () => {
    setFormOpen(false)
    setEditingProductId(undefined)
  }

  const handleFormSuccess = () => {
    refetch()
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Cosmetic Products</h1>
        <Button icon={<Plus className="h-4 w-4" />} onClick={handleAddProduct}>Add Product</Button>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Search</label>
            <Input
              placeholder="Name, SKU, or Barcode"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            >
              <option value="">All Categories</option>
              {categories?.map((cat: any) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Products Table */}
      <Card title="Products List">
        {isLoading ? (
          <div className="text-center py-8 text-gray-500">Loading products...</div>
        ) : products && products.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-700 dark:text-gray-300">SKU</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-700 dark:text-gray-300">Product Name</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-700 dark:text-gray-300">Category</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-700 dark:text-gray-300">Brand</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-gray-700 dark:text-gray-300">Selling Price</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-gray-700 dark:text-gray-300">Stock</th>
                  <th className="text-center px-4 py-3 text-xs font-semibold text-gray-700 dark:text-gray-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product: any) => (
                  <tr key={product.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">{product.sku}</td>
                    <td className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-gray-100">{product.name}</td>
                    <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">{product.categoryName}</td>
                    <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">{product.brand || '—'}</td>
                    <td className="px-4 py-3 text-sm text-right font-medium text-gray-900 dark:text-gray-100">{formatCurrency(product.sellingPrice)}</td>
                    <td className={`px-4 py-3 text-sm text-right font-medium ${product.quantity <= product.minStock ? 'text-red-600' : 'text-green-600'}`}>
                      {product.quantity}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
                          onClick={() => handleEditProduct(product.id)}
                        >
                          <Edit2 className="h-4 w-4 text-blue-600" />
                        </button>
                        <button
                          className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
                          onClick={() => handleDeleteProduct(product.id)}
                          disabled={deleteMutation.isPending}
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">No products found</div>
        )}
      </Card>

      {/* Product Form Modal */}
      <ProductForm
        isOpen={formOpen}
        onClose={handleFormClose}
        productId={editingProductId}
        onSuccess={handleFormSuccess}
      />
    </div>
  )
}
