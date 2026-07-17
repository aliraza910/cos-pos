import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Modal } from '../../components/ui/Modal'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { Textarea } from '../../components/ui/Textarea'
import toast from 'react-hot-toast'
import { useMutation, useQuery } from '@tanstack/react-query'
import { dbQuery } from '../../lib/db'

const schema = z.object({
  name: z.string().min(1, 'Product name is required'),
  sku: z.string().min(1, 'SKU is required'),
  barcode: z.string().optional(),
  categoryId: z.number().optional(),
  brand: z.string().optional(),
  description: z.string().optional(),
  costPrice: z.number().min(0, 'Cost price must be positive'),
  sellingPrice: z.number().min(0, 'Selling price must be positive'),
  quantity: z.number().min(0, 'Quantity must be non-negative'),
  minStock: z.number().min(0, 'Min stock must be non-negative'),
  maxStock: z.number().min(0, 'Max stock must be non-negative'),
  unit: z.string().default('pcs'),
})

type ProductFormData = z.infer<typeof schema>

interface ProductFormProps {
  isOpen: boolean
  onClose: () => void
  productId?: number
  onSuccess?: () => void
}

export function ProductForm({ isOpen, onClose, productId, onSuccess }: ProductFormProps) {
  const { data: product } = useQuery({
    queryKey: ['product', productId],
    queryFn: () => productId ? dbQuery('cosmeticProduct', 'findUnique', { where: { id: productId } }) : null,
    enabled: !!productId && isOpen,
  })

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: () => dbQuery('cosmeticCategory', 'findMany', { where: { isActive: true }, orderBy: { name: 'asc' } }),
    enabled: isOpen,
  })

  const { register, handleSubmit, formState: { errors }, reset, watch } = useForm<ProductFormData>({
    resolver: zodResolver(schema),
    defaultValues: product || {
      quantity: 0,
      minStock: 5,
      maxStock: 100,
      unit: 'pcs',
    },
  })

  const costPrice = watch('costPrice') || 0
  const sellingPrice = watch('sellingPrice') || 0
  const profit = sellingPrice - costPrice
  const profitMargin = costPrice > 0 ? ((profit / costPrice) * 100).toFixed(2) : '0'

  const mutation = useMutation({
    mutationFn: async (data: ProductFormData) => {
      if (productId) {
        return await dbQuery('cosmeticProduct', 'update', {
          where: { id: productId },
          data,
        })
      } else {
        return await dbQuery('cosmeticProduct', 'create', { data })
      }
    },
    onSuccess: () => {
      toast.success(`Product ${productId ? 'updated' : 'created'} successfully`)
      reset()
      onClose()
      onSuccess?.()
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to save product')
    },
  })

  const handleClose = () => {
    reset()
    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={productId ? 'Edit Product' : 'Add New Product'}
      size="lg"
      footer={
        <>
          <Button variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit((data) => mutation.mutate(data))} loading={mutation.isPending}>
            {productId ? 'Update' : 'Create'} Product
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        {/* Basic Info */}
        <div>
          <h3 className="font-semibold text-sm text-gray-700 dark:text-gray-300 mb-2">Basic Information</h3>
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Product Name"
              required
              {...register('name')}
              error={errors.name?.message}
            />
            <Input
              label="SKU"
              required
              {...register('sku')}
              error={errors.sku?.message}
            />
            <Input
              label="Barcode"
              {...register('barcode')}
              error={errors.barcode?.message}
            />
            <Input
              label="Brand"
              {...register('brand')}
              error={errors.brand?.message}
            />
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Category
              </label>
              <select
                {...register('categoryId', { valueAsNumber: true })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              >
                <option value="">Select Category</option>
                {(categories as any[])?.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-span-2">
              <Textarea
                label="Description"
                {...register('description')}
                error={errors.description?.message}
              />
            </div>
          </div>
        </div>

        {/* Pricing */}
        <div>
          <h3 className="font-semibold text-sm text-gray-700 dark:text-gray-300 mb-2">Pricing</h3>
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Cost Price"
              type="number"
              step="0.01"
              required
              {...register('costPrice', { valueAsNumber: true })}
              error={errors.costPrice?.message}
            />
            <Input
              label="Selling Price"
              type="number"
              step="0.01"
              required
              {...register('sellingPrice', { valueAsNumber: true })}
              error={errors.sellingPrice?.message}
            />
            <div className="bg-blue-50 dark:bg-blue-900/20 p-2 rounded border border-blue-200 dark:border-blue-800">
              <p className="text-xs text-gray-600 dark:text-gray-400">Profit</p>
              <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">{profit.toFixed(2)}</p>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 p-2 rounded border border-blue-200 dark:border-blue-800">
              <p className="text-xs text-gray-600 dark:text-gray-400">Margin</p>
              <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">{profitMargin}%</p>
            </div>
          </div>
        </div>

        {/* Stock */}
        <div>
          <h3 className="font-semibold text-sm text-gray-700 dark:text-gray-300 mb-2">Stock Management</h3>
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Quantity"
              type="number"
              required
              {...register('quantity', { valueAsNumber: true })}
              error={errors.quantity?.message}
            />
            <Input
              label="Unit"
              placeholder="pcs, ml, etc"
              {...register('unit')}
              error={errors.unit?.message}
            />
            <Input
              label="Min Stock"
              type="number"
              required
              {...register('minStock', { valueAsNumber: true })}
              error={errors.minStock?.message}
            />
            <Input
              label="Max Stock"
              type="number"
              required
              {...register('maxStock', { valueAsNumber: true })}
              error={errors.maxStock?.message}
            />
          </div>
        </div>
      </div>
    </Modal>
  )
}
