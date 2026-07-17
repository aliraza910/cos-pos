import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { dbQuery } from '../../lib/db'
import { Table } from '../../components/ui/Table'
import { Badge } from '../../components/ui/Badge'
import { formatDate } from '../../lib/utils'
import type { AuditLog } from '../../types'

const actionVariant = (action: string) => {
  const map: Record<string, 'success' | 'danger' | 'info' | 'warning' | 'gold'> = {
    login: 'info', create: 'success', update: 'warning', delete: 'danger', print: 'gold', export: 'gold',
  }
  return map[action] || 'default'
}

export function AuditPage() {
  const { data = [], isLoading } = useQuery<AuditLog[]>({
    queryKey: ['auditLogs'],
    queryFn: () => dbQuery('auditLog', 'findMany', {
      orderBy: { createdAt: 'desc' },
      take: 500,
    }),
    refetchInterval: 30000,
  })

  const columns = [
    { key: 'createdAt', label: 'Time', sortable: true,
      render: (v: string) => new Date(v).toLocaleString()
    },
    { key: 'userName', label: 'User', sortable: true },
    { key: 'action', label: 'Action',
      render: (v: string) => <Badge variant={actionVariant(v) as any}>{v.toUpperCase()}</Badge>
    },
    { key: 'module', label: 'Module', sortable: true },
    { key: 'recordId', label: 'Record ID', render: (v: number) => v || '-' },
    { key: 'oldValues', label: 'Old Values',
      render: (v: string) => v ? (
        <span className="text-xs font-mono text-gray-500 truncate block max-w-xs" title={v}>{v.slice(0, 50)}{v.length > 50 ? '…' : ''}</span>
      ) : '-'
    },
    { key: 'newValues', label: 'New Values',
      render: (v: string) => v ? (
        <span className="text-xs font-mono text-gray-500 truncate block max-w-xs" title={v}>{v.slice(0, 50)}{v.length > 50 ? '…' : ''}</span>
      ) : '-'
    },
  ]

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">Audit Log</h1>
        <p className="text-sm text-gray-500">Last 500 entries</p>
      </div>
      <Table columns={columns} data={data} loading={isLoading} emptyMessage="No audit entries." pageSize={20} />
    </div>
  )
}
