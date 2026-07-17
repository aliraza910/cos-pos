import { X } from 'lucide-react'
import { useTabStore } from '../../store/tabStore'
import { cn } from '../../lib/utils'

export function TabBar() {
  const { tabs, activeTabId, setActiveTab, closeTab } = useTabStore()

  if (tabs.length <= 1) return null

  return (
    <div className="flex items-center gap-1 px-2 py-1.5 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 overflow-x-auto shrink-0">
      {tabs.map(tab => (
        <div
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={cn(
            'flex items-center gap-2 px-3 py-1 rounded-lg text-sm cursor-pointer transition-colors shrink-0 group',
            activeTabId === tab.id
              ? 'bg-gold-600 text-white'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
          )}
        >
          <span className="truncate max-w-[120px]">{tab.label}</span>
          {tab.id !== 'dashboard' && (
            <button
              onClick={e => { e.stopPropagation(); closeTab(tab.id) }}
              className={cn(
                'rounded p-0.5 opacity-60 hover:opacity-100 transition-opacity',
                activeTabId === tab.id ? 'hover:bg-gold-700' : 'hover:bg-gray-200 dark:hover:bg-gray-600'
              )}
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>
      ))}
    </div>
  )
}
