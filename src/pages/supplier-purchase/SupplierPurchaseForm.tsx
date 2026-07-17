import React, { useState, useEffect } from 'react'
import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Trash2 } from 'lucide-react'
import { Modal } from '../../components/ui/Modal'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { Textarea } from '../../components/ui/Textarea'
import { Button } from '../../components/ui/Button'
import { dbQuery } from '../../lib/db'
import { todayStr, generateReceiptNumber, formatCurrency } from '../../lib/utils'
import { createAuditLog } from '../../lib/audit'
import { useAuthStore } from '../../store/authStore'
import toast from 'react-hot-toast'

const itemSchema = z.object({
  description:  z.string().min(1, 'Required'),
  categoryId:   z.coerce.number().optional(),
  purityId:     z.coerce.number().optional(),
  grossWeight:  z.coerce.number().min(0),
  netWeight:    z.coerce.number().min(0),
  stoneWeight:  z.coerce.number().min(0).default(0),
  rate:         z.coerce.number().min(0),
  makingCharges: z.coerce.number().min(0).default(0),
  quantity:     z.coerce.number().min(1).default(1),
  total:        z.coerce.number().min(0),
})

const schema = z.object({
  supplierId:    z.coerce.number().min(1, 'Supplier required'),
  invoiceNumber: z.string().min(1, 'Invoice # required'),
  date:          z.string().min(1),
  discount:      z.coerce.number().min(0).default(0),
  tax:           z.coerce.number().min(0).default(0),
  paid:          z.coerce.number().min(0).default(0),
  paymentMethod: z.string().min(1, 'Required'),
  notes:         z.string().optional(),
  items:         z.array(itemSchema).min(1, 'At least one item'),
})
type FormData = z.infer<typeof schema>

interface Props { onClose: () => void; onSaved: () => void }

export function SupplierPurchaseForm({ onClose, onSaved }: Props) {
  const { user } = useAuthStore()
  const qc = useQueryClient()

  const { data: suppliers = [] } = useQuery({
    queryKey: ['suppliers'],
    queryFn: () => dbQuery('supplier', 'findMany', { where: { isActive: true }, orderBy: { name: 'asc' } }),
  })
  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: () => dbQuery('category', 'findMany', { where: { isActive: true }, orderBy: { name: 'asc' } }),
  })
  const { data: purities = [] } = useQuery({
    queryKey: ['purities'],
    queryFn: () => dbQuery('purity', 'findMany', { where: { isActive: true }, orderBy: { percentage: 'desc' } }),
  })
  const { data: paymentMethods = [] } = useQuery({
    queryKey: ['paymentMethods'],
    queryFn: () => dbQuery('paymentMethod', 'findMany', { where: { isActive: true } }),
  })

  const { register, handleSubmit, watch, control, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      date: todayStr(), discount: 0, tax: 0, paid: 0,
      items: [{ description: '', grossWeight: 0, netWeight: 0, stoneWeight: 0, rate: 0, makingCharges: 0, quantity: 1, total: 0 }],
    },
  })

  const { fields, append, remove } = useFieldArray({ control, name: 'items' })
  const watchItems = watch('items') || []
  const discount = watch('discount') || 0
  const tax = watch('tax') || 0
  const paid = watch('paid') || 0

  // Auto-calculate each item's total whenever rate, netWeight, makingCharges, or quantity changes
  useEffect(() => {
    watchItems.forEach((item, idx) => {
      const rate         = Number(item.rate)         || 0
      const netWeight    = Number(item.netWeight)    || 0
      const makingCharges = Number(item.makingCharges) || 0
      const quantity     = Number(item.quantity)     || 1
      const computed     = (rate * netWeight + makingCharges) * quantity
      const current      = Number(item.total) || 0
      // Only update if value differs to avoid infinite loop
      if (Math.abs(computed - current) > 0.001) {
        setValue(`items.${idx}.total`, parseFloat(computed.toFixed(2)), { shouldDirty: false })
      }
    })
  }, [JSON.stringify(watchItems.map(i => ({ r: i.rate, n: i.netWeight, m: i.makingCharges, q: i.quantity })))])

  const subTotal = watchItems.reduce((sum, item) => sum + (Number(item.total) || 0), 0)
  const grandTotal = subTotal - discount + tax
  const remaining = grandTotal - paid

  const saveMutation = useMutation({
    mutationFn: async (data: FormData) =>{
      const grandTotalCalc = data.items.reduce((s, i) => s + i.total, 0) - (data.discount || 0) + (data.tax || 0)
      const remainingCalc = grandTotalCalc - (data.paid || 0)

      // Create supplier purchase
      const purchase = await dbQuery('supplierPurchase', 'create', {
        data: {
          invoiceNumber: data.invoiceNumber,
          date: data.date,
          supplierId: Number(data.supplierId),
          discount: data.discount || 0,
          tax: data.tax || 0,
          grandTotal: grandTotalCalc,
          paid: data.paid || 0,
          remaining: remainingCalc,
          paymentMethod: data.paymentMethod,
          notes: data.notes,
          items: { create: data.items.map(item => ({
            description: item.description,
            categoryId: item.categoryId ? Number(item.categoryId) : null,
            purityId: item.purityId ? Number(item.purityId) : null,
            grossWeight: item.grossWeight,
            netWeight: item.netWeight,
            stoneWeight: item.stoneWeight || 0,
            rate: item.rate,
            makingCharges: item.makingCharges || 0,
            quantity: item.quantity,
            total: item.total,
          })) },
        },
      })

      // Create jewelry inventory items for each line
      for (const item of data.items) {
        if (!item.purityId || !item.categoryId) continue
        for (let q = 0; q < item.quantity; q++) {
          const skuCount = await dbQuery<number>('jewelryItem', 'count', {})
          const sku = `JW${String(skuCount + 1 + q).padStart(6, '0')}`
          const barcode = `${Date.now()}${Math.floor(Math.random() * 1000)}`
          await dbQuery('jewelryItem', 'create', {
            data: {
              sku, barcode,
              categoryId: Number(item.categoryId),
              purityId: Number(item.purityId),
              grossWeight: item.grossWeight,
              netWeight: item.netWeight,
              stoneWeight: item.stoneWeight || 0,
              makingCharges: item.makingCharges || 0,
              purchaseCost: item.total / item.quantity,
              sellingPrice: (item.total / item.quantity) * 1.15,
              quantity: 1,
            },
          })
        }
      }

      // Update supplier ledger
      const lastLedger = await dbQuery<any>('ledgerEntry', 'findFirst', {
        where: { supplierId: Number(data.supplierId) }, orderBy: { id: 'desc' }
      })
      const prevBal = lastLedger?.balance ?? 0
      await dbQuery('ledgerEntry', 'create', {
        data: {
          date: data.date, entityType: 'supplier',
          supplierId: Number(data.supplierId),
          type: 'debit', amount: grandTotalCalc,
          description: `Purchase – ${data.invoiceNumber}`,
          reference: data.invoiceNumber,
          balance: prevBal + remainingCalc,
        },
      })

      // Update supplier balance
      const supp = await dbQuery<any>('supplier', 'findFirst', { where: { id: Number(data.supplierId) } })
      await dbQuery('supplier', 'update', {
        where: { id: Number(data.supplierId) },
        data: { balance: (supp?.balance || 0) + remainingCalc },
      })

      await createAuditLog({ userId: user?.id, userName: user?.fullName || '', action: 'create', module: 'SupplierPurchase', recordId: (purchase as any).id })
      return purchase
    },
    onSuccess: () => { toast.success('Purchase saved'); onSaved() },
    onError: (e: any) => toast.error('Error: ' + e.message),
  })

  return (
    <Modal isOpen onClose={onClose} title="Purchase from Supplier" size="full"
      footer={<>
        <Button variant="outline" onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit(d => saveMutation.mutate(d))} loading={saveMutation.isPending}>Save Purchase</Button>
      </>}
    >
      <div className="space-y-5">
        <div className="grid grid-cols-4 gap-3">
          <Select label="Supplier" placeholder="Select supplier" required
            options={suppliers.map((s: any) => ({ value: s.id, label: s.name }))}
            error={errors.supplierId?.message} {...register('supplierId')}
          />
          <Input label="Invoice Number" placeholder="INV-001" required
            error={errors.invoiceNumber?.message} {...register('invoiceNumber')} />
          <Input label="Date" type="date" required {...register('date')} />
          <Select label="Payment Method" placeholder="Select" required
            options={paymentMethods.map((m: any) => ({ value: m.name, label: m.name }))}
            error={errors.paymentMethod?.message} {...register('paymentMethod')}
          />
        </div>

        {/* Items */}
        <div className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
          <div className="bg-gray-50 dark:bg-gray-900/50 px-4 py-3 flex items-center justify-between">
            <h3 className="font-medium text-sm text-gray-700 dark:text-gray-200">Items</h3>
            <Button size="sm" icon={<Plus className="h-3.5 w-3.5" />}
              onClick={() => append({ description: '', grossWeight: 0, netWeight: 0, stoneWeight: 0, rate: 0, makingCharges: 0, quantity: 1, total: 0 })}>
              Add Item
            </Button>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {fields.map((field, idx) => (
              <div key={field.id} className="p-3 grid grid-cols-9 gap-2 items-end">
                <div className="col-span-2">
                  <Input label={idx === 0 ? 'Description' : undefined} placeholder="Item description"
                    {...register(`items.${idx}.description`)} />
                </div>
                <Select label={idx === 0 ? 'Category' : undefined} placeholder="Cat."
                  options={categories.map((c: any) => ({ value: c.id, label: c.name }))}
                  {...register(`items.${idx}.categoryId`)}
                />
                <Select label={idx === 0 ? 'Purity' : undefined} placeholder="Purity"
                  options={purities.map((p: any) => ({ value: p.id, label: p.name }))}
                  {...register(`items.${idx}.purityId`)}
                />
                <Input label={idx === 0 ? 'Gross Wt' : undefined} type="number" step="0.001" placeholder="0"
                  {...register(`items.${idx}.grossWeight`)} />
                <Input label={idx === 0 ? 'Net Wt' : undefined} type="number" step="0.001" placeholder="0"
                  {...register(`items.${idx}.netWeight`)} />
                <Input label={idx === 0 ? 'Rate' : undefined} type="number" step="0.01" placeholder="0"
                  {...register(`items.${idx}.rate`)} />
                <Input label={idx === 0 ? 'Qty' : undefined} type="number" placeholder="1"
                  {...register(`items.${idx}.quantity`)} />
                <div className="flex items-end gap-1">
                  <Input label={idx === 0 ? 'Total' : undefined} type="number" step="0.01" placeholder="0"
                    readOnly className="bg-gray-50 dark:bg-gray-900 font-medium"
                    {...register(`items.${idx}.total`)} />
                  {fields.length > 1 && (
                    <Button size="sm" variant="ghost" icon={<Trash2 className="h-3.5 w-3.5" />}
                      onClick={() => remove(idx)} className="text-red-500 mb-0.5" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Totals */}
        <div className="flex justify-end">
          <div className="w-64 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">Sub Total</span><span>{formatCurrency(subTotal)}</span></div>
            <div className="flex items-center gap-2 justify-between">
              <span className="text-gray-500">Discount</span>
              <Input type="number" step="0.01" className="w-28 text-right" {...register('discount')} />
            </div>
            <div className="flex items-center gap-2 justify-between">
              <span className="text-gray-500">Tax</span>
              <Input type="number" step="0.01" className="w-28 text-right" {...register('tax')} />
            </div>
            <div className="flex justify-between font-bold border-t border-gray-200 dark:border-gray-700 pt-2">
              <span>Grand Total</span><span>{formatCurrency(grandTotal)}</span>
            </div>
            <div className="flex items-center gap-2 justify-between">
              <span className="text-gray-500">Paid</span>
              <Input type="number" step="0.01" className="w-28 text-right" {...register('paid')} />
            </div>
            <div className={`flex justify-between font-bold ${remaining > 0 ? 'text-red-600' : 'text-green-600'}`}>
              <span>Remaining</span><span>{formatCurrency(remaining)}</span>
            </div>
          </div>
        </div>

        <Textarea label="Notes" placeholder="Any notes…" {...register('notes')} />
      </div>
    </Modal>
  )
}
