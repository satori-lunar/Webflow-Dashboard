'use client'

import { Search, Bell, Plus } from 'lucide-react'
import { useState } from 'react'

export default function DashboardHeader() {
  const [currentDate] = useState(new Date())

  const formatDate = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }
    return date.toLocaleDateString('en-US', options)
  }

  return (
    <header className="flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Hello, Sara</h1>
        <p className="text-gray-500 mt-1">Today is {formatDate(currentDate)}</p>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-3 hover:bg-white rounded-xl transition-colors">
          <Search size={20} className="text-gray-600" />
        </button>

        <button className="px-6 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-colors flex items-center gap-2">
          <Plus size={20} />
          Add New Entry
        </button>

        <button className="p-3 hover:bg-white rounded-xl transition-colors">
          <Bell size={20} className="text-gray-600" />
        </button>
      </div>
    </header>
  )
}
