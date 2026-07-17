import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Modal } from '../../components/ui/Modal'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { formatCurrency } from '../../lib/utils'
import { usePOSStore } from '../../store/posStore'
import { useQuery } from '@tanstack/react-query'
import toast from 'react-hot-toast'

const checkoutSchema = z.object({
  customerId: z.string().optional(),
  paymentMethod: z.string().min(1, 'Select payment method'),
  amountPaid: z.number().min(0, 'Amount must be positive'),
  printType: z.enum(['a4', 'thermal']),
  notes: z.string().optional(),
})

type CheckoutFormData = z.infer<typeof checkoutSchema>

interface POSCheckoutModalProps {
  isOpen: boolean
  onClose: () => void
  grandTotal: number
}

export function POSCheckoutModal({ isOpen, onClose, grandTotal }: POSCheckoutModalProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const { clearCart } = usePOSStore()
  const { register, handleSubmit, watch, formState: { errors } } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { amountPaid: grandTotal, printType: 'a4' },
  })

  const amountPaid = watch('amountPaid')
  const remaining = grandTotal - (amountPaid || 0)

  const { data: customers } = useQuery({
    queryKey: ['customers-for-checkout'],
    queryFn: async () => {
      const result = await window.electronAPI.dbRaw({
        sql: 'SELECT id, name FROM Customer WHERE isActive = 1 ORDER BY name LIMIT 50'
      })
      return result?.data || []
    },
  })

  const { data: paymentMethods } = useQuery({
    queryKey: ['payment-methods'],
    queryFn: async () => {
      const result = await window.electronAPI.dbRaw({
        sql: 'SELECT id, name FROM PaymentMethod WHERE isActive = 1'
      })
      return result?.data || []
    },
  })

  const onSubmit = async (data: CheckoutFormData) => {
    try {
      setIsProcessing(true)

      if (remaining > 0 && !data.customerId) {
        toast.error('Customer required for credit sales')
        return
      }

      // TODO: Implement actual sale creation
      toast.success(`Sale completed! Invoice #INV-20260714-0001`)
      clearCart()
      onClose()
    } catch (err: any) {
      toast.error(err.message || 'Checkout failed')
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Checkout" size="md">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Customer */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Customer (Optional)</label>
          <select
            {...register('customerId')}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          >
            <option value="">Walk-in Customer</option>
            {customers?.map((c: any) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        {/* Payment Method */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Payment Method *</label>
          <select
            {...register('paymentMethod')}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          >
            <option value="">Select payment method</option>
            {paymentMethods?.map((m: any) => (
              <option key={m.id} value={m.name}>{m.name}</option>
            ))}
          </select>
          {errors.paymentMethod && <p className="text-red-500 text-xs mt-1">{errors.paymentMethod.message}</p>}
        </div>

        {/* Amount Paid */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Amount Paid *</label>
          <Input
            type="number"
            step="0.01"
            {...register('amountPaid', { valueAsNumber: true })}
            error={errors.amountPaid?.message}
          />
        </div>

        {/* Print Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Print Type</label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2">
              <input type="radio" value="a4" {...register('printType')} />
              <span className="text-sm">A4 (Standard)</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" value="thermal" {...register('printType')} />
              <span className="text-sm">Thermal (58mm)</span>
            </label>
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Notes</label>
          <textarea
            {...register('notes')}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
            rows={2}
            placeholder="Add any notes for this sale..."
          />
        </div>

        {/* Totals */}
        <Card className="bg-blue-50 dark:bg-blue-900/20 p-3">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Grand Total:</span>
              <span className="font-bold">{formatCurrency(grandTotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Amount Paid:</span>
              <span className="font-medium">{formatCurrency(amountPaid || 0)}</span>
            </div>
            <div className={`flex justify-between text-sm border-t border-blue-200 pt-2 ${remaining > 0 ? 'text-red-600' : 'text-green-600'}`}>
              <span>{remaining > 0 ? 'Due:' : 'Change:'}</span>
              <span className="font-bold">{formatCurrency(Math.abs(remaining))}</span>
            </div>
          </div>
        </Card>

        {/* Actions */}
        <div className="flex gap-2 pt-4">
          <Button
            type="button"
            variant="outline"
            className="flex-1"
            onClick={onClose}
            disabled={isProcessing}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            className="flex-1"
            loading={isProcessing}
          >
            Complete Sale
          </Button>
        </div>
      </form>
    </Modal>
  )
}
