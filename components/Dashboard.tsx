'use client'

import Sidebar from './Sidebar'
import DashboardHeader from './DashboardHeader'
import DashboardOverview from './DashboardOverview'
import CalendarWidget from './CalendarWidget'

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#f5f5f0]">
      <Sidebar />

      <main className="lg:ml-64 min-h-screen">
        <div className="max-w-[1400px] mx-auto p-4 lg:p-8 pt-20 lg:pt-8">
          <DashboardHeader />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <DashboardOverview />
            </div>

            {/* Right Sidebar */}
            <div className="lg:col-span-1">
              <CalendarWidget />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
