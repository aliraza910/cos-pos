import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus } from 'lucide-react'
import { dbQuery } from '../../lib/db'
import { Button } from '../../components/ui/Button'
import { Table } from '../../components/ui/Table'
import { Modal } from '../../components/ui/Modal'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { Textarea } from '../../components/ui/Textarea'
import { Badge } from '../../components/ui/Badge'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { formatCurrency, formatDate, todayStr } from '../../lib/utils'
import toast from 'react-hot-toast'
import type { CashTransaction } from '../../types'

const schema = z.object({
  type:        z.enum(['in', 'out']),
  amount:      z.coerce.number().min(0.01, 'Required'),
  date:        z.string(),
  description: z.string().min(1, 'Required'),
})
type FormData = z.infer<typeof schema>

export function CashBookPage() {
  const qc = useQueryClient()
  const [modalOpen, setModalOpen] = useState(false)

  const { data = [], isLoading } = useQuery<CashTransaction[]>({
    queryKey: ['cashTransactions'],
    queryFn: () => dbQuery('cashTransaction', 'findMany', { orderBy: { id: 'desc' }, take: 200 }),
  })

  const lastBalance = (data[0] as any)?.balance ?? 0

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { type: 'in', date: todayStr() },
  })

  const saveMutation = useMutation({
    mutationFn: async (data: FormData) => {
      const lastCash = await dbQuery<any>('cashTransaction', 'findFirst', { orderBy: { id: 'desc' } })
      const prevBal = lastCash?.balance ?? 0
      const newBal = data.type === 'in' ? prevBal + data.amount : prevBal - data.amount
      return dbQuery('cashTransaction', 'create', {
        data: { ...data, balance: newBal, sourceType: 'manual' },
      })
    },
    onSuccess: () => {
      toast.success('Entry added')
      qc.invalidateQueries({ queryKey: ['cashTransactions'] })
      setModalOpen(false); reset()
    },
    onError: (e: any) => toast.error(e.message),
  })

  const columns = [
    { key: 'date', label: 'Date', sortable: true, render: (v: string) => formatDate(v) },
    { key: 'description', label: 'Description' },
    { key: 'reference', label: 'Reference', render: (v: string) => v || '-' },
    { key: 'type', label: 'Type', render: (v: string) => (
      <Badge variant={v === 'in' ? 'success' : 'danger'}>{v === 'in' ? 'Cash In' : 'Cash Out'}</Badge>
    )},
    { key: 'amount', label: 'Amount', align: 'right' as const,
      render: (v: number, row: CashTransaction) => (
        <span className={row.type === 'in' ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
          {row.type === 'in' ? '+' : '-'}{formatCurrency(v)}
        </span>
      )
    },
    { key: 'balance', label: 'Balance', align: 'right' as const,
      render: (v: number) => <span className="font-bold">{formatCurrency(v)}</span>
    },
  ]

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">Cash Book</h1>
          <p className="text-sm text-gray-500">Current Balance: <span className="font-bold text-green-600 text-base">{formatCurrency(lastBalance)}</span></p>
        </div>
        <Button icon={<Plus className="h-4 w-4" />} onClick={() => setModalOpen(true)}>Manual Entry</Button>
      </div>

      <Table columns={columns} data={data} loading={isLoading} emptyMessage="No cash transactions." />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Manual Cash Entry" size="sm"
        footer={<><Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button><Button onClick={handleSubmit(d => saveMutation.mutate(d))} loading={saveMutation.isPending}>Save</Button></>}
      >
        <div className="space-y-3">
          <Select label="Type" options={[{ value: 'in', label: 'Cash In' }, { value: 'out', label: 'Cash Out' }]} {...register('type')} />
          <Input label="Amount" type="number" step="0.01" required error={errors.amount?.message} {...register('amount')} />
          <Input label="Date" type="date" {...register('date')} />
          <Input label="Description" placeholder="Reason for entry" required error={errors.description?.message} {...register('description')} />
        </div>
      </Modal>
    </div>
  )
}
