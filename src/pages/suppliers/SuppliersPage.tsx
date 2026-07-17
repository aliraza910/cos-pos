import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Pencil, Trash2, Eye } from 'lucide-react'
import { dbQuery } from '../../lib/db'
import { Button } from '../../components/ui/Button'
import { Modal } from '../../components/ui/Modal'
import { Input } from '../../components/ui/Input'
import { Table } from '../../components/ui/Table'
import { Badge } from '../../components/ui/Badge'
import { ConfirmDialog } from '../../components/ui/ConfirmDialog'
import { SupplierDetailModal } from './SupplierDetailModal'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { formatCurrency } from '../../lib/utils'
import type { Supplier } from '../../types'

const schema = z.object({
  name:    z.string().min(1, 'Name is required'),
  phone:   z.string().optional(),
  address: z.string().optional(),
  company: z.string().optional(),
})
type FormData = z.infer<typeof schema>

export function SuppliersPage() {
  const qc = useQueryClient()
  const [modalOpen, setModalOpen] = useState(false)
  const [detailId, setDetailId] = useState<number | null>(null)
  const [editing, setEditing] = useState<Supplier | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Supplier | null>(null)

  const { data = [], isLoading } = useQuery<Supplier[]>({
    queryKey: ['suppliers'],
    queryFn: () => dbQuery('supplier', 'findMany', { orderBy: { name: 'asc' } }),
  })

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const invalidate = () => qc.invalidateQueries({ queryKey: ['suppliers'] })

  const saveMutation = useMutation({
    mutationFn: async (d: FormData) => {
      if (editing) return dbQuery('supplier', 'update', { where: { id: editing.id }, data: d })
      const count = await dbQuery<number>('supplier', 'count', {})
      return dbQuery('supplier', 'create', { data: { ...d, code: `SUPP${String(count + 1).padStart(5, '0')}` } })
    },
    onSuccess: () => { toast.success(editing ? 'Supplier updated' : 'Supplier added'); invalidate(); closeModal() },
    onError: (e: any) => toast.error(e.message),
  })

  const deleteMutation = useMutation({
    mutationFn: (id: number) => dbQuery('supplier', 'delete', { where: { id } }),
    onSuccess: () => { toast.success('Supplier deleted'); invalidate(); setDeleteTarget(null) },
    onError: () => toast.error('Cannot delete: supplier has linked records'),
  })

  const openAdd = () => { reset({}); setEditing(null); setModalOpen(true) }
  const openEdit = (s: Supplier) => {
    reset({ name: s.name, phone: s.phone || '', address: s.address || '', company: s.company || '' })
    setEditing(s); setModalOpen(true)
  }
  const closeModal = () => { setModalOpen(false); setEditing(null) }

  const columns = [
    { key: 'code',    label: 'Code',    sortable: true },
    { key: 'name',    label: 'Name',    sortable: true },
    { key: 'company', label: 'Company', render: (v: string) => v || '-' },
    { key: 'phone',   label: 'Phone',   render: (v: string) => v || '-' },
    { key: 'balance', label: 'Due',     sortable: true, align: 'right' as const,
      render: (v: number) => <span className={v > 0 ? 'text-red-600 font-medium' : ''}>{formatCurrency(v)}</span>
    },
    { key: 'isActive', label: 'Status',
      render: (v: boolean) => <Badge variant={v ? 'success' : 'default'}>{v ? 'Active' : 'Inactive'}</Badge>
    },
  ]

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">Suppliers</h1>
        <Button icon={<Plus className="h-4 w-4" />} onClick={openAdd}>Add Supplier</Button>
      </div>

      <Table columns={columns} data={data} loading={isLoading} emptyMessage="No suppliers yet."
        onRowClick={(row) => setDetailId(row.id)}
        actions={(row) => (
          <div className="flex gap-1 justify-end">
            <Button size="sm" variant="ghost" icon={<Eye className="h-3.5 w-3.5" />} onClick={() => setDetailId(row.id)} />
            <Button size="sm" variant="ghost" icon={<Pencil className="h-3.5 w-3.5" />} onClick={() => openEdit(row)} />
            <Button size="sm" variant="ghost" icon={<Trash2 className="h-3.5 w-3.5" />} onClick={() => setDeleteTarget(row)} className="text-red-500" />
          </div>
        )}
      />

      <Modal isOpen={modalOpen} onClose={closeModal} title={editing ? 'Edit Supplier' : 'Add Supplier'} size="lg"
        footer={<><Button variant="outline" onClick={closeModal}>Cancel</Button><Button onClick={handleSubmit(d => saveMutation.mutate(d))} loading={saveMutation.isPending}>{editing ? 'Update' : 'Save'}</Button></>}
      >
        <div className="grid grid-cols-2 gap-4">
          <Input label="Name" placeholder="Supplier name" required error={errors.name?.message} autoFocus {...register('name')} />
          <Input label="Company" placeholder="Company name" {...register('company')} />
          <Input label="Phone" placeholder="+92 300 0000000" {...register('phone')} />
          <Input label="Address" placeholder="Address" {...register('address')} />
        </div>
      </Modal>

      {detailId && <SupplierDetailModal supplierId={detailId} onClose={() => setDetailId(null)} />}

      <ConfirmDialog isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && deleteMutation.mutate(deleteTarget.id)}
        message={`Delete supplier "${deleteTarget?.name}"?`} loading={deleteMutation.isPending} />
    </div>
  )
}
