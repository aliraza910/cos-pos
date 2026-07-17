import React, { useState } from 'react'
import { Search, User, Truck, ShoppingCart, Package, FileText } from 'lucide-react'
import { dbQuery } from '../lib/db'
import { formatCurrency, formatDate } from '../lib/utils'
import { useTabStore } from '../store/tabStore'

interface SearchResult {
  type: 'customer' | 'supplier' | 'sale' | 'goldPurchase' | 'order' | 'jewelry'
  id: number
  title: string
  subtitle: string
  meta?: string
}

const TYPE_ICON: Record<string, React.ReactNode> = {
  customer:     <User className="h-4 w-4 text-blue-600" />,
  supplier:     <Truck className="h-4 w-4 text-purple-600" />,
  sale:         <ShoppingCart className="h-4 w-4 text-green-600" />,
  goldPurchase: <FileText className="h-4 w-4 text-gold-600" />,
  order:        <FileText className="h-4 w-4 text-yellow-600" />,
  jewelry:      <Package className="h-4 w-4 text-gray-600" />,
}

export function SearchPage() {
  const { openTab } = useTabStore()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)

  const handleSearch = async () => {
    if (!query.trim()) return
    setLoading(true)
    try {
      const q = query.trim()
      const results: SearchResult[] = []

      const [customers, suppliers, sales, goldPurchases, orders, jewelry] = await Promise.all([
        dbQuery('customer', 'findMany', {
          where: { OR: [{ name: { contains: q } }, { phone: { contains: q } }, { cnic: { contains: q } }, { code: { contains: q } }] },
          take: 5,
        }),
        dbQuery('supplier', 'findMany', {
          where: { OR: [{ name: { contains: q } }, { phone: { contains: q } }, { code: { contains: q } }] },
          take: 5,
        }),
        dbQuery('sale', 'findMany', {
          where: { OR: [{ invoiceNumber: { contains: q } }] },
          include: { customer: true }, take: 5,
        }),
        dbQuery('goldPurchase', 'findMany', {
          where: { OR: [{ receiptNumber: { contains: q } }, { walkinPhone: { contains: q } }, { walkinCnic: { contains: q } }, { walkinName: { contains: q } }] },
          take: 5,
        }),
        dbQuery('customerOrder', 'findMany', {
          where: { OR: [{ orderNumber: { contains: q } }] },
          include: { customer: true }, take: 5,
        }),
        dbQuery('jewelryItem', 'findMany', {
          where: { OR: [{ sku: { contains: q } }, { barcode: { contains: q } }] },
          include: { category: true }, take: 5,
        }),
      ])

      ;(customers as any[]).forEach(c => results.push({ type: 'customer', id: c.id, title: c.name, subtitle: `Code: ${c.code}`, meta: c.phone || '' }))
      ;(suppliers as any[]).forEach(s => results.push({ type: 'supplier', id: s.id, title: s.name, subtitle: `Code: ${s.code}`, meta: s.phone || '' }))
      ;(sales as any[]).forEach(s => results.push({ type: 'sale', id: s.id, title: s.invoiceNumber, subtitle: s.customer?.name || 'Walk-in', meta: formatCurrency(s.grandTotal) }))
      ;(goldPurchases as any[]).forEach(g => results.push({ type: 'goldPurchase', id: g.id, title: g.receiptNumber, subtitle: g.walkinName || 'Customer', meta: formatCurrency(g.totalValue) }))
      ;(orders as any[]).forEach(o => results.push({ type: 'order', id: o.id, title: o.orderNumber, subtitle: o.customer?.name || '-', meta: o.status }))
      ;(jewelry as any[]).forEach(j => results.push({ type: 'jewelry', id: j.id, title: j.sku, subtitle: j.category?.name || '-', meta: formatCurrency(j.sellingPrice) }))

      setResults(results)
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch()
  }

  const handleResultClick = (r: SearchResult) => {
    const map: Record<string, string> = {
      customer: 'customers', supplier: 'suppliers', sale: 'sales',
      goldPurchase: 'gold-purchase', order: 'orders', jewelry: 'inventory',
    }
    const tabId = map[r.type]
    if (tabId) openTab({ id: tabId, label: tabId.replace('-', ' ').replace(/\b\w/g, c => c.toUpperCase()), path: `/${tabId}` })
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6">Global Search</h1>

      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search by invoice #, customer name, phone, CNIC, SKU, barcode…"
          autoFocus
          className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-gold-500 focus:outline-none shadow-sm"
        />
        <button
          onClick={handleSearch}
          className="absolute right-3 top-1/2 -translate-y-1/2 px-4 py-1.5 bg-gold-600 text-white rounded-lg text-sm font-medium hover:bg-gold-700"
        >
          Search
        </button>
      </div>

      {loading && (
        <div className="text-center py-8 text-gray-400">Searching…</div>
      )}

      {!loading && results.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm text-gray-500 mb-3">{results.length} result{results.length !== 1 ? 's' : ''} found</p>
          {results.map((r, i) => (
            <button key={i} onClick={() => handleResultClick(r)}
              className="w-full flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-gold-400 hover:shadow-sm transition-all text-left">
              <div className="w-9 h-9 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center shrink-0">
                {TYPE_ICON[r.type]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 dark:text-gray-100 truncate">{r.title}</p>
                <p className="text-sm text-gray-500 truncate">{r.subtitle}</p>
              </div>
              {r.meta && <span className="text-sm text-gray-400 shrink-0">{r.meta}</span>}
              <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-500 capitalize shrink-0">
                {r.type.replace(/([A-Z])/g, ' $1').trim()}
              </span>
            </button>
          ))}
        </div>
      )}

      {!loading && query && results.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          No results found for "{query}"
        </div>
      )}

      {!query && (
        <div className="text-center py-12 text-gray-400 space-y-2">
          <Search className="h-10 w-10 mx-auto opacity-30" />
          <p>Enter a search term and press Enter</p>
          <p className="text-xs">Searches: Customers, Suppliers, Invoices, Orders, SKUs, CNIC, Phone</p>
        </div>
      )}
    </div>
  )
}
