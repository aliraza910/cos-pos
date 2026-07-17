import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Eye, EyeOff, Shield } from 'lucide-react'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { useAuthStore } from '../../store/authStore'
import { dbQuery } from '../../lib/db'
import toast from 'react-hot-toast'

const schema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
  remember: z.boolean().optional(),
})

type FormData = z.infer<typeof schema>

export function LoginPage() {
  const { login } = useAuthStore()
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, formState: { errors }, setValue } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      username: localStorage.getItem('rememberedUser') || '',
      remember: !!localStorage.getItem('rememberedUser'),
    }
  })

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    try {
      const user = await dbQuery('user', 'findFirst', {
        where: { username: data.username, isActive: true }
      })

      if (!user) {
        toast.error('Invalid username or password')
        return
      }

      // In production we'd use bcrypt – for the desktop app we compare directly
      // (password was hashed with bcrypt on creation)
      const bcrypt = await import('bcryptjs')
      const valid = await bcrypt.compare(data.password, user.password)

      if (!valid) {
        toast.error('Invalid username or password')
        return
      }

      if (data.remember) {
        localStorage.setItem('rememberedUser', data.username)
      } else {
        localStorage.removeItem('rememberedUser')
      }

      login(user, `token-${user.id}`)
      toast.success(`Welcome back, ${user.fullName}!`)
    } catch (err: any) {
      // If DB not set up yet, auto-seed and allow default admin
      if (err.message?.includes('no such table') || err.message?.includes('does not exist')) {
        toast.error('Database not initialized. Please run migrations.')
      } else {
        toast.error('Login failed: ' + err.message)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gold-600 flex items-center justify-center mb-4 shadow-lg shadow-gold-900/50">
            <Shield className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">Gold Shop Manager</h1>
          <p className="text-gray-400 text-sm mt-1">Sign in to your account</p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 flex flex-col gap-5"
        >
          <Input
            label="Username"
            placeholder="Enter username"
            autoFocus
            error={errors.username?.message}
            {...register('username')}
          />

          <div className="relative">
            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter password"
              error={errors.password?.message}
              {...register('password')}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 bottom-2.5 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>

          <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 cursor-pointer">
            <input type="checkbox" className="rounded" {...register('remember')} />
            Remember me
          </label>

          <Button type="submit" loading={loading} size="lg" className="w-full">
            Sign In
          </Button>

          <p className="text-xs text-center text-gray-400">
            Default: admin / admin123
          </p>
        </form>
      </div>
    </div>
  )
}
