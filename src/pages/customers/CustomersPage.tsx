import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Pencil, Trash2, Eye, User } from 'lucide-react'
import { dbQuery } from '../../lib/db'
import { Button } from '../../components/ui/Button'
import { Modal } from '../../components/ui/Modal'
import { Input } from '../../components/ui/Input'
import { Textarea } from '../../components/ui/Textarea'
import { Table } from '../../components/ui/Table'
import { Badge } from '../../components/ui/Badge'
import { ConfirmDialog } from '../../components/ui/ConfirmDialog'
import { CustomerDetailModal } from './CustomerDetailModal'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { formatCurrency } from '../../lib/utils'
import type { Customer } from '../../types'

const schema = z.object({
  name:    z.string().min(1, 'Name is required'),
  phone:   z.string().optional(),
  cnic:    z.string().optional(),
  address: z.string().optional(),
  notes:   z.string().optional(),
})
type FormData = z.infer<typeof schema>

export function CustomersPage() {
  const qc = useQueryClient()
  const [modalOpen, setModalOpen] = useState(false)
  const [detailId, setDetailId] = useState<number | null>(null)
  const [editing, setEditing] = useState<Customer | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Customer | null>(null)

  const { data = [], isLoading } = useQuery<Customer[]>({
    queryKey: ['customers'],
    queryFn: () => dbQuery('customer', 'findMany', { orderBy: { name: 'asc' } }),
  })

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const invalidate = () => qc.invalidateQueries({ queryKey: ['customers'] })

  const generateCode = async () => {
    const count = await dbQuery<number>('customer', 'count', {})
    return `CUST${String(count + 1).padStart(5, '0')}`
  }

  const saveMutation = useMutation({
    mutationFn: async (d: FormData) => {
      if (editing) {
        return dbQuery('customer', 'update', { where: { id: editing.id }, data: d })
      } else {
        const code = await generateCode()
        return dbQuery('customer', 'create', { data: { ...d, code } })
      }
    },
    onSuccess: () => { toast.success(editing ? 'Customer updated' : 'Customer added'); invalidate(); closeModal() },
    onError: (e: any) => toast.error(e.message),
  })

  const deleteMutation = useMutation({
    mutationFn: (id: number) => dbQuery('customer', 'delete', { where: { id } }),
    onSuccess: () => { toast.success('Customer deleted'); invalidate(); setDeleteTarget(null) },
    onError: (e: any) => toast.error('Cannot delete: customer has linked records'),
  })

  const openAdd = () => { reset({}); setEditing(null); setModalOpen(true) }
  const openEdit = (c: Customer) => {
    reset({ name: c.name, phone: c.phone || '', cnic: c.cnic || '', address: c.address || '', notes: c.notes || '' })
    setEditing(c); setModalOpen(true)
  }
  const closeModal = () => { setModalOpen(false); setEditing(null) }

  const columns = [
    { key: 'code',    label: 'Code',    sortable: true },
    { key: 'name',    label: 'Name',    sortable: true },
    { key: 'phone',   label: 'Phone',   render: (v: string) => v || '-' },
    { key: 'cnic',    label: 'CNIC',    render: (v: string) => v || '-' },
    { key: 'balance', label: 'Balance', sortable: true, align: 'right' as const,
      render: (v: number) => (
        <span className={v > 0 ? 'text-red-600 font-medium' : v < 0 ? 'text-green-600 font-medium' : ''}>
          {formatCurrency(v)}
        </span>
      )
    },
    { key: 'isActive', label: 'Status',
      render: (v: boolean) => <Badge variant={v ? 'success' : 'default'}>{v ? 'Active' : 'Inactive'}</Badge>
    },
  ]

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">Customers</h1>
        <Button icon={<Plus className="h-4 w-4" />} onClick={openAdd}>Add Customer</Button>
      </div>

      <Table
        columns={columns}
        data={data}
        loading={isLoading}
        emptyMessage="No customers yet."
        onRowClick={(row) => setDetailId(row.id)}
        actions={(row) => (
          <div className="flex gap-1 justify-end">
            <Button size="sm" variant="ghost" icon={<Eye className="h-3.5 w-3.5" />} onClick={() => setDetailId(row.id)} />
            <Button size="sm" variant="ghost" icon={<Pencil className="h-3.5 w-3.5" />} onClick={() => openEdit(row)} />
            <Button size="sm" variant="ghost" icon={<Trash2 className="h-3.5 w-3.5" />} onClick={() => setDeleteTarget(row)} className="text-red-500" />
          </div>
        )}
      />

      {/* Add/Edit Modal */}
      <Modal isOpen={modalOpen} onClose={closeModal} title={editing ? 'Edit Customer' : 'Add Customer'} size="lg"
        footer={<>
          <Button variant="outline" onClick={closeModal}>Cancel</Button>
          <Button onClick={handleSubmit(d => saveMutation.mutate(d))} loading={saveMutation.isPending}>
            {editing ? 'Update' : 'Save'}
          </Button>
        </>}
      >
        <div className="grid grid-cols-2 gap-4">
          <Input label="Full Name" placeholder="Customer name" required error={errors.name?.message} autoFocus {...register('name')} />
          <Input label="Phone" placeholder="+92 300 0000000" {...register('phone')} />
          <Input label="CNIC" placeholder="12345-1234567-1" {...register('cnic')} />
          <div className="col-span-2">
            <Input label="Address" placeholder="Full address" {...register('address')} />
          </div>
          <div className="col-span-2">
            <Textarea label="Notes" placeholder="Any notes…" {...register('notes')} />
          </div>
        </div>
      </Modal>

      {/* Detail Modal */}
      {detailId && (
        <CustomerDetailModal customerId={detailId} onClose={() => setDetailId(null)} />
      )}

      <ConfirmDialog
        isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && deleteMutation.mutate(deleteTarget.id)}
        message={`Delete customer "${deleteTarget?.name}"?`}
        loading={deleteMutation.isPending}
      />
    </div>
  )
}
