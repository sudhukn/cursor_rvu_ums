'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  CrudResourceConfig,
  CrudField,
  crudCreate,
  crudDelete,
  crudList,
  crudUpdate,
} from '@/lib/adminCrud'
import apiClient from '@/lib/api'

function InputField({
  field,
  value,
  onChange,
  resolvedOptions,
}: {
  field: CrudField
  value: any
  onChange: (v: any) => void
  resolvedOptions?: Array<{ label: string; value: string | number }>
}) {
  const common =
    'mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500'

  const options = resolvedOptions ?? field.options ?? []

  if (field.type === 'select') {
    const isNumericValue = field.optionValueKey === 'id'
    return (
      <select
        className={common}
        value={value ?? ''}
        onChange={(e) => {
          const raw = e.target.value
          onChange(raw === '' ? '' : isNumericValue ? Number(raw) : raw)
        }}
      >
        <option value="">Select…</option>
        {options.map((opt) => (
          <option key={String(opt.value)} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    )
  }

  return (
    <input
      className={common}
      type={field.type === 'number' ? 'number' : field.type}
      placeholder={field.placeholder}
      value={value ?? ''}
      onChange={(e) => {
        const raw = e.target.value
        onChange(field.type === 'number' ? (raw === '' ? '' : Number(raw)) : raw)
      }}
    />
  )
}

export default function AdminCrudPanel({ config }: { config: CrudResourceConfig }) {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string>('')
  const [success, setSuccess] = useState<string>('')

  const [createOpen, setCreateOpen] = useState(false)
  const [createForm, setCreateForm] = useState<Record<string, any>>({})

  const [editId, setEditId] = useState<number | null>(null)
  const [editForm, setEditForm] = useState<Record<string, any>>({})

  const [filter, setFilter] = useState('')

  const [optionsCache, setOptionsCache] = useState<Record<string, Array<{ label: string; value: string | number }>>>({})

  const allFieldsWithEndpoint = useMemo(() => {
    const keys = new Set<string>()
    config.createFields.forEach((f) => {
      if (f.optionsFromEndpoint) keys.add(`${f.optionsFromEndpoint}:${f.optionLabelKey ?? 'name'}:${f.optionValueKey ?? 'id'}`)
    })
    config.updateFields.forEach((f) => {
      if (f.optionsFromEndpoint) keys.add(`${f.optionsFromEndpoint}:${f.optionLabelKey ?? 'name'}:${f.optionValueKey ?? 'id'}`)
    })
    return Array.from(keys)
  }, [config.createFields, config.updateFields])

  useEffect(() => {
    const fetchOptions = async () => {
      const next: Record<string, Array<{ label: string; value: string | number }>> = {}
      for (const key of allFieldsWithEndpoint) {
        const [endpoint, labelKey, valueKey] = key.split(':')
        try {
          const res = await apiClient.get(endpoint)
          const list = Array.isArray(res.data) ? res.data : []
          const opts = list.map((item: any) => ({
            label: String(item[labelKey ?? 'name'] ?? ''),
            value: valueKey === 'id' ? Number(item[valueKey ?? 'id']) : item[valueKey ?? 'id'],
          }))
          next[key] = opts
        } catch {
          next[key] = []
        }
      }
      setOptionsCache((prev) => ({ ...prev, ...next }))
    }
    if (allFieldsWithEndpoint.length) fetchOptions()
  }, [allFieldsWithEndpoint.join(',')])

  function getResolvedOptions(field: CrudField): Array<{ label: string; value: string | number }> | undefined {
    if (!field.optionsFromEndpoint) return undefined
    const key = `${field.optionsFromEndpoint}:${field.optionLabelKey ?? 'name'}:${field.optionValueKey ?? 'id'}`
    return optionsCache[key]
  }

  const filteredItems = useMemo(() => {
    const q = filter.trim().toLowerCase()
    if (!q) return items
    return items.filter((row) =>
      config.listColumns.some((c) => String(row[c.key] ?? '').toLowerCase().includes(q))
    )
  }, [filter, items, config.listColumns])

  async function refresh() {
    setError('')
    setSuccess('')
    setLoading(true)
    try {
      const data = await crudList(config.endpoint)
      setItems(Array.isArray(data) ? data : [])
    } catch (e: any) {
      setError(e?.response?.data?.detail ?? 'Failed to load records.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refresh()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.endpoint])

  async function onCreate() {
    setError('')
    setSuccess('')
    try {
      // basic required validation
      for (const f of config.createFields) {
        if (f.required && (createForm[f.key] === undefined || createForm[f.key] === '')) {
          setError(`${f.label} is required.`)
          return
        }
      }
      await crudCreate(config.endpoint, createForm)
      setSuccess('Created successfully.')
      setCreateForm({})
      setCreateOpen(false)
      await refresh()
    } catch (e: any) {
      setError(e?.response?.data?.detail ?? 'Create failed.')
    }
  }

  async function onUpdate() {
    if (editId == null) return
    setError('')
    setSuccess('')
    try {
      // send only non-empty fields
      const payload: Record<string, any> = {}
      for (const [k, v] of Object.entries(editForm)) {
        if (v !== '' && v !== undefined && v !== null) payload[k] = v
      }
      await crudUpdate(config.endpoint, editId, payload)
      setSuccess('Updated successfully.')
      setEditId(null)
      setEditForm({})
      await refresh()
    } catch (e: any) {
      setError(e?.response?.data?.detail ?? 'Update failed.')
    }
  }

  async function onDelete(id: number) {
    setError('')
    setSuccess('')
    try {
      await crudDelete(config.endpoint, id)
      setSuccess('Deleted successfully.')
      await refresh()
    } catch (e: any) {
      setError(e?.response?.data?.detail ?? 'Delete failed.')
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="flex items-start justify-between gap-4 flex-col md:flex-row">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{config.title}</h1>
            <p className="text-gray-600 mt-1">{config.description}</p>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <input
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Search…"
              className="w-full md:w-64 rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              onClick={() => setCreateOpen(true)}
              className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Create
            </button>
            <button
              onClick={refresh}
              className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Refresh
            </button>
          </div>
        </div>

        {(error || success) && (
          <div className="mt-4">
            {error && (
              <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}
            {success && (
              <div className="rounded-md border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                {success}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Create modal */}
      {createOpen && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div className="text-lg font-semibold text-gray-900">Create</div>
            <button
              onClick={() => setCreateOpen(false)}
              className="text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              Close
            </button>
          </div>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {config.createFields.map((f) => (
              <div key={f.key}>
                <label className="text-sm font-medium text-gray-700">
                  {f.label}
                  {f.required ? <span className="text-red-600"> *</span> : null}
                </label>
                <InputField
                  field={f}
                  value={createForm[f.key]}
                  onChange={(v) => setCreateForm((s) => ({ ...s, [f.key]: v }))}
                  resolvedOptions={getResolvedOptions(f)}
                />
              </div>
            ))}
          </div>
          <div className="mt-5 flex gap-3">
            <button
              onClick={onCreate}
              className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Save
            </button>
            <button
              onClick={() => {
                setCreateForm({})
                setCreateOpen(false)
              }}
              className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="overflow-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {config.listColumns.map((c) => (
                  <th
                    key={c.key}
                    className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500"
                  >
                    {c.label}
                  </th>
                ))}
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td
                    className="px-4 py-6 text-sm text-gray-600"
                    colSpan={config.listColumns.length + 1}
                  >
                    Loading…
                  </td>
                </tr>
              ) : filteredItems.length === 0 ? (
                <tr>
                  <td
                    className="px-4 py-6 text-sm text-gray-600"
                    colSpan={config.listColumns.length + 1}
                  >
                    No records yet.
                  </td>
                </tr>
              ) : (
                filteredItems.map((row) => {
                  const id = Number(row[config.idKey])
                  return (
                    <tr key={id} className="hover:bg-gray-50">
                      {config.listColumns.map((c) => (
                        <td key={c.key} className="px-4 py-3 text-sm text-gray-800">
                          {String(row[c.key] ?? '')}
                        </td>
                      ))}
                      <td className="px-4 py-3 text-sm text-right">
                        <div className="inline-flex gap-2">
                          <button
                            className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                            onClick={() => {
                              setEditId(id)
                              setEditForm({})
                              window.scrollTo({ top: 0, behavior: 'smooth' })
                            }}
                          >
                            Edit
                          </button>
                          <button
                            className="rounded-md border border-red-200 bg-white px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-50"
                            onClick={() => onDelete(id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit panel */}
      {editId != null && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div className="text-lg font-semibold text-gray-900">
              Edit (ID: {editId})
            </div>
            <button
              onClick={() => {
                setEditId(null)
                setEditForm({})
              }}
              className="text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              Close
            </button>
          </div>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {config.updateFields.map((f) => (
              <div key={f.key}>
                <label className="text-sm font-medium text-gray-700">{f.label}</label>
                <InputField
                  field={f}
                  value={editForm[f.key]}
                  onChange={(v) => setEditForm((s) => ({ ...s, [f.key]: v }))}
                  resolvedOptions={getResolvedOptions(f)}
                />
              </div>
            ))}
          </div>
          <div className="mt-5 flex gap-3">
            <button
              onClick={onUpdate}
              className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Save changes
            </button>
            <button
              onClick={() => {
                setEditId(null)
                setEditForm({})
              }}
              className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

