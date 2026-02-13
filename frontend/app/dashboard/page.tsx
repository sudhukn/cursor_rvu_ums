'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'

export default function DashboardPage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (isAuthenticated && user) {
      // Redirect to role-specific dashboard
      const rolePath = {
        admin: '/dashboard/admin',
        faculty: '/dashboard/faculty',
        student: '/dashboard/student',
        staff: '/dashboard/staff',
      }[user.role] || '/dashboard/student'
      
      router.push(rolePath)
    }
  }, [user, isAuthenticated, router])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-lg">Redirecting...</div>
    </div>
  )
}
