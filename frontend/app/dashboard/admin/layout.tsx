'use client'

import { ReactNode, useMemo, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { ADMIN_CATEGORIES, ADMIN_MODULES } from '@/lib/adminModules'

function classNames(...classes: Array<string | false | undefined | null>) {
  return classes.filter(Boolean).join(' ')
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { user, loading, isAuthenticated, logout } = useAuth()
  const pathname = usePathname()
  const router = useRouter()

  const [query, setQuery] = useState('')

  const modules = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return ADMIN_MODULES
    return ADMIN_MODULES.filter((m) => {
      return (
        m.title.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q)
      )
    })
  }, [query])

  if (!loading && (!isAuthenticated || user?.role !== 'admin')) {
    router.push('/dashboard')
    return null
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    )
  }

  const grouped = ADMIN_CATEGORIES.map((category) => ({
    category,
    items: modules.filter((m) => m.category === category),
  })).filter((g) => g.items.length > 0)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <aside className="hidden lg:flex lg:flex-col w-80 min-h-screen bg-white border-r border-gray-200">
          <div className="px-6 py-5 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500">Admin Console</div>
                <div className="text-lg font-bold text-gray-900">
                  University Management
                </div>
              </div>
              <Link
                href="/dashboard"
                className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
              >
                Home
              </Link>
            </div>
            <div className="mt-4">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search modules…"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <nav className="flex-1 overflow-auto px-3 py-4">
            <div className="space-y-6">
              <div>
                <Link
                  href="/dashboard/admin"
                  className={classNames(
                    'block rounded-md px-3 py-2 text-sm font-medium',
                    pathname === '/dashboard/admin'
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-gray-700 hover:bg-gray-50'
                  )}
                >
                  Overview
                </Link>
              </div>

              {grouped.map((group) => (
                <div key={group.category}>
                  <div className="px-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                    {group.category}
                  </div>
                  <div className="mt-2 space-y-1">
                    {group.items.map((m) => {
                      const active =
                        pathname === m.href || pathname?.startsWith(m.href + '/')
                      return (
                        <Link
                          key={m.id}
                          href={m.href}
                          className={classNames(
                            'block rounded-md px-3 py-2 text-sm',
                            active
                              ? 'bg-indigo-50 text-indigo-700'
                              : 'text-gray-700 hover:bg-gray-50'
                          )}
                          title={m.description}
                        >
                          <div className="font-medium">{m.title}</div>
                          <div className="text-xs text-gray-500 line-clamp-1">
                            {m.description}
                          </div>
                        </Link>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </nav>

          <div className="border-t border-gray-200 px-6 py-4">
            <div className="text-sm text-gray-700">
              <div className="font-medium">{user?.full_name}</div>
              <div className="text-gray-500">{user?.email}</div>
            </div>
            <button
              onClick={logout}
              className="mt-3 w-full rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Logout
            </button>
          </div>
        </aside>

        <div className="flex-1">
          <header className="bg-white border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
              <div className="lg:hidden">
                <div className="text-sm text-gray-500">Admin Console</div>
                <div className="text-base font-semibold text-gray-900">
                  University Management
                </div>
              </div>

              <div className="hidden lg:block" />

              <div className="flex items-center gap-3">
                <Link
                  href="/dashboard/admin"
                  className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Overview
                </Link>
                <button
                  onClick={() => logout()}
                  className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                >
                  Logout
                </button>
              </div>
            </div>
          </header>

          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}

