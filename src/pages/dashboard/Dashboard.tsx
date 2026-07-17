import React from 'react'
import { useQuery } from '@tanstack/react-query'
import {
  ShoppingCart, DollarSign, TrendingDown, TrendingUp, Package,
  AlertTriangle
} from 'lucide-react'
import { StatCard, Card } from '../../components/ui/Card'
import { formatCurrency, todayStr } from '../../lib/utils'
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement,
  PointElement, Title, Tooltip, Legend, ArcElement
} from 'chart.js'
import { Bar } from 'react-chartjs-2'
import { useTabStore } from '../../store/tabStore'
import { Button } from '../../components/ui/Button'

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend, ArcElement)

async function fetchDashboardData() {
  const today = todayStr()
  
  // Today's sales summary
  const todaySalesResult = await window.electronAPI.dbRaw({
    sql: `SELECT COALESCE(SUM(grandTotal), 0) as total, COUNT(*) as count FROM CosmeticSale WHERE date = ?`,
    params: [today]
  })
  const row1 = (todaySalesResult?.data as any[])?.[0]
  const todaySales = Number(row1?.total ?? 0)
  const todayInvoices = Number(row1?.count ?? 0)

  // Latest cash balance
  const cashResult = await window.electronAPI.dbRaw({
    sql: `SELECT balance FROM CashTransaction ORDER BY id DESC LIMIT 1`
  })
  const cashBalance = Number((cashResult?.data as any[])?.[0]?.balance ?? 0)

  // Low stock products
  const lowStockResult = await window.electronAPI.dbRaw({
    sql: `SELECT COUNT(*) as count FROM CosmeticProduct WHERE quantity <= minStock AND isActive = 1`
  })
  const lowStockCount = Number((lowStockResult?.data as any[])?.[0]?.count ?? 0)

  // Top 5 products this month
  const topProductsResult = await window.electronAPI.dbRaw({
    sql: `
      SELECT cp.id, cp.name, cp.brand, SUM(csi.quantity) as totalQty
      FROM CosmeticSaleItem csi
      JOIN CosmeticProduct cp ON csi.productId = cp.id
      JOIN CosmeticSale cs ON csi.saleId = cs.id
      WHERE cs.date >= date('now', '-30 days')
      GROUP BY cp.id
      ORDER BY totalQty DESC
      LIMIT 5
    `
  })
  const topProducts = ((topProductsResult?.data as any[]) ?? []).map((p: any) => ({
    ...p,
    totalQty: Number(p.totalQty ?? 0)
  }))

  return {
    todaySales,
    todayInvoices,
    cashBalance,
    lowStockCount,
    topProducts,
  }
}

async function fetchWeeklySales() {
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    return d.toISOString().split('T')[0]
  })

  const dayLabels = days.map(d => {
    const [, m, day] = d.split('-')
    return `${day}/${m}`
  })

  const results = await Promise.all(
    days.map(day =>
      window.electronAPI.dbRaw({
        sql: `SELECT COALESCE(SUM(grandTotal), 0) as total FROM CosmeticSale WHERE date = ?`,
        params: [day]
      })
    )
  )

  const salesData = results.map(r => Number((r?.data as any[])?.[0]?.total ?? 0))

  return {
    labels: dayLabels,
    sales: salesData,
  }
}

export function Dashboard() {
  const { openTab } = useTabStore()

  const { data: stats, isLoading } = useQuery({
    queryKey: ['dashboard', todayStr()],
    queryFn: fetchDashboardData,
    refetchInterval: 30000,
  })

  const { data: weekly } = useQuery({
    queryKey: ['weeklySales'],
    queryFn: fetchWeeklySales,
    refetchInterval: 60000,
  })

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { beginAtZero: true, grid: { color: 'rgba(156,163,175,0.2)' } },
      x: { grid: { display: false } },
    },
  }

  return (
    <div className="p-6 space-y-6">
      {/* Quick Actions */}
      <div className="flex items-center gap-3 flex-wrap">
        <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100 mr-4">Dashboard</h1>
        {[
          { label: 'New Sale', id: 'pos', icon: <ShoppingCart className="h-4 w-4" /> },
          { label: 'Products', id: 'products', icon: <Package className="h-4 w-4" /> },
          { label: 'Customers', id: 'customers', icon: <DollarSign className="h-4 w-4" /> },
          { label: 'Stock Receiving', id: 'supplier-purchase', icon: <TrendingUp className="h-4 w-4" /> },
          { label: 'Add Expense', id: 'expenses', icon: <TrendingDown className="h-4 w-4" /> },
        ].map(a => (
          <Button
            key={a.id}
            size="sm"
            variant="outline"
            icon={a.icon}
            onClick={() => openTab({ id: a.id, label: a.label.replace('New ', '').replace('Add ', ''), path: `/${a.id}` })}
          >
            {a.label}
          </Button>
        ))}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          label="Today's Sales"
          value={isLoading ? '...' : formatCurrency(stats?.todaySales ?? 0)}
          icon={<ShoppingCart className="h-5 w-5" />}
          color="green"
        />
        <StatCard
          label="Invoices Today"
          value={isLoading ? '...' : String(stats?.todayInvoices ?? 0)}
          icon={<Package className="h-5 w-5" />}
          color="blue"
        />
        <StatCard
          label="Cash Balance"
          value={isLoading ? '...' : formatCurrency(stats?.cashBalance ?? 0)}
          icon={<DollarSign className="h-5 w-5" />}
          color="green"
        />
        <StatCard
          label="Low Stock Items"
          value={isLoading ? '...' : String(stats?.lowStockCount ?? 0)}
          icon={<AlertTriangle className="h-5 w-5" />}
          color={stats?.lowStockCount! > 0 ? 'red' : 'gray'}
        />
      </div>

      {/* Charts + Low Stock */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Sales Chart */}
        <Card title="Last 7 Days Sales" className="lg:col-span-2">
          <div className="h-56">
            {weekly ? (
              <Bar
                key="weekly-sales-chart"
                data={{
                  labels: weekly.labels,
                  datasets: [{
                    data: weekly.sales,
                    backgroundColor: 'rgba(59, 130, 246, 0.7)',
                    borderColor: '#3b82f6',
                    borderWidth: 1,
                    borderRadius: 6,
                  }]
                }}
                options={chartOptions}
              />
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400">Loading chart...</div>
            )}
          </div>
        </Card>

        {/* Top Products */}
        <Card title="Top Products (30 Days)">
          <div className="space-y-2">
            {stats?.topProducts && stats.topProducts.length > 0 ? (
              stats.topProducts.map((p: any, i: number) => (
                <div key={i} className="flex items-center justify-between p-2 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded">
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{p.name}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">{p.brand}</p>
                  </div>
                  <p className="text-sm font-semibold text-blue-600">{p.totalQty} sold</p>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500">No sales data yet</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
