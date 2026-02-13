'use client'

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { User, authService } from '@/lib/auth'
import { useRouter, usePathname } from 'next/navigation'

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, fullName: string, role?: string) => Promise<void>
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    let cancelled = false
    const AUTH_CHECK_TIMEOUT_MS = 10000

    const checkAuth = async () => {
      if (!authService.isAuthenticated()) {
        setLoading(false)
        return
      }
      try {
        const currentUser = await Promise.race([
          authService.getCurrentUser(),
          new Promise<never>((_, reject) =>
            setTimeout(() => reject(new Error('Auth check timeout')), AUTH_CHECK_TIMEOUT_MS)
          ),
        ])
        if (!cancelled) setUser(currentUser)
      } catch {
        if (!cancelled) {
          authService.logout()
          setUser(null)
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    checkAuth()
    return () => {
      cancelled = true
    }
  }, [])

  const login = async (email: string, password: string) => {
    const authResponse = await authService.login({ email, password })
    localStorage.setItem('access_token', authResponse.access_token)
    localStorage.setItem('refresh_token', authResponse.refresh_token)
    
    const currentUser = await authService.getCurrentUser()
    setUser(currentUser)
    router.push('/dashboard')
  }

  const register = async (email: string, password: string, fullName: string, role?: string) => {
    await authService.register({
      email,
      password,
      full_name: fullName,
      role: role as any,
    })
    // After registration, log them in
    await login(email, password)
  }

  const logout = () => {
    authService.logout()
    setUser(null)
    router.push('/login')
  }

  const isAuthenticated = !!user

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
