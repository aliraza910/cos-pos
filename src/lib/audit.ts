import { dbQuery } from './db'

export async function createAuditLog(params: {
  userId?: number
  userName: string
  action: 'login' | 'create' | 'update' | 'delete' | 'print' | 'export'
  module: string
  recordId?: number
  oldValues?: object
  newValues?: object
}) {
  try {
    await dbQuery('auditLog', 'create', {
      data: {
        userId:    params.userId,
        userName:  params.userName,
        action:    params.action,
        module:    params.module,
        recordId:  params.recordId,
        oldValues: params.oldValues ? JSON.stringify(params.oldValues) : null,
        newValues: params.newValues ? JSON.stringify(params.newValues) : null,
      },
    })
  } catch (e) {
    // Audit failures are silent
    console.error('Audit log error:', e)
  }
}
