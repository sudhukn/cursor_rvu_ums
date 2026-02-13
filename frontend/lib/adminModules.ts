export type AdminModuleCategory =
  | 'Admissions'
  | 'Academics'
  | 'People'
  | 'Operations'
  | 'Finance'
  | 'Resources'
  | 'Communication'
  | 'Compliance'
  | 'Reports'
  | 'System'

export type AdminModule = {
  id: string
  title: string
  description: string
  category: AdminModuleCategory
  href: string
}

export const ADMIN_MODULES: AdminModule[] = [
  // Admissions
  {
    id: 'admissions',
    title: 'Admissions',
    description: 'Applications, offers, enrollment pipeline, quotas',
    category: 'Admissions',
    href: '/dashboard/admin/admissions',
  },
  {
    id: 'student-onboarding',
    title: 'Student Onboarding',
    description: 'Document verification, ID cards, orientation checklists',
    category: 'Admissions',
    href: '/dashboard/admin/student-onboarding',
  },

  // Academics
  {
    id: 'schools',
    title: 'Schools',
    description: 'Schools, chairs, faculty mapping',
    category: 'Academics',
    href: '/dashboard/admin/schools',
  },
  {
    id: 'programs',
    title: 'Programs',
    description: 'Degrees/programs, batches, semesters/terms',
    category: 'Academics',
    href: '/dashboard/admin/programs',
  },
  {
    id: 'courses',
    title: 'Courses & Curriculum',
    description: 'Courses, prerequisites, curriculum and outcomes',
    category: 'Academics',
    href: '/dashboard/admin/courses',
  },
  {
    id: 'sections',
    title: 'Sections & Offerings',
    description: 'Course offerings, sections, capacity, allocations',
    category: 'Academics',
    href: '/dashboard/admin/sections',
  },
  {
    id: 'enrollments',
    title: 'Enrollments',
    description: 'Add/drop, registrations, academic history',
    category: 'Academics',
    href: '/dashboard/admin/enrollments',
  },
  {
    id: 'timetable',
    title: 'Timetable',
    description: 'Class schedules, constraints, conflicts',
    category: 'Academics',
    href: '/dashboard/admin/timetable',
  },
  {
    id: 'attendance',
    title: 'Attendance',
    description: 'Attendance policies, tracking, reports',
    category: 'Academics',
    href: '/dashboard/admin/attendance',
  },
  {
    id: 'exams',
    title: 'Exams & Assessments',
    description: 'Exam schedules, halls, invigilation, assessments',
    category: 'Academics',
    href: '/dashboard/admin/exams',
  },
  {
    id: 'grades',
    title: 'Grades & Transcripts',
    description: 'Grading schemas, results publishing, transcripts',
    category: 'Academics',
    href: '/dashboard/admin/grades',
  },
  {
    id: 'academic-calendar',
    title: 'Academic Calendar',
    description: 'Term dates, holidays, events, deadlines',
    category: 'Academics',
    href: '/dashboard/admin/academic-calendar',
  },

  // People
  {
    id: 'students',
    title: 'Students',
    description: 'Student profiles, status, guardians, health info',
    category: 'People',
    href: '/dashboard/admin/students',
  },
  {
    id: 'faculty',
    title: 'Faculty',
    description: 'Faculty profiles, workload, assignments',
    category: 'People',
    href: '/dashboard/admin/faculty',
  },
  {
    id: 'staff',
    title: 'Staff',
    description: 'Staff profiles, departments, responsibilities',
    category: 'People',
    href: '/dashboard/admin/staff',
  },
  {
    id: 'users-roles',
    title: 'Users, Roles & Permissions',
    description: 'User accounts, RBAC, access reviews',
    category: 'People',
    href: '/dashboard/admin/users-roles',
  },

  // Operations
  {
    id: 'hostel',
    title: 'Hostel / Accommodation',
    description: 'Rooms, allocations, vacating, rules, fines',
    category: 'Operations',
    href: '/dashboard/admin/hostel',
  },
  {
    id: 'transport',
    title: 'Transport',
    description: 'Routes, buses, passes, tracking, maintenance',
    category: 'Operations',
    href: '/dashboard/admin/transport',
  },
  {
    id: 'events',
    title: 'Events',
    description: 'Campus events, registrations, check-in',
    category: 'Operations',
    href: '/dashboard/admin/events',
  },
  {
    id: 'helpdesk',
    title: 'Helpdesk / Support',
    description: 'Tickets, SLAs, triage, knowledge base',
    category: 'Operations',
    href: '/dashboard/admin/helpdesk',
  },

  // Finance
  {
    id: 'fees',
    title: 'Fees & Billing',
    description: 'Fee plans, invoices, waivers, late fees',
    category: 'Finance',
    href: '/dashboard/admin/fees',
  },
  {
    id: 'payments',
    title: 'Payments',
    description: 'Receipts, reconciliations, gateways, refunds',
    category: 'Finance',
    href: '/dashboard/admin/payments',
  },
  {
    id: 'scholarships',
    title: 'Scholarships / Financial Aid',
    description: 'Eligibility, approvals, disbursements',
    category: 'Finance',
    href: '/dashboard/admin/scholarships',
  },
  {
    id: 'payroll',
    title: 'Payroll (Optional)',
    description: 'Salary structures, payslips, deductions',
    category: 'Finance',
    href: '/dashboard/admin/payroll',
  },

  // Resources
  {
    id: 'library',
    title: 'Library',
    description: 'Catalog, issues/returns, fines, e-resources',
    category: 'Resources',
    href: '/dashboard/admin/library',
  },
  {
    id: 'rooms',
    title: 'Rooms & Assets',
    description: 'Rooms, labs, equipment, allocations',
    category: 'Resources',
    href: '/dashboard/admin/rooms',
  },
  {
    id: 'inventory',
    title: 'Inventory & Procurement (Optional)',
    description: 'Vendors, purchase orders, stock',
    category: 'Resources',
    href: '/dashboard/admin/inventory',
  },
  {
    id: 'documents',
    title: 'Documents',
    description: 'Student documents, templates, certificates',
    category: 'Resources',
    href: '/dashboard/admin/documents',
  },

  // Communication
  {
    id: 'announcements',
    title: 'Announcements',
    description: 'Broadcast notices, targeted messages',
    category: 'Communication',
    href: '/dashboard/admin/announcements',
  },
  {
    id: 'messaging',
    title: 'Messaging',
    description: 'Email/SMS/WhatsApp integrations and templates',
    category: 'Communication',
    href: '/dashboard/admin/messaging',
  },

  // Compliance
  {
    id: 'audit-logs',
    title: 'Audit Logs',
    description: 'Track activity, access, changes',
    category: 'Compliance',
    href: '/dashboard/admin/audit-logs',
  },
  {
    id: 'data-privacy',
    title: 'Data Privacy (Optional)',
    description: 'Retention, consent, exports, anonymization',
    category: 'Compliance',
    href: '/dashboard/admin/data-privacy',
  },

  // Reports
  {
    id: 'reports',
    title: 'Reports & Analytics',
    description: 'KPIs, dashboards, exports, BI',
    category: 'Reports',
    href: '/dashboard/admin/reports',
  },

  // System
  {
    id: 'settings',
    title: 'System Settings',
    description: 'Institution profile, branding, policies',
    category: 'System',
    href: '/dashboard/admin/settings',
  },
  {
    id: 'integrations',
    title: 'Integrations',
    description: 'SSO, payment gateways, LMS, HRMS',
    category: 'System',
    href: '/dashboard/admin/integrations',
  },
]

export const ADMIN_CATEGORIES: AdminModuleCategory[] = [
  'Admissions',
  'Academics',
  'People',
  'Operations',
  'Finance',
  'Resources',
  'Communication',
  'Compliance',
  'Reports',
  'System',
]

