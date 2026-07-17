import React, { useState, useEffect } from 'react'
import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Trash2, Search } from 'lucide-react'
import { Modal } from '../../components/ui/Modal'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { Textarea } from '../../components/ui/Textarea'
import { Button } from '../../components/ui/Button'
import { dbQuery } from '../../lib/db'
import { todayStr, generateReceiptNumber, formatCurrency } from '../../lib/utils'
import { createAuditLog } from '../../lib/audit'
import { useAuthStore } from '../../store/authStore'
import { printSalesInvoice } from '../../lib/printing'
import toast from 'react-hot-toast'

const itemSchema = z.object({
  jewelryItemId: z.coerce.number().min(1, 'Select an item'),
  quantity:      z.coerce.number().min(1).default(1),
  goldRate:      z.coerce.number().min(0),
  makingCharges: z.coerce.number().min(0).default(0),
  stoneCharges:  z.coerce.number().min(0).default(0),
  sellingPrice:  z.coerce.number().min(0),
})

const schema = z.object({
  customerId:    z.coerce.number().optional(),
  date:          z.string(),
  discount:      z.coerce.number().min(0).default(0),
  tax:           z.coerce.number().min(0).default(0),
  paid:          z.coerce.number().min(0).default(0),
  paymentMethod: z.string().min(1, 'Required'),
  printType:     z.enum(['a4', 'thermal']).default('a4'),
  notes:         z.string().optional(),
  items:         z.array(itemSchema).min(1, 'Add at least one item'),
})
type FormData = z.infer<typeof schema>

interface Props { onClose: () => void; onSaved: () => void }

export function SaleForm({ onClose, onSaved }: Props) {
  const { user } = useAuthStore()
  const qc = useQueryClient()
  const [printAfterSave, setPrintAfterSave] = useState(true)
  const [itemSearch, setItemSearch] = useState('')

  const { data: customers = [] } = useQuery({
    queryKey: ['customers'],
    queryFn: () => dbQuery('customer', 'findMany', { where: { isActive: true }, orderBy: { name: 'asc' } }),
  })
  const { data: paymentMethods = [] } = useQuery({
    queryKey: ['paymentMethods'],
    queryFn: () => dbQuery('paymentMethod', 'findMany', { where: { isActive: true } }),
  })
  const { data: jewelryItems = [] } = useQuery({
    queryKey: ['jewelryInventory'],
    queryFn: () => dbQuery('jewelryItem', 'findMany', {
      where: { isActive: true, quantity: { gt: 0 } },
      include: { category: true, purity: true },
      orderBy: { sku: 'asc' },
    }),
  })

  const { register, handleSubmit, watch, control, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      date: todayStr(), discount: 0, tax: 0, paid: 0, printType: 'a4',
      items: [],
    },
  })

  const { fields, append, remove } = useFieldArray({ control, name: 'items' })
  const watchItems = watch('items') || []
  const discount = watch('discount') || 0
  const tax = watch('tax') || 0
  const paid = watch('paid') || 0

  const subTotal = watchItems.reduce((s, i) => s + (Number(i.sellingPrice) * Number(i.quantity || 1) || 0), 0)
  const grandTotal = subTotal - discount + tax
  const remaining = grandTotal - paid

  const filteredItems = (jewelryItems as any[]).filter(j =>
    j.sku.toLowerCase().includes(itemSearch.toLowerCase()) ||
    j.barcode.toLowerCase().includes(itemSearch.toLowerCase()) ||
    j.category?.name?.toLowerCase().includes(itemSearch.toLowerCase())
  )

  const addItem = (item: any) => {
    append({
      jewelryItemId: item.id,
      quantity: 1,
      goldRate: 0,
      makingCharges: item.makingCharges,
      stoneCharges: 0,
      sellingPrice: item.sellingPrice,
    })
    setItemSearch('')
  }

  const saveMutation = useMutation({
    mutationFn: async (data: FormData) => {
      const grandTotalCalc = data.items.reduce((s, i) => s + i.sellingPrice * i.quantity, 0) - (data.discount || 0) + (data.tax || 0)
      const remainingCalc = grandTotalCalc - (data.paid || 0)
      const count = await dbQuery<number>('sale', 'count', {})
      const invoiceNumber = generateReceiptNumber('INV', count)
      const today = todayStr()

      // 1. Create sale with items
      const sale = await dbQuery('sale', 'create', {
        data: {
          invoiceNumber,
          date: data.date,
          customerId: data.customerId ? Number(data.customerId) : null,
          discount: data.discount || 0,
          tax: data.tax || 0,
          grandTotal: grandTotalCalc,
          paid: data.paid || 0,
          remaining: remainingCalc,
          paymentMethod: data.paymentMethod,
          printType: data.printType,
          notes: data.notes,
          items: {
            create: data.items.map(item => {
              const jItem = (jewelryItems as any[]).find(j => j.id === Number(item.jewelryItemId))
              return {
                jewelryItemId: Number(item.jewelryItemId),
                quantity: item.quantity,
                grossWeight: jItem?.grossWeight || 0,
                goldRate: item.goldRate || 0,
                makingCharges: item.makingCharges || 0,
                stoneCharges: item.stoneCharges || 0,
                sellingPrice: item.sellingPrice,
                profit: item.sellingPrice - (jItem?.purchaseCost || 0),
              }
            }),
          },
        },
      })

      // 2. Decrease inventory for each item
      for (const item of data.items) {
        const jItem = (jewelryItems as any[]).find(j => j.id === Number(item.jewelryItemId))
        if (jItem) {
          await dbQuery('jewelryItem', 'update', {
            where: { id: Number(item.jewelryItemId) },
            data: { quantity: Math.max(0, jItem.quantity - item.quantity) },
          })
        }
      }

      // 3. Cash / bank book entry based on payment method
      const isCash = (data.paymentMethod || '').toLowerCase().includes('cash')
      if (isCash) {
        const lastCash = await dbQuery<any>('cashTransaction', 'findFirst', { orderBy: { id: 'desc' } })
        const prevBal = lastCash?.balance ?? 0
        await dbQuery('cashTransaction', 'create', {
          data: {
            date: today, type: 'in', amount: data.paid || 0,
            description: `Sale – ${invoiceNumber}`,
            reference: invoiceNumber,
            sourceType: 'sale', sourceId: (sale as any).id,
            balance: prevBal + (data.paid || 0),
          },
        })
      } else {
        // Non-cash (bank transfer, JazzCash, card, etc.) → bank book
        const lastBank = await dbQuery<any>('bankTransaction', 'findFirst', { orderBy: { id: 'desc' } })
        const prevBal = lastBank?.balance ?? 0
        await dbQuery('bankTransaction', 'create', {
          data: {
            date: today, type: 'deposit', amount: data.paid || 0,
            description: `Sale – ${invoiceNumber}`,
            reference: invoiceNumber,
            bankName: data.paymentMethod,
            sourceType: 'sale', sourceId: (sale as any).id,
            balance: prevBal + (data.paid || 0),
          },
        })
      }

      // 4. Ledger + customer balance update
      if (data.customerId) {
        const custId = Number(data.customerId)
        const lastLedger = await dbQuery<any>('ledgerEntry', 'findFirst', {
          where: { customerId: custId }, orderBy: { id: 'desc' }
        })
        const prevBalance = lastLedger?.balance ?? 0
        await dbQuery('ledgerEntry', 'create', {
          data: {
            date: today, entityType: 'customer', customerId: custId,
            type: 'debit', amount: grandTotalCalc,
            description: `Sale – ${invoiceNumber}`,
            reference: invoiceNumber,
            balance: prevBalance + remainingCalc,
          },
        })
        // Keep customer.balance in sync (positive = customer owes us)
        if (remainingCalc !== 0) {
          const cust = await dbQuery<any>('customer', 'findFirst', { where: { id: custId } })
          await dbQuery('customer', 'update', {
            where: { id: custId },
            data: { balance: (cust?.balance ?? 0) + remainingCalc },
          })
        }
      }

      await createAuditLog({ userId: user?.id, userName: user?.fullName || '', action: 'create', module: 'Sale', recordId: (sale as any).id })

      // Load full sale for printing
      return dbQuery('sale', 'findFirst', {
        where: { id: (sale as any).id },
        include: { customer: true, items: { include: { jewelryItem: { include: { category: true } } } } },
      })
    },
    onSuccess: (result) => {
      toast.success(`Sale saved: ${(result as any).invoiceNumber}`)
      qc.invalidateQueries({ queryKey: ['cashTransactions'] })
      qc.invalidateQueries({ queryKey: ['bankTransactions'] })
      qc.invalidateQueries({ queryKey: ['customers'] })
      if (printAfterSave) printSalesInvoice(result)
      onSaved()
    },
    onError: (e: any) => toast.error('Error: ' + e.message),
  })

  return (
    <Modal isOpen onClose={onClose} title="New Sale" size="full"
      footer={<>
        <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 mr-auto cursor-pointer">
          <input type="checkbox" checked={printAfterSave} onChange={e => setPrintAfterSave(e.target.checked)} />
          Print after save
        </label>
        <Button variant="outline" onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit(d => saveMutation.mutate(d))} loading={saveMutation.isPending}>Save Sale</Button>
      </>}
    >
      <div className="space-y-5">
        <div className="grid grid-cols-4 gap-3">
          <Select label="Customer" placeholder="Walk-in Customer"
            options={customers.map((c: any) => ({ value: c.id, label: `${c.name} (${c.code})` }))}
            {...register('customerId')}
          />
          <Input label="Date" type="date" {...register('date')} />
          <Select label="Payment" placeholder="Select method" required
            options={paymentMethods.map((m: any) => ({ value: m.name, label: m.name }))}
            error={errors.paymentMethod?.message} {...register('paymentMethod')}
          />
          <Select label="Print Type"
            options={[{ value: 'a4', label: 'A4' }, { value: 'thermal', label: 'Thermal (80mm)' }]}
            {...register('printType')}
          />
        </div>

        {/* Item search */}
        <div>
          <div className="relative mb-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              value={itemSearch}
              onChange={e => setItemSearch(e.target.value)}
              placeholder="Search jewelry by SKU, barcode, or category…"
              className="w-full pl-9 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-gold-500 focus:outline-none"
            />
          </div>
          {itemSearch && (
            <div className="border border-gray-200 dark:border-gray-700 rounded-lg max-h-40 overflow-y-auto bg-white dark:bg-gray-800 shadow-lg z-10">
              {filteredItems.slice(0, 10).map((item: any) => (
                <button key={item.id} onClick={() => addItem(item)}
                  className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-gray-50 dark:hover:bg-gray-700 text-sm text-left border-b border-gray-100 dark:border-gray-700 last:border-0">
                  <span className="font-medium">{item.sku} – {item.category?.name} ({item.purity?.name})</span>
                  <span className="text-gray-500">Qty: {item.quantity} | {formatCurrency(item.sellingPrice)}</span>
                </button>
              ))}
              {filteredItems.length === 0 && (
                <div className="px-4 py-3 text-sm text-gray-400">No items found</div>
              )}
            </div>
          )}
        </div>

        {/* Sale items */}
        {fields.length > 0 && (
          <div className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
            <div className="bg-gray-50 dark:bg-gray-900/50 px-4 py-2 grid grid-cols-7 gap-2 text-xs font-medium text-gray-500">
              <span className="col-span-2">Item</span>
              <span>Qty</span>
              <span>Making</span>
              <span>Stone</span>
              <span>Unit Price</span>
              <span></span>
            </div>
            {fields.map((field, idx) => {
              const jItem = (jewelryItems as any[]).find(j => j.id === Number(watchItems[idx]?.jewelryItemId))
              return (
                <div key={field.id} className="px-4 py-2.5 grid grid-cols-7 gap-2 items-center border-t border-gray-200 dark:border-gray-700">
                  <div className="col-span-2 text-sm font-medium">{jItem?.sku || '-'} {jItem?.category?.name}</div>
                  <Input type="number" min={1} max={jItem?.quantity || 99} {...register(`items.${idx}.quantity`)} />
                  <Input type="number" step="0.01" {...register(`items.${idx}.makingCharges`)} />
                  <Input type="number" step="0.01" {...register(`items.${idx}.stoneCharges`)} />
                  <Input type="number" step="0.01" {...register(`items.${idx}.sellingPrice`)} />
                  <Button size="sm" variant="ghost" icon={<Trash2 className="h-3.5 w-3.5" />}
                    onClick={() => remove(idx)} className="text-red-500" />
                </div>
              )
            })}
          </div>
        )}

        {fields.length === 0 && (
          <div className="text-center py-8 text-gray-400 text-sm border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl">
            Search and add jewelry items above
          </div>
        )}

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
            <div className="flex justify-between font-bold border-t pt-2">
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

        <Textarea label="Notes" {...register('notes')} />
      </div>
    </Modal>
  )
}
