'use client'

import Link from 'next/link'
import { ADMIN_CATEGORIES, ADMIN_MODULES } from '@/lib/adminModules'

export default function AdminDashboard() {
  const grouped = ADMIN_CATEGORIES.map((category) => ({
    category,
    items: ADMIN_MODULES.filter((m) => m.category === category),
  })).filter((g) => g.items.length > 0)

  return (
    <div className="space-y-8">
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="flex items-start justify-between gap-6 flex-col md:flex-row">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Overview</h1>
            <p className="text-gray-600 mt-1">
              Jump into any module to manage your university operations.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full md:w-auto">
            <div className="rounded-md bg-gray-50 border border-gray-200 px-4 py-3">
              <div className="text-xs text-gray-500">Modules</div>
              <div className="text-lg font-semibold text-gray-900">
                {ADMIN_MODULES.length}
              </div>
            </div>
            <div className="rounded-md bg-gray-50 border border-gray-200 px-4 py-3">
              <div className="text-xs text-gray-500">Students</div>
              <div className="text-lg font-semibold text-gray-900">—</div>
            </div>
            <div className="rounded-md bg-gray-50 border border-gray-200 px-4 py-3">
              <div className="text-xs text-gray-500">Faculty</div>
              <div className="text-lg font-semibold text-gray-900">—</div>
            </div>
            <div className="rounded-md bg-gray-50 border border-gray-200 px-4 py-3">
              <div className="text-xs text-gray-500">Open Tickets</div>
              <div className="text-lg font-semibold text-gray-900">—</div>
            </div>
          </div>
        </div>
      </div>

      {grouped.map((group) => (
        <section key={group.category} className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              {group.category}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {group.items.map((m) => (
              <Link
                key={m.id}
                href={m.href}
                className="block bg-white border border-gray-200 rounded-lg p-5 hover:border-indigo-300 hover:shadow-sm transition"
              >
                <div className="text-sm font-semibold text-gray-900">
                  {m.title}
                </div>
                <div className="text-sm text-gray-600 mt-1">{m.description}</div>
                <div className="mt-4 text-sm font-medium text-indigo-600">
                  Open →
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
