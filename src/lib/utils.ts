import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format, parseISO } from 'date-fns'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(value: number, currency = 'PKR'): string {
  return new Intl.NumberFormat('en-PK', {
    style: 'decimal',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value) + ` ${currency}`
}

export function formatWeight(value: number): string {
  return value.toFixed(3) + ' g'
}

export function formatDate(dateStr: string): string {
  try {
    return format(parseISO(dateStr), 'dd/MM/yyyy')
  } catch {
    return dateStr
  }
}

export function formatDateTime(dateStr: string): string {
  try {
    return format(parseISO(dateStr), 'dd/MM/yyyy HH:mm')
  } catch {
    return dateStr
  }
}

export function todayStr(): string {
  return new Date().toISOString().split('T')[0]
}

export function generateReceiptNumber(prefix: string, count: number): string {
  const date = new Date()
  const yy = String(date.getFullYear()).slice(-2)
  const mm = String(date.getMonth() + 1).padStart(2, '0')
  return `${prefix}${yy}${mm}${String(count + 1).padStart(5, '0')}`
}

export function calcNetWeight(gross: number, stone: number): number {
  return Math.max(0, gross - stone)
}

export function calcGoldValue(netWeight: number, goldRate: number, deduction = 0): number {
  return netWeight * goldRate * (1 - deduction / 100)
}

export function statusColor(status: string): string {
  const map: Record<string, string> = {
    pending:       'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
    manufacturing: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
    ready:         'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
    delivered:     'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
    cancelled:     'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
    working:       'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
    completed:     'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
    available:     'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
    used:          'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400',
    sold:          'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
  }
  return map[status] || 'bg-gray-100 text-gray-800'
}
