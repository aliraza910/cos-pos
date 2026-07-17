import React from 'react'
import { cn } from '../../lib/utils'

interface CardProps {
  children: React.ReactNode
  className?: string
  title?: string
  actions?: React.ReactNode
  noPadding?: boolean
}

export function Card({ children, className, title, actions, noPadding }: CardProps) {
  return (
    <div className={cn(
      'rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm',
      className
    )}>
      {(title || actions) && (
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          {title && <h3 className="font-semibold text-gray-900 dark:text-gray-100">{title}</h3>}
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      )}
      <div className={cn(!noPadding && 'p-6')}>{children}</div>
    </div>
  )
}

interface StatCardProps {
  label: string
  value: string | number
  icon?: React.ReactNode
  trend?: { value: number; positive: boolean }
  color?: string
  className?: string
}

export function StatCard({ label, value, icon, trend, color = 'gold', className }: StatCardProps) {
  const colorMap: Record<string, string> = {
    gold:   'bg-gold-50 dark:bg-gold-900/20 border-gold-200 dark:border-gold-800',
    green:  'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800',
    blue:   'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800',
    red:    'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800',
    purple: 'bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800',
  }
  const iconMap: Record<string, string> = {
    gold:   'bg-gold-100 dark:bg-gold-800/50 text-gold-600 dark:text-gold-400',
    green:  'bg-green-100 dark:bg-green-800/50 text-green-600 dark:text-green-400',
    blue:   'bg-blue-100 dark:bg-blue-800/50 text-blue-600 dark:text-blue-400',
    red:    'bg-red-100 dark:bg-red-800/50 text-red-600 dark:text-red-400',
    purple: 'bg-purple-100 dark:bg-purple-800/50 text-purple-600 dark:text-purple-400',
  }

  return (
    <div className={cn(
      'rounded-xl border p-5 flex items-center gap-4',
      colorMap[color] || colorMap.gold,
      className
    )}>
      {icon && (
        <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center shrink-0', iconMap[color] || iconMap.gold)}>
          {icon}
        </div>
      )}
      <div className="min-w-0">
        <p className="text-sm text-gray-600 dark:text-gray-400 truncate">{label}</p>
        <p className="text-xl font-bold text-gray-900 dark:text-gray-100 truncate">{value}</p>
        {trend && (
          <p className={cn('text-xs', trend.positive ? 'text-green-600' : 'text-red-500')}>
            {trend.positive ? '↑' : '↓'} {Math.abs(trend.value)}% vs yesterday
          </p>
        )}
      </div>
    </div>
  )
}
