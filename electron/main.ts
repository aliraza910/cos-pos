import { app, BrowserWindow, ipcMain, dialog, shell } from 'electron'
import path from 'path'
import fs from 'fs'
import os from 'os'
import pkg from '@prisma/client'
import type { PrismaClient as PrismaClientType } from '@prisma/client'
const { PrismaClient } = pkg
import { fileURLToPath } from 'url'
import Store from 'electron-store'
import { machineId } from 'node-machine-id'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// ─── License Store ─────────────────────────────────────────────────────────────
const licenseStore = new Store({
  name: 'license-store',
  schema: {
    machineId: { type: 'string' },
    trialExpiresAt: { type: 'number' },
    cachedLicense: { type: 'object' }
  }
})

// ─── License System ────────────────────────────────────────────────────────────
interface LicenseData {
  licenseKey: string
  expiresAt: number
  businessName: string
  plan: string
  maxTerminals: number
}

interface LicenseStatus {
  status: 'trial' | 'active' | 'grace' | 'blocked' | 'invalid'
  plan: string
  daysRemaining: number
  businessName: string
}

function buildLicenseStatus(): LicenseStatus {
  const now = Date.now()
  const cached = licenseStore.get('cachedLicense') as LicenseData | undefined
  const trialExpiresAt = licenseStore.get('trialExpiresAt') as number | undefined

  // If active license cached and not expired
  if (cached && cached.expiresAt > now) {
    const daysRemaining = Math.ceil((cached.expiresAt - now) / (1000 * 60 * 60 * 24))
    return {
      status: 'active',
      plan: cached.plan,
      daysRemaining,
      businessName: cached.businessName
    }
  }

  // If active license but in grace period (7 days after expiry)
  if (cached && cached.expiresAt <= now && cached.expiresAt + 7 * 24 * 60 * 60 * 1000 > now) {
    return {
      status: 'grace',
      plan: cached.plan,
      daysRemaining: 0,
      businessName: cached.businessName
    }
  }

  // If active license expired and grace period passed
  if (cached && cached.expiresAt + 7 * 24 * 60 * 60 * 1000 <= now) {
    return {
      status: 'blocked',
      plan: cached.plan,
      daysRemaining: 0,
      businessName: cached.businessName
    }
  }

  // Trial logic
  if (!trialExpiresAt) {
    // First run: set trial to 30 days
    const expiresAt = now + 30 * 24 * 60 * 60 * 1000
    licenseStore.set('trialExpiresAt', expiresAt)
    const daysRemaining = 30
    return {
      status: 'trial',
      plan: 'trial',
      daysRemaining,
      businessName: 'Trial User'
    }
  }

  if (trialExpiresAt > now) {
    const daysRemaining = Math.ceil((trialExpiresAt - now) / (1000 * 60 * 60 * 24))
    return {
      status: 'trial',
      plan: 'trial',
      daysRemaining,
      businessName: 'Trial User'
    }
  }

  // Trial expired
  return {
    status: 'blocked',
    plan: 'none',
    daysRemaining: 0,
    businessName: 'Trial Expired'
  }
}

// ─── Prisma ────────────────────────────────────────────────────────────────────
let prisma: PrismaClientType

function getPrismaClient(): PrismaClientType {
  if (!prisma) {
    const dbPath = app.isPackaged
      ? path.join(app.getPath('userData'), 'cosmetic-pos.db')
      : path.join(process.cwd(), 'prisma', 'cosmetic-pos.db')

    if (app.isPackaged && !fs.existsSync(dbPath)) {
      const templatePath = path.join(process.resourcesPath, 'prisma', 'cosmetic-pos.db')
      if (fs.existsSync(templatePath)) {
        const dir = path.dirname(dbPath)
        if (!fs.existsSync(dir)) {
          fs.mkdirSync(dir, { recursive: true })
        }
        fs.copyFileSync(templatePath, dbPath)
      }
    }

    process.env.DATABASE_URL = `file:${dbPath}`
    prisma = new PrismaClient() as PrismaClientType
  }
  return prisma
}

// ─── Window ────────────────────────────────────────────────────────────────────
let mainWindow: BrowserWindow | null = null

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1100,
    minHeight: 700,
    frame: false,
    titleBarStyle: 'hidden',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
    },
    icon: path.join(__dirname, '../public/icon.ico'),
    show: false,
    backgroundColor: '#0f172a',
  })

  if (process.env.VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL)
    mainWindow.webContents.openDevTools()
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'))
  }

  mainWindow.once('ready-to-show', () => {
    mainWindow?.show()
  })

  mainWindow.on('closed', () => {
    mainWindow = null
  })
}

app.whenReady().then(() => {
  createWindow()
  registerAllIpcHandlers(getPrismaClient())
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    prisma?.$disconnect()
    app.quit()
  }
})

// ─── Window controls ──────────────────────────────────────────────────────────
ipcMain.on('window:minimize', () => mainWindow?.minimize())
ipcMain.on('window:maximize', () => {
  if (mainWindow?.isMaximized()) mainWindow.unmaximize()
  else mainWindow?.maximize()
})
ipcMain.on('window:close', () => mainWindow?.close())

// ─── File dialog ──────────────────────────────────────────────────────────────
ipcMain.handle('dialog:openFile', async (_e, opts) => {
  const result = await dialog.showOpenDialog(mainWindow!, opts)
  return result
})

ipcMain.handle('dialog:saveFile', async (_e, opts) => {
  const result = await dialog.showSaveDialog(mainWindow!, opts)
  return result
})

ipcMain.handle('shell:openPath', async (_e, filePath: string) => {
  await shell.openPath(filePath)
})

// ─── Backup ───────────────────────────────────────────────────────────────────
ipcMain.handle('backup:create', async () => {
  const dbPath = process.env.DATABASE_URL!.replace('file:', '')
  const backupDir = path.join(app.getPath('userData'), 'backups')
  if (!fs.existsSync(backupDir)) fs.mkdirSync(backupDir, { recursive: true })
  const ts = new Date().toISOString().replace(/[:.]/g, '-')
  const dest = path.join(backupDir, `backup-${ts}.db`)
  fs.copyFileSync(dbPath, dest)
  return { success: true, path: dest }
})

ipcMain.handle('backup:restore', async (_e, backupPath: string) => {
  const dbPath = process.env.DATABASE_URL!.replace('file:', '')
  fs.copyFileSync(backupPath, dbPath)
  return { success: true }
})

ipcMain.handle('backup:list', async () => {
  const backupDir = path.join(app.getPath('userData'), 'backups')
  if (!fs.existsSync(backupDir)) return []
  return fs.readdirSync(backupDir)
    .filter(f => f.endsWith('.db'))
    .map(f => ({ name: f, path: path.join(backupDir, f) }))
    .sort((a, b) => b.name.localeCompare(a.name))
})

// ─── Register all IPC handlers ────────────────────────────────────────────────
function registerAllIpcHandlers(db: PrismaClient) {
  // ─── License handlers ─────────────────────────────────────────────────────────
  ipcMain.handle('license:get', async () => {
    // Initialize machine ID on first run
    if (!licenseStore.get('machineId')) {
      try {
        const mId = await machineId()
        licenseStore.set('machineId', mId)
      } catch (err) {
        console.error('Failed to get machine ID:', err)
      }
    }

    return buildLicenseStatus()
  })

  ipcMain.handle('license:validate', async (_e, { licenseKey }: { licenseKey: string }) => {
    try {
      const mId = (licenseStore.get('machineId') as string) || ''
      
      // Read DOMAIN from .env file (electron doesn't have access to Vite env vars at runtime)
      let apiUrl = 'http://localhost:3000'
      try {
        const envPath = app.isPackaged 
          ? path.join(process.resourcesPath, '.env')
          : path.join(process.cwd(), '.env')
        
        if (fs.existsSync(envPath)) {
          const envContent = fs.readFileSync(envPath, 'utf-8')
          const domainMatch = envContent.match(/DOMAIN=(.+)/)
          if (domainMatch && domainMatch[1]) {
            apiUrl = domainMatch[1].trim()
          }
        }
      } catch (err) {
        console.warn('Failed to read .env file, using default API URL')
      }
      
      // Call validation API with the exact format specified
      const validationUrl = `${apiUrl}/api/v1/software/validate?key=${encodeURIComponent(licenseKey)}`
      const response = await fetch(validationUrl, {
        method: 'GET',
        headers: { 
          'Content-Type': 'application/json'
        }
      })

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`)
      }

      const result = (await response.json()) as any
      
      // Check the response format from your API
      if (!result.success || !result.data) {
        throw new Error(result.message || 'License validation failed')
      }

      const data = result.data
      
      // Check if license is active
      if (!data.isActive || data.status !== 'active') {
        throw new Error('License is not active')
      }
      
      // Cache the license
      const licenseData: LicenseData = {
        licenseKey: data.key,
        expiresAt: new Date(data.expiresAt).getTime(),
        businessName: data.businessName,
        plan: data.plan,
        maxTerminals: data.maxTerminals
      }
      licenseStore.set('cachedLicense', licenseData)
      
      return { success: true, status: buildLicenseStatus(), data: result.data }
    } catch (err: any) {
      return { success: false, error: err.message || 'License validation failed' }
    }
  })

  // Dynamic handler registration
  ipcMain.handle('db:query', async (_e, { model, method, args }) => {
    try {
      const m = (db as any)[model]
      if (!m) throw new Error(`Unknown model: ${model}`)
      const result = await m[method](args)
      return { data: result }
    } catch (err: any) {
      return { error: err.message }
    }
  })

  // Raw SQL for complex queries
  ipcMain.handle('db:raw', async (_e, { sql, params }) => {
    try {
      const result = await db.$queryRawUnsafe(sql, ...(params || []))
      return { data: result }
    } catch (err: any) {
      return { error: err.message }
    }
  })

  // Transaction support
  ipcMain.handle('db:transaction', async (_e, { operations }) => {
    try {
      const results = await db.$transaction(async (tx) => {
        const res = []
        for (const op of operations) {
          const m = (tx as any)[op.model]
          const r = await m[op.method](op.args)
          res.push(r)
        }
        return res
      })
      return { data: results }
    } catch (err: any) {
      return { error: err.message }
    }
  })
}

export {}
