'use client'

import { useAuth } from '@/contexts/AuthContext'

export default function StudentDashboard() {
  const { user } = useAuth()

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="border-4 border-dashed border-gray-200 rounded-lg p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Student Dashboard</h1>
        <p className="text-gray-600 mb-6">
          Welcome, {user?.full_name}! You have student access.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-2">My Courses</h2>
            <p className="text-gray-600">View your enrolled courses</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-2">Grades</h2>
            <p className="text-gray-600">View your grades and transcripts</p>
          </div>
        </div>
      </div>
    </div>
  )
}
