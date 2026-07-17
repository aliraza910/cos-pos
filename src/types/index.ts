// ─── User & Auth ──────────────────────────────────────────────────────────────
export type UserRole = 'admin' | 'manager' | 'cashier'

export interface User {
  id: number
  username: string
  fullName: string
  role: UserRole
  isActive: boolean
  createdAt: string
  updatedAt: string
}

// ─── Masters ──────────────────────────────────────────────────────────────────
export interface Category {
  id: number
  name: string
  isActive: boolean
  createdAt: string
}

export interface Purity {
  id: number
  name: string
  percentage: number
  isActive: boolean
  createdAt: string
}

export interface PaymentMethod {
  id: number
  name: string
  isActive: boolean
  createdAt: string
}

export interface ExpenseCategory {
  id: number
  name: string
  isActive: boolean
  createdAt: string
}

// ─── Customer & Supplier ──────────────────────────────────────────────────────
export interface Customer {
  id: number
  code: string
  name: string
  phone?: string
  cnic?: string
  address?: string
  notes?: string
  balance: number
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface Supplier {
  id: number
  code: string
  name: string
  phone?: string
  address?: string
  company?: string
  balance: number
  isActive: boolean
  createdAt: string
  updatedAt: string
}

// ─── Gold Rate ────────────────────────────────────────────────────────────────
export interface DailyGoldRate {
  id: number
  date: string
  purityId: number
  ratePerGram: number
  createdAt: string
  purity?: Purity
}

// ─── Cosmetic Types ───────────────────────────────────────────────────────────

export interface CosmeticCategory {
  id: number
  name: string
  isActive: boolean
  createdAt: string
}

export interface CosmeticProduct {
  id: number
  sku: string
  barcode?: string
  name: string
  brand?: string
  unit?: string
  categoryId: number
  costPrice: number
  sellingPrice: number
  quantity: number
  minStock: number
  isActive: boolean
  createdAt: string
  updatedAt: string
  category?: CosmeticCategory
}

export interface CosmeticSale {
  id: number
  invoiceNumber: string
  date: string
  customerId?: number
  discount: number
  tax: number
  grandTotal: number
  paid: number
  remaining: number
  paymentMethod: string
  notes?: string
  printType: string
  createdAt: string
  updatedAt: string
  customer?: Customer
  items?: CosmeticSaleItem[]
}

export interface CosmeticSaleItem {
  id: number
  saleId: number
  productId: number
  quantity: number
  unitPrice: number
  discount: number
  lineTotal: number
  product?: CosmeticProduct
}

export interface SupplierPurchase {
  id: number
  invoiceNumber: string
  date: string
  supplierId: number
  discount: number
  tax: number
  grandTotal: number
  paid: number
  remaining: number
  paymentMethod: string
  notes?: string
  createdAt: string
  updatedAt: string
  supplier?: Supplier
  items?: SupplierPurchaseItem[]
}

export interface SupplierPurchaseItem {
  id: number
  purchaseId: number
  productId: number
  quantity: number
  costPrice: number
  lineTotal: number
  product?: CosmeticProduct
}

export interface CartItem {
  productId: number
  name: string
  brand?: string
  quantity: number
  unitPrice: number
  discount: number
  lineTotal: number
}

export interface CheckoutFormData {
  customerId?: number
  paymentMethod: string
  amountPaid: number
  notes?: string
  printType: 'a4' | 'thermal'
}

// ─── Expenses ─────────────────────────────────────────────────────────────────
export interface Expense {
  id: number
  expenseNumber: string
  date: string
  categoryId: number
  amount: number
  paymentMethod: string
  notes?: string
  receiptImageUrl?: string
  createdAt: string
  category?: ExpenseCategory
}

// ─── Cash / Bank ──────────────────────────────────────────────────────────────
export interface CashTransaction {
  id: number
  date: string
  type: 'in' | 'out'
  amount: number
  description: string
  reference?: string
  sourceType: string
  sourceId?: number
  balance: number
  createdAt: string
}

export interface BankTransaction {
  id: number
  date: string
  type: 'deposit' | 'withdrawal' | 'transfer'
  amount: number
  description: string
  reference?: string
  bankName?: string
  sourceType: string
  sourceId?: number
  balance: number
  createdAt: string
}

// ─── Ledger ───────────────────────────────────────────────────────────────────
export interface LedgerEntry {
  id: number
  date: string
  entityType: string
  customerId?: number
  supplierId?: number
  type: 'debit' | 'credit'
  amount: number
  description: string
  reference?: string
  balance: number
  createdAt: string
}

// ─── Audit Log ────────────────────────────────────────────────────────────────
export interface AuditLog {
  id: number
  userId?: number
  userName: string
  action: string
  module: string
  recordId?: number
  oldValues?: string
  newValues?: string
  createdAt: string
  user?: User
}

// ─── Settings ─────────────────────────────────────────────────────────────────
export interface Setting {
  id: number
  key: string
  value: string
  updatedAt: string
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
export interface DashboardStats {
  todaySales: number
  todayPurchases: number
  todayGoldBought: number
  todayExpenses: number
  todayIncome: number
  todayProfit: number
  cashBalance: number
  bankBalance: number
  totalGoldWeight: number
  totalJewelryItems: number
  lowStockCount: number
  outOfStockCount: number
  pendingOrders: number
  pendingRepairs: number
  pendingPayments: number
  supplierDues: number
}

// ─── Tab System ───────────────────────────────────────────────────────────────
export interface AppTab {
  id: string
  label: string
  icon: string
  path: string
  closeable: boolean
}
