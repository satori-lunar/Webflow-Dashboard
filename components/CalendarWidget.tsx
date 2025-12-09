'use client'

import { Calendar, MoreHorizontal } from 'lucide-react'
import { useState } from 'react'

interface CalendarEvent {
  time: string
  title: string
  subtitle: string
  color: string
}

export default function CalendarWidget() {
  const [selectedDate] = useState('Oct 20, 2021')

  const events: { [key: string]: CalendarEvent[] } = {
    'Oct 20, 2021': [
      {
        time: '10:00',
        title: 'Yoga Class',
        subtitle: 'Beginner Flow',
        color: 'border-l-purple-500'
      },
      {
        time: '13:20',
        title: 'Meal Prep',
        subtitle: 'Lunch Planning',
        color: 'border-l-teal-500'
      }
    ],
    'Oct 21, 2021': [
      {
        time: '10:00',
        title: 'HIIT Training',
        subtitle: 'Cardio Blast',
        color: 'border-l-orange-500'
      },
      {
        time: '13:20',
        title: 'Nutrition Log',
        subtitle: 'Track Meals',
        color: 'border-l-purple-500'
      },
      {
        time: '10:00',
        title: 'Evening Walk',
        subtitle: '30 Minutes',
        color: 'border-l-teal-500'
      }
    ],
    'Oct 22, 2021': [
      {
        time: '10:00',
        title: 'Strength Training',
        subtitle: 'Upper Body',
        color: 'border-l-orange-500'
      },
      {
        time: '11:00',
        title: 'Pilates',
        subtitle: 'Core Focus',
        color: 'border-l-purple-500'
      }
    ]
  }

  const dates = Object.keys(events)
  const [currentDateIndex, setCurrentDateIndex] = useState(0)
  const currentDate = dates[currentDateIndex]

  return (
    <div className="bg-white rounded-2xl p-6 sticky top-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Calendar</h2>
        <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
          <Calendar size={20} className="text-gray-600" />
        </button>
      </div>

      <div className="space-y-8">
        {dates.map((date, index) => (
          <div key={date} className="border-b border-gray-100 pb-6 last:border-0">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">{date}</h3>
              <button className="p-1 hover:bg-gray-50 rounded transition-colors">
                <MoreHorizontal size={16} className="text-gray-400" />
              </button>
            </div>

            <div className="space-y-3">
              {events[date].map((event, eventIndex) => (
                <div
                  key={eventIndex}
                  className={`flex items-start gap-3 p-3 border-l-4 ${event.color} bg-gray-50 rounded-lg`}
                >
                  <div className="text-sm font-semibold text-gray-900 min-w-[50px]">
                    {event.time}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900">{event.subtitle}</div>
                    <div className="text-sm text-gray-600">{event.title}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
