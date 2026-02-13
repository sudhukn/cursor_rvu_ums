'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { ADMIN_MODULES } from '@/lib/adminModules'
import AdminCrudPanel from '@/components/AdminCrudPanel'
import { CRUD_RESOURCES } from '@/lib/adminCrud'

function titleize(input: string) {
  return input
    .split('-')
    .filter(Boolean)
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join(' ')
}

export default function AdminModulePage() {
  const params = useParams<{ module: string }>()
  const moduleId = params?.module || ''

  // If this module supports real CRUD, render it.
  const crudConfig = (CRUD_RESOURCES as any)[moduleId]
  if (crudConfig) {
    return <AdminCrudPanel config={crudConfig} />
  }

  const moduleDef = ADMIN_MODULES.find((m) => m.id === moduleId)
  const title = moduleDef?.title ?? titleize(moduleId)
  const description =
    moduleDef?.description ??
    'This module is scaffolded and ready for data + actions.'

  return (
    <div className="space-y-6">
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="text-sm text-gray-500">{moduleDef?.category ?? 'Admin'}</div>
        <h1 className="text-2xl font-bold text-gray-900 mt-1">{title}</h1>
        <p className="text-gray-600 mt-2">{description}</p>

        <div className="mt-5 flex flex-wrap gap-3">
          <button className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
            Create
          </button>
          <button className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
            Import
          </button>
          <button className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
            Export
          </button>
          <Link
            href="/dashboard/admin"
            className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Back to Overview
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="bg-white border border-gray-200 rounded-lg p-5">
          <div className="text-sm font-semibold text-gray-900">Quick stats</div>
          <div className="mt-3 space-y-2 text-sm text-gray-600">
            <div className="flex justify-between">
              <span>Total</span>
              <span className="font-medium text-gray-900">—</span>
            </div>
            <div className="flex justify-between">
              <span>Active</span>
              <span className="font-medium text-gray-900">—</span>
            </div>
            <div className="flex justify-between">
              <span>Last updated</span>
              <span className="font-medium text-gray-900">—</span>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-5 xl:col-span-2">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold text-gray-900">Records</div>
            <div className="text-xs text-gray-500">Coming next: tables + filters</div>
          </div>
          <div className="mt-4 border-2 border-dashed border-gray-200 rounded-lg p-8 text-center text-gray-600">
            This page is ready for CRUD screens. Next step is wiring FastAPI endpoints
            and rendering real data here.
          </div>
        </div>
      </div>
    </div>
  )
}

