import React, { useState } from 'react'
import { useQuery, useMutation } from '@tanstack/react-query'
import { Save, Upload, Download, RotateCcw, Plus, Key } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { Textarea } from '../../components/ui/Textarea'
import { Card } from '../../components/ui/Card'
import { Modal } from '../../components/ui/Modal'
import { LicenseActivationModal } from '../../components/license/LicenseActivationModal'
import { useSettingsStore } from '../../store/settingsStore'
import { dbQuery } from '../../lib/db'
import { useLicense } from '../../hooks/useLicense'
import toast from 'react-hot-toast'
import bcrypt from 'bcryptjs'

const schema = z.object({
  shopName:      z.string().min(1),
  shopAddress:   z.string().optional(),
  shopPhone:     z.string().optional(),
  currency:      z.string().min(1),
  invoiceFooter: z.string().optional(),
  language:      z.string().min(1),
})
type FormData = z.infer<typeof schema>

const userSchema = z.object({
  fullName: z.string().min(1, 'Required'),
  username: z.string().min(3, 'Min 3 chars'),
  role:     z.enum(['admin', 'manager', 'cashier']),
  password: z.string().min(6, 'Min 6 chars').optional().or(z.literal('')),
})
type UserFormData = z.infer<typeof userSchema>

export function SettingsPage() {
  const { shopName, shopAddress, shopPhone, currency, invoiceFooter, language, setSettings } = useSettingsStore()
  const [backups, setBackups] = useState<{ name: string; path: string }[]>([])
  const [showBackups, setShowBackups] = useState(false)
  const [userModalOpen, setUserModalOpen] = useState(false)
  const [licenseModalOpen, setLicenseModalOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<any>(null)

  const { data: users = [], refetch: refetchUsers } = useQuery({
    queryKey: ['users'],
    queryFn: () => dbQuery('user', 'findMany', { orderBy: { username: 'asc' } }),
  })

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { shopName, shopAddress, shopPhone, currency, invoiceFooter, language },
  })

  const { register: regUser, handleSubmit: handleUserSubmit, reset: resetUser, formState: { errors: userErrors } } = useForm<UserFormData>({
    resolver: zodResolver(userSchema),
  })

  const onSave = (data: FormData) => {
    setSettings(data)
    toast.success('Settings saved')
  }

  const createBackup = async () => {
    if (!window.electronAPI) { toast.error('Only available in desktop app'); return }
    const result = await window.electronAPI.createBackup()
    if (result.success) toast.success('Backup created: ' + result.path)
    else toast.error('Backup failed')
  }

  const loadBackups = async () => {
    if (!window.electronAPI) { toast.error('Only available in desktop app'); return }
    const list = await window.electronAPI.listBackups()
    setBackups(list)
    setShowBackups(true)
  }

  const restoreBackup = async (path: string) => {
    if (!window.electronAPI) return
    const result = await window.electronAPI.restoreBackup(path)
    if (result.success) { toast.success('Backup restored. Restarting…'); setTimeout(() => window.location.reload(), 1500) }
    else toast.error('Restore failed')
  }

  const userMutation = useMutation({
    mutationFn: async (data: UserFormData) => {
      const payload: any = { fullName: data.fullName, username: data.username, role: data.role }
      if (data.password) payload.password = await bcrypt.hash(data.password, 10)
      if (editingUser) return dbQuery('user', 'update', { where: { id: editingUser.id }, data: payload })
      return dbQuery('user', 'create', { data: { ...payload, password: await bcrypt.hash(data.password || 'admin123', 10) } })
    },
    onSuccess: () => { toast.success('User saved'); refetchUsers(); setUserModalOpen(false); resetUser() },
    onError: (e: any) => toast.error(e.message),
  })

  const openAddUser = () => { resetUser({ role: 'cashier' }); setEditingUser(null); setUserModalOpen(true) }
  const openEditUser = (u: any) => { resetUser({ fullName: u.fullName, username: u.username, role: u.role, password: '' }); setEditingUser(u); setUserModalOpen(true) }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">Settings</h1>

      {/* Shop Info */}
      <Card title="Shop Information" actions={
        <Button size="sm" icon={<Save className="h-4 w-4" />} onClick={handleSubmit(onSave)}>Save</Button>
      }>
        <div className="grid grid-cols-2 gap-4">
          <Input label="Shop Name" required {...register('shopName')} error={errors.shopName?.message} />
          <Input label="Phone" {...register('shopPhone')} />
          <Input label="Currency" {...register('currency')} />
          <Select label="Language" options={[{ value: 'en', label: 'English' }, { value: 'ur', label: 'Urdu' }]} {...register('language')} />
          <div className="col-span-2">
            <Textarea label="Address" {...register('shopAddress')} />
          </div>
          <div className="col-span-2">
            <Textarea label="Invoice Footer" placeholder="Thank you for your business!" {...register('invoiceFooter')} />
          </div>
        </div>
      </Card>

      {/* Users */}
      <Card title="User Management" actions={
        <Button size="sm" icon={<Plus className="h-4 w-4" />} onClick={openAddUser}>Add User</Button>
      }>
        <div className="space-y-2">
          {(users as any[]).map(u => (
            <div key={u.id} className="flex items-center justify-between p-3 rounded-lg border border-gray-200 dark:border-gray-700">
              <div>
                <span className="font-medium text-sm">{u.fullName}</span>
                <span className="ml-2 text-xs text-gray-500">@{u.username}</span>
                <span className="ml-2 px-2 py-0.5 rounded-full text-xs bg-gray-100 dark:bg-gray-700 capitalize">{u.role}</span>
              </div>
              <Button size="sm" variant="outline" onClick={() => openEditUser(u)}>Edit</Button>
            </div>
          ))}
        </div>
      </Card>

      {/* Backup */}
      <Card title="Database Backup & Restore">
        <div className="flex gap-3">
          <Button icon={<Download className="h-4 w-4" />} variant="outline" onClick={createBackup}>Create Backup</Button>
          <Button icon={<Upload className="h-4 w-4" />} variant="outline" onClick={loadBackups}>Restore from Backup</Button>
        </div>
      </Card>

      {/* Backup list */}
      <Modal isOpen={showBackups} onClose={() => setShowBackups(false)} title="Select Backup to Restore" size="md">
        <div className="space-y-2">
          {backups.length === 0 && <p className="text-sm text-gray-400">No backups found.</p>}
          {backups.map(b => (
            <div key={b.path} className="flex items-center justify-between p-3 rounded-lg border border-gray-200 dark:border-gray-700">
              <span className="text-sm font-mono">{b.name}</span>
              <Button size="sm" variant="danger" icon={<RotateCcw className="h-3.5 w-3.5" />} onClick={() => restoreBackup(b.path)}>
                Restore
              </Button>
            </div>
          ))}
        </div>
      </Modal>

      {/* User modal */}
      <Modal isOpen={userModalOpen} onClose={() => setUserModalOpen(false)} title={editingUser ? 'Edit User' : 'Add User'} size="sm"
        footer={<><Button variant="outline" onClick={() => setUserModalOpen(false)}>Cancel</Button><Button onClick={handleUserSubmit(d => userMutation.mutate(d))} loading={userMutation.isPending}>Save</Button></>}
      >
        <div className="space-y-3">
          <Input label="Full Name" required error={userErrors.fullName?.message} {...regUser('fullName')} />
          <Input label="Username" required error={userErrors.username?.message} {...regUser('username')} />
          <Select label="Role" options={[{ value: 'admin', label: 'Admin' }, { value: 'manager', label: 'Manager' }, { value: 'cashier', label: 'Cashier' }]} {...regUser('role')} />
          <Input label={editingUser ? 'New Password (leave blank to keep)' : 'Password'} type="password"
            required={!editingUser} error={userErrors.password?.message} {...regUser('password')} />
        </div>
      </Modal>

      {/* License Info */}
      <LicenseInfoCard />
    </div>
  )
}

function LicenseInfoCard() {
  const { status, plan, daysRemaining, businessName, isLoading } = useLicense()
  const [licenseModalOpen, setLicenseModalOpen] = useState(false)

  return (
    <>
      <Card title="License Information" actions={
        <Button size="sm" icon={<Key className="h-4 w-4" />} onClick={() => setLicenseModalOpen(true)}>
          Activate License
        </Button>
      }>
        {isLoading ? (
          <div className="text-center py-4 text-gray-500">Loading license info...</div>
        ) : (
          <div className="space-y-3">
            <div>
              <p className="text-xs text-gray-500 uppercase">Status</p>
              <p className={`font-medium capitalize ${status === 'active' ? 'text-green-600' : status === 'trial' ? 'text-blue-600' : 'text-red-600'}`}>
                {status}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase">Plan</p>
              <p className="font-medium text-gray-900 dark:text-gray-100">{plan}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase">Business Name</p>
              <p className="font-medium text-gray-900 dark:text-gray-100">{businessName}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase">Days Remaining</p>
              <p className="font-medium text-gray-900 dark:text-gray-100">{daysRemaining} days</p>
            </div>
          </div>
        )}
      </Card>

      {licenseModalOpen && (
        <LicenseActivationModal
          onClose={() => {
            setLicenseModalOpen(false)
            // Refetch license data
            window.location.reload()
          }}
        />
      )}
    </>
  )
}


