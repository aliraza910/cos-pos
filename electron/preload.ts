import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('electronAPI', {
  // Window controls
  minimize: () => ipcRenderer.send('window:minimize'),
  maximize: () => ipcRenderer.send('window:maximize'),
  close:    () => ipcRenderer.send('window:close'),

  // License system
  getLicense: () => ipcRenderer.invoke('license:get'),
  validateLicense: (payload: { licenseKey: string }) => ipcRenderer.invoke('license:validate', payload),

  // Database operations
  dbQuery: (payload: { model: string; method: string; args: any }) =>
    ipcRenderer.invoke('db:query', payload),
  dbRaw: (payload: { sql: string; params?: any[] }) =>
    ipcRenderer.invoke('db:raw', payload),
  dbTransaction: (payload: { operations: any[] }) =>
    ipcRenderer.invoke('db:transaction', payload),

  // Dialogs
  openFileDialog: (options: any) => ipcRenderer.invoke('dialog:openFile', options),
  saveFileDialog: (options: any) => ipcRenderer.invoke('dialog:saveFile', options),
  openPath:       (filePath: string) => ipcRenderer.invoke('shell:openPath', filePath),

  // Backup
  createBackup:  () => ipcRenderer.invoke('backup:create'),
  restoreBackup: (backupPath: string) => ipcRenderer.invoke('backup:restore', backupPath),
  listBackups:   () => ipcRenderer.invoke('backup:list'),
})
