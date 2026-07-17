// Bridge to Electron IPC for database operations
// Window.electronAPI types are defined in src/types/electron.d.ts

export async function dbQuery<T = any>(model: string, method: string, args: any = {}): Promise<T> {
  if (!window.electronAPI) {
    throw new Error('Database not available - Electron API not initialized. This app must run as a desktop application.')
  }
  const result = await window.electronAPI.dbQuery({ model, method, args })
  if (result.error) throw new Error(result.error)
  return result.data as T
}

export async function dbRaw<T = any>(sql: string, params?: any[]): Promise<T> {
  if (!window.electronAPI) {
    throw new Error('Database not available - Electron API not initialized.')
  }
  const result = await window.electronAPI.dbRaw({ sql, params })
  if (result.error) throw new Error(result.error)
  return result.data as T
}

export async function dbTransaction<T = any>(operations: { model: string; method: string; args: any }[]): Promise<T> {
  if (!window.electronAPI) {
    throw new Error('Database not available - Electron API not initialized.')
  }
  const result = await window.electronAPI.dbTransaction({ operations })
  if (result.error) throw new Error(result.error)
  return result.data as T
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
export function toDateStr(date: Date = new Date()): string {
  return date.toISOString().split('T')[0]
}

export function generateCode(prefix: string, id: number): string {
  return `${prefix}${String(id).padStart(6, '0')}`
}
