import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { dbQuery } from '../../lib/db'
import { Button } from '../../components/ui/Button'
import { Table } from '../../components/ui/Table'
import { Modal } from '../../components/ui/Modal'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { Textarea } from '../../components/ui/Textarea'
import { ConfirmDialog } from '../../components/ui/ConfirmDialog'
import { formatCurrency, formatDate, generateReceiptNumber, todayStr } from '../../lib/utils'
import { createAuditLog } from '../../lib/audit'
import { useAuthStore } from '../../store/authStore'
import toast from 'react-hot-toast'
import type { Expense } from '../../types'

const schema = z.object({
  categoryId:    z.coerce.number().min(1, 'Category required'),
  amount:        z.coerce.number().min(0.01, 'Amount required'),
  paymentMethod: z.string().min(1, 'Required'),
  date:          z.string(),
  notes:         z.string().optional(),
})
type FormData = z.infer<typeof schema>

export function ExpensesPage() {
  const { user } = useAuthStore()
  const qc = useQueryClient()
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Expense | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Expense | null>(null)

  const { data = [], isLoading } = useQuery<Expense[]>({
    queryKey: ['expenses'],
    queryFn: () => dbQuery('expense', 'findMany', {
      include: { category: true },
      orderBy: { date: 'desc' },
    }),
  })

  const { data: expenseCategories = [] } = useQuery({
    queryKey: ['expenseCategories'],
    queryFn: () => dbQuery('expenseCategory', 'findMany', { where: { isActive: true }, orderBy: { name: 'asc' } }),
  })
  const { data: paymentMethods = [] } = useQuery({
    queryKey: ['paymentMethods'],
    queryFn: () => dbQuery('paymentMethod', 'findMany', { where: { isActive: true } }),
  })

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { date: todayStr() },
  })

  const invalidate = () => {
    qc.invalidateQueries({ queryKey: ['expenses'] })
    qc.invalidateQueries({ queryKey: ['dashboard'] })
    qc.invalidateQueries({ queryKey: ['cashTransactions'] })
  }

  const saveMutation = useMutation({
    mutationFn: async (data: FormData) => {
      const today = data.date || todayStr()
      let expense: any

      if (editing) {
        expense = await dbQuery('expense', 'update', { where: { id: editing.id }, data })
      } else {
        const count = await dbQuery<number>('expense', 'count', {})
        const expenseNumber = generateReceiptNumber('EXP', count)
        expense = await dbQuery('expense', 'create', {
          data: { ...data, expenseNumber, categoryId: Number(data.categoryId) },
        })

        // Reduce cash/bank
        const lastCash = await dbQuery<any>('cashTransaction', 'findFirst', { orderBy: { id: 'desc' } })
        const prevBal = lastCash?.balance ?? 0
        await dbQuery('cashTransaction', 'create', {
          data: {
            date: today, type: 'out', amount: data.amount,
            description: `Expense – ${expense.expenseNumber}`,
            reference: expense.expenseNumber,
            sourceType: 'expense', sourceId: expense.id,
            balance: prevBal - data.amount,
          },
        })
      }

      await createAuditLog({ userId: user?.id, userName: user?.fullName || '', action: editing ? 'update' : 'create', module: 'Expense', recordId: expense.id })
      return expense
    },
    onSuccess: () => { toast.success(editing ? 'Expense updated' : 'Expense added'); invalidate(); closeModal() },
    onError: (e: any) => toast.error(e.message),
  })

  const deleteMutation = useMutation({
    mutationFn: (id: number) => dbQuery('expense', 'delete', { where: { id } }),
    onSuccess: () => { toast.success('Expense deleted'); invalidate(); setDeleteTarget(null) },
    onError: (e: any) => toast.error(e.message),
  })

  const openAdd = () => { reset({ date: todayStr() }); setEditing(null); setModalOpen(true) }
  const openEdit = (e: Expense) => {
    reset({ categoryId: e.categoryId, amount: e.amount, paymentMethod: e.paymentMethod, date: e.date, notes: e.notes || '' })
    setEditing(e); setModalOpen(true)
  }
  const closeModal = () => { setModalOpen(false); setEditing(null) }

  const totalToday = data
    .filter(e => e.date === todayStr())
    .reduce((s, e) => s + e.amount, 0)

  const columns = [
    { key: 'expenseNumber', label: 'Expense #', sortable: true },
    { key: 'date', label: 'Date', sortable: true, render: (v: string) => formatDate(v) },
    { key: 'category', label: 'Category', render: (_: any, row: Expense) => row.category?.name || '-' },
    { key: 'amount', label: 'Amount', align: 'right' as const, sortable: true,
      render: (v: number) => <span className="font-medium text-red-600">{formatCurrency(v)}</span>
    },
    { key: 'paymentMethod', label: 'Payment' },
    { key: 'notes', label: 'Notes', render: (v: string) => v || '-' },
  ]

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">Expenses</h1>
          <p className="text-sm text-gray-500">Today: <span className="font-medium text-red-600">{formatCurrency(totalToday)}</span></p>
        </div>
        <Button icon={<Plus className="h-4 w-4" />} onClick={openAdd}>Add Expense</Button>
      </div>

      <Table columns={columns} data={data} loading={isLoading} emptyMessage="No expenses recorded."
        actions={(row) => (
          <div className="flex gap-1 justify-end">
            <Button size="sm" variant="ghost" icon={<Pencil className="h-3.5 w-3.5" />} onClick={() => openEdit(row)} />
            {user?.role === 'admin' && (
              <Button size="sm" variant="ghost" icon={<Trash2 className="h-3.5 w-3.5" />} onClick={() => setDeleteTarget(row)} className="text-red-500" />
            )}
          </div>
        )}
      />

      <Modal isOpen={modalOpen} onClose={closeModal} title={editing ? 'Edit Expense' : 'Add Expense'} size="md"
        footer={<><Button variant="outline" onClick={closeModal}>Cancel</Button><Button onClick={handleSubmit(d => saveMutation.mutate(d))} loading={saveMutation.isPending}>{editing ? 'Update' : 'Save'}</Button></>}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Select label="Category" placeholder="Select category" required
              options={expenseCategories.map((c: any) => ({ value: c.id, label: c.name }))}
              error={errors.categoryId?.message} {...register('categoryId')} />
            <Input label="Amount" type="number" step="0.01" required
              error={errors.amount?.message} {...register('amount')} />
            <Select label="Payment Method" placeholder="Select" required
              options={paymentMethods.map((m: any) => ({ value: m.name, label: m.name }))}
              error={errors.paymentMethod?.message} {...register('paymentMethod')} />
            <Input label="Date" type="date" required {...register('date')} />
          </div>
          <Textarea label="Notes" {...register('notes')} />
        </div>
      </Modal>

      <ConfirmDialog isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && deleteMutation.mutate(deleteTarget.id)}
        message={`Delete expense ${deleteTarget?.expenseNumber}?`}
        loading={deleteMutation.isPending}
      />
    </div>
  )
}
