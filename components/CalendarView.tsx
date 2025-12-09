'use client'

import { Calendar as CalendarIcon, Plus, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'

interface CalendarEvent {
  id: string
  title: string
  description: string
  startTime: Date
  endTime: Date
  type: 'class' | 'meal' | 'workout' | 'other'
  color: string
}

export default function CalendarView() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(new Date())

  const events: CalendarEvent[] = [
    {
      id: '1',
      title: 'Morning Yoga',
      description: 'Beginner flow class',
      startTime: new Date('2024-12-09T10:00:00'),
      endTime: new Date('2024-12-09T11:00:00'),
      type: 'class',
      color: 'bg-purple-500'
    },
    {
      id: '2',
      title: 'Lunch Meal Prep',
      description: 'Prepare healthy lunch',
      startTime: new Date('2024-12-09T13:00:00'),
      endTime: new Date('2024-12-09T13:30:00'),
      type: 'meal',
      color: 'bg-teal-500'
    },
    {
      id: '3',
      title: 'HIIT Training',
      description: 'High intensity cardio',
      startTime: new Date('2024-12-10T17:00:00'),
      endTime: new Date('2024-12-10T18:00:00'),
      type: 'workout',
      color: 'bg-orange-500'
    },
  ]

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    return { daysInMonth, startingDayOfWeek, firstDay, lastDay }
  }

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentDate)

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))
  }

  const getEventsForDate = (date: Date) => {
    return events.filter(event => {
      const eventDate = new Date(event.startTime)
      return eventDate.toDateString() === date.toDateString()
    })
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
  }

  const selectedDateEvents = getEventsForDate(selectedDate)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Calendar</h1>
          <p className="text-gray-500 mt-1">Manage your health schedule</p>
        </div>
        <button className="px-6 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-colors flex items-center gap-2">
          <Plus size={20} />
          Add Event
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6">
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </h2>
            <div className="flex items-center gap-2">
              <button
                onClick={previousMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={nextMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-center text-sm font-semibold text-gray-600 pb-2">
                {day}
              </div>
            ))}

            {/* Empty cells for days before month starts */}
            {Array.from({ length: startingDayOfWeek }).map((_, index) => (
              <div key={`empty-${index}`} className="aspect-square" />
            ))}

            {/* Calendar days */}
            {Array.from({ length: daysInMonth }).map((_, index) => {
              const day = index + 1
              const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
              const isToday = date.toDateString() === new Date().toDateString()
              const isSelected = date.toDateString() === selectedDate.toDateString()
              const dayEvents = getEventsForDate(date)

              return (
                <button
                  key={day}
                  onClick={() => setSelectedDate(date)}
                  className={`aspect-square p-2 rounded-xl transition-all ${
                    isSelected
                      ? 'bg-purple-600 text-white'
                      : isToday
                      ? 'bg-purple-100 text-purple-900 font-semibold'
                      : 'hover:bg-gray-100'
                  }`}
                >
                  <div className="text-sm">{day}</div>
                  {dayEvents.length > 0 && !isSelected && (
                    <div className="flex justify-center gap-1 mt-1">
                      {dayEvents.slice(0, 3).map((event, i) => (
                        <div key={i} className={`w-1 h-1 rounded-full ${event.color}`} />
                      ))}
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Events Sidebar */}
        <div className="bg-white rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <CalendarIcon size={20} className="text-purple-600" />
            <h3 className="text-lg font-bold text-gray-900">
              {selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
            </h3>
          </div>

          {selectedDateEvents.length > 0 ? (
            <div className="space-y-3">
              {selectedDateEvents.map(event => (
                <div
                  key={event.id}
                  className={`p-4 rounded-xl ${event.color} bg-opacity-10 border-l-4 border-${event.color.split('-')[1]}-500`}
                >
                  <div className="font-semibold text-gray-900">{event.title}</div>
                  <div className="text-sm text-gray-600 mt-1">{event.description}</div>
                  <div className="text-xs text-gray-500 mt-2">
                    {formatTime(event.startTime)} - {formatTime(event.endTime)}
                  </div>
                  <div className="mt-2">
                    <span className="text-xs px-2 py-1 bg-white bg-opacity-50 rounded-full capitalize">
                      {event.type}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <CalendarIcon size={48} className="mx-auto mb-3 opacity-30" />
              <p>No events scheduled</p>
            </div>
          )}

          {/* Quick Add Buttons */}
          <div className="mt-6 pt-6 border-t border-gray-100 space-y-2">
            <button className="w-full px-4 py-3 bg-purple-100 text-purple-700 rounded-xl font-medium hover:bg-purple-200 transition-colors">
              Schedule Class
            </button>
            <button className="w-full px-4 py-3 bg-teal-100 text-teal-700 rounded-xl font-medium hover:bg-teal-200 transition-colors">
              Plan Meal
            </button>
            <button className="w-full px-4 py-3 bg-orange-100 text-orange-700 rounded-xl font-medium hover:bg-orange-200 transition-colors">
              Add Workout
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
