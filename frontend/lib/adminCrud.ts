import apiClient from '@/lib/api'

export type CrudFieldType = 'text' | 'email' | 'number' | 'select'

export type CrudField = {
  key: string
  label: string
  type: CrudFieldType
  required?: boolean
  placeholder?: string
  options?: Array<{ label: string; value: string | number }>
  /** Load options from API (e.g. schools list for program dropdown). */
  optionsFromEndpoint?: string
  optionLabelKey?: string
  optionValueKey?: string
}

export type CrudResourceConfig = {
  title: string
  description: string
  endpoint: string
  idKey: string // usually "id"
  listColumns: Array<{ key: string; label: string }>
  createFields: CrudField[]
  updateFields: CrudField[]
}

export const CRUD_RESOURCES: Record<string, CrudResourceConfig> = {
  schools: {
    title: 'Schools',
    description: 'Create and manage schools.',
    endpoint: '/api/v1/admin/schools',
    idKey: 'id',
    listColumns: [
      { key: 'id', label: 'ID' },
      { key: 'code', label: 'Code' },
      { key: 'name', label: 'Name' },
    ],
    createFields: [
      { key: 'code', label: 'Code', type: 'text', required: true, placeholder: 'CSE' },
      { key: 'name', label: 'Name', type: 'text', required: true, placeholder: 'School of Computer Science' },
    ],
    updateFields: [
      { key: 'code', label: 'Code', type: 'text' },
      { key: 'name', label: 'Name', type: 'text' },
    ],
  },

  programs: {
    title: 'Programs',
    description: 'Create and manage programs (B.Tech, M.Tech, etc.).',
    endpoint: '/api/v1/admin/programs',
    idKey: 'id',
    listColumns: [
      { key: 'id', label: 'ID' },
      { key: 'code', label: 'Code' },
      { key: 'name', label: 'Name' },
      { key: 'level', label: 'Level' },
      { key: 'school_name', label: 'School' },
    ],
    createFields: [
      { key: 'code', label: 'Code', type: 'text', required: true, placeholder: 'BTECH-CSE' },
      { key: 'name', label: 'Name', type: 'text', required: true, placeholder: 'B.Tech Computer Science' },
      {
        key: 'level',
        label: 'Level',
        type: 'select',
        required: true,
        options: [
          { label: 'Undergraduate', value: 'undergraduate' },
          { label: 'Postgraduate', value: 'postgraduate' },
          { label: 'PhD', value: 'phd' },
        ],
      },
      {
        key: 'school_id',
        label: 'School',
        type: 'select',
        required: true,
        optionsFromEndpoint: '/api/v1/admin/schools',
        optionLabelKey: 'name',
        optionValueKey: 'id',
      },
    ],
    updateFields: [
      { key: 'code', label: 'Code', type: 'text' },
      { key: 'name', label: 'Name', type: 'text' },
      {
        key: 'level',
        label: 'Level',
        type: 'select',
        options: [
          { label: 'Undergraduate', value: 'undergraduate' },
          { label: 'Postgraduate', value: 'postgraduate' },
          { label: 'PhD', value: 'phd' },
        ],
      },
      {
        key: 'school_id',
        label: 'School',
        type: 'select',
        optionsFromEndpoint: '/api/v1/admin/schools',
        optionLabelKey: 'name',
        optionValueKey: 'id',
      },
    ],
  },

  courses: {
    title: 'Courses',
    description: 'Create and manage courses.',
    endpoint: '/api/v1/admin/courses',
    idKey: 'id',
    listColumns: [
      { key: 'id', label: 'ID' },
      { key: 'code', label: 'Code' },
      { key: 'title', label: 'Title' },
      { key: 'credits', label: 'Credits' },
      { key: 'school_name', label: 'School' },
    ],
    createFields: [
      { key: 'code', label: 'Code', type: 'text', required: true, placeholder: 'CS101' },
      { key: 'title', label: 'Title', type: 'text', required: true, placeholder: 'Introduction to Programming' },
      { key: 'credits', label: 'Credits', type: 'number', required: true, placeholder: '3' },
      {
        key: 'program_id',
        label: 'Program',
        type: 'select',
        required: true,
        optionsFromEndpoint: '/api/v1/admin/programs',
        optionLabelKey: 'display_name',
        optionValueKey: 'id',
      },
    ],
    updateFields: [
      { key: 'code', label: 'Code', type: 'text' },
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'credits', label: 'Credits', type: 'number' },
      {
        key: 'program_id',
        label: 'Program',
        type: 'select',
        optionsFromEndpoint: '/api/v1/admin/programs',
        optionLabelKey: 'display_name',
        optionValueKey: 'id',
      },
    ],
  },

  students: {
    title: 'Students',
    description: 'Create and manage student records.',
    endpoint: '/api/v1/admin/students',
    idKey: 'id',
    listColumns: [
      { key: 'id', label: 'ID' },
      { key: 'student_id', label: 'Student ID' },
      { key: 'full_name', label: 'Full Name' },
      { key: 'email', label: 'Email' },
      { key: 'status', label: 'Status' },
      { key: 'program_id', label: 'Program ID' },
    ],
    createFields: [
      { key: 'student_id', label: 'Student ID', type: 'text', required: true, placeholder: 'REG2026001' },
      { key: 'full_name', label: 'Full Name', type: 'text', required: true, placeholder: 'Jane Doe' },
      { key: 'email', label: 'Email', type: 'email', required: true, placeholder: 'jane@uni.edu' },
      {
        key: 'status',
        label: 'Status',
        type: 'select',
        required: true,
        options: [
          { label: 'Active', value: 'active' },
          { label: 'Inactive', value: 'inactive' },
          { label: 'Graduated', value: 'graduated' },
        ],
      },
      { key: 'program_id', label: 'Program ID', type: 'number', required: true, placeholder: '1' },
    ],
    updateFields: [
      { key: 'student_id', label: 'Student ID', type: 'text' },
      { key: 'full_name', label: 'Full Name', type: 'text' },
      { key: 'email', label: 'Email', type: 'email' },
      {
        key: 'status',
        label: 'Status',
        type: 'select',
        options: [
          { label: 'Active', value: 'active' },
          { label: 'Inactive', value: 'inactive' },
          { label: 'Graduated', value: 'graduated' },
        ],
      },
      { key: 'program_id', label: 'Program ID', type: 'number' },
    ],
  },
}

export async function crudList(endpoint: string) {
  const res = await apiClient.get(endpoint)
  return res.data
}

export async function crudCreate(endpoint: string, payload: any) {
  const res = await apiClient.post(endpoint, payload)
  return res.data
}

export async function crudUpdate(endpoint: string, id: number, payload: any) {
  const res = await apiClient.put(`${endpoint}/${id}`, payload)
  return res.data
}

export async function crudDelete(endpoint: string, id: number) {
  await apiClient.delete(`${endpoint}/${id}`)
}

