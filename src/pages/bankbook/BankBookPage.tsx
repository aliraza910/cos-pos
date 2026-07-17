import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus } from 'lucide-react'
import { dbQuery } from '../../lib/db'
import { Button } from '../../components/ui/Button'
import { Table } from '../../components/ui/Table'
import { Modal } from '../../components/ui/Modal'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { Badge } from '../../components/ui/Badge'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { formatCurrency, formatDate, todayStr } from '../../lib/utils'
import toast from 'react-hot-toast'
import type { BankTransaction } from '../../types'

const schema = z.object({
  type:        z.enum(['deposit', 'withdrawal', 'transfer']),
  amount:      z.coerce.number().min(0.01, 'Required'),
  date:        z.string(),
  description: z.string().min(1, 'Required'),
  bankName:    z.string().optional(),
  reference:   z.string().optional(),
})
type FormData = z.infer<typeof schema>

export function BankBookPage() {
  const qc = useQueryClient()
  const [modalOpen, setModalOpen] = useState(false)

  const { data = [], isLoading } = useQuery<BankTransaction[]>({
    queryKey: ['bankTransactions'],
    queryFn: () => dbQuery('bankTransaction', 'findMany', { orderBy: { id: 'desc' }, take: 200 }),
  })

  const lastBalance = (data[0] as any)?.balance ?? 0

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { type: 'deposit', date: todayStr() },
  })

  const saveMutation = useMutation({
    mutationFn: async (data: FormData) => {
      const lastTx = await dbQuery<any>('bankTransaction', 'findFirst', { orderBy: { id: 'desc' } })
      const prevBal = lastTx?.balance ?? 0
      const newBal = data.type === 'deposit' ? prevBal + data.amount : prevBal - data.amount
      return dbQuery('bankTransaction', 'create', {
        data: { ...data, balance: newBal, sourceType: 'manual' },
      })
    },
    onSuccess: () => {
      toast.success('Entry added')
      qc.invalidateQueries({ queryKey: ['bankTransactions'] })
      setModalOpen(false); reset()
    },
    onError: (e: any) => toast.error(e.message),
  })

  const typeVariant = (t: string) => t === 'deposit' ? 'success' : t === 'withdrawal' ? 'danger' : 'info'

  const columns = [
    { key: 'date', label: 'Date', render: (v: string) => formatDate(v) },
    { key: 'description', label: 'Description' },
    { key: 'bankName', label: 'Bank', render: (v: string) => v || '-' },
    { key: 'reference', label: 'Reference', render: (v: string) => v || '-' },
    { key: 'type', label: 'Type', render: (v: string) => <Badge variant={typeVariant(v) as any}>{v}</Badge> },
    { key: 'amount', label: 'Amount', align: 'right' as const,
      render: (v: number, row: BankTransaction) => (
        <span className={row.type === 'deposit' ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
          {row.type === 'deposit' ? '+' : '-'}{formatCurrency(v)}
        </span>
      )
    },
    { key: 'balance', label: 'Balance', align: 'right' as const, render: (v: number) => <span className="font-bold">{formatCurrency(v)}</span> },
  ]

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">Bank Book</h1>
          <p className="text-sm text-gray-500">Current Balance: <span className="font-bold text-blue-600 text-base">{formatCurrency(lastBalance)}</span></p>
        </div>
        <Button icon={<Plus className="h-4 w-4" />} onClick={() => setModalOpen(true)}>Add Entry</Button>
      </div>

      <Table columns={columns} data={data} loading={isLoading} emptyMessage="No bank transactions." />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Bank Entry" size="sm"
        footer={<><Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button><Button onClick={handleSubmit(d => saveMutation.mutate(d))} loading={saveMutation.isPending}>Save</Button></>}
      >
        <div className="space-y-3">
          <Select label="Type" options={[{ value: 'deposit', label: 'Deposit' }, { value: 'withdrawal', label: 'Withdrawal' }, { value: 'transfer', label: 'Transfer' }]} {...register('type')} />
          <Input label="Amount" type="number" step="0.01" required error={errors.amount?.message} {...register('amount')} />
          <Input label="Bank Name" placeholder="e.g. HBL, UBL" {...register('bankName')} />
          <Input label="Reference" placeholder="Cheque/TXN #" {...register('reference')} />
          <Input label="Date" type="date" {...register('date')} />
          <Input label="Description" required error={errors.description?.message} {...register('description')} />
        </div>
      </Modal>
    </div>
  )
}
