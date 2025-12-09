'use client'

import { Target, Plus, Check, Flame } from 'lucide-react'
import { useState } from 'react'

interface Habit {
  id: string
  name: string
  description: string
  color: string
  frequency: 'daily' | 'weekly'
  streak: number
  completedToday: boolean
  weekProgress: boolean[]
}

export default function HabitTracking() {
  const [habits] = useState<Habit[]>([
    {
      id: '1',
      name: 'Morning Workout',
      description: '30 minutes of exercise',
      color: 'from-purple-500 to-purple-600',
      frequency: 'daily',
      streak: 28,
      completedToday: true,
      weekProgress: [true, true, true, true, true, true, true]
    },
    {
      id: '2',
      name: 'Drink 8 Glasses of Water',
      description: 'Stay hydrated throughout the day',
      color: 'from-blue-500 to-blue-600',
      frequency: 'daily',
      streak: 45,
      completedToday: true,
      weekProgress: [true, true, true, true, true, true, true]
    },
    {
      id: '3',
      name: 'Log All Meals',
      description: 'Track breakfast, lunch, and dinner',
      color: 'from-teal-500 to-teal-600',
      frequency: 'daily',
      streak: 12,
      completedToday: false,
      weekProgress: [true, true, false, true, true, true, false]
    },
    {
      id: '4',
      name: 'Meditation',
      description: '10 minutes of mindfulness',
      color: 'from-orange-500 to-orange-600',
      frequency: 'daily',
      streak: 7,
      completedToday: true,
      weekProgress: [true, true, true, true, true, true, true]
    },
    {
      id: '5',
      name: 'Meal Prep',
      description: 'Prepare meals for the week',
      color: 'from-pink-500 to-pink-600',
      frequency: 'weekly',
      streak: 4,
      completedToday: true,
      weekProgress: [false, false, false, false, false, false, true]
    },
  ])

  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const totalHabits = habits.length
  const completedToday = habits.filter(h => h.completedToday).length
  const completionRate = (completedToday / totalHabits) * 100
  const longestStreak = Math.max(...habits.map(h => h.streak))

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Habit Tracking</h1>
          <p className="text-gray-500 mt-1">Build healthy habits, one day at a time</p>
        </div>
        <button className="px-6 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-colors flex items-center gap-2">
          <Plus size={20} />
          New Habit
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white">
          <Target size={32} className="mb-3" />
          <div className="text-3xl font-bold">{completedToday}/{totalHabits}</div>
          <div className="text-sm text-white/80 mt-1">Completed Today</div>
          <div className="mt-3 w-full bg-white/20 rounded-full h-2">
            <div
              className="bg-white rounded-full h-2"
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6">
          <Flame className="text-orange-500 mb-3" size={32} />
          <div className="text-3xl font-bold text-gray-900">{longestStreak}</div>
          <div className="text-sm text-gray-500 mt-1">Longest Streak</div>
        </div>

        <div className="bg-white rounded-2xl p-6">
          <Check className="text-green-500 mb-3" size={32} />
          <div className="text-3xl font-bold text-gray-900">{completionRate.toFixed(0)}%</div>
          <div className="text-sm text-gray-500 mt-1">Completion Rate</div>
        </div>

        <div className="bg-white rounded-2xl p-6">
          <div className="text-sm text-gray-500 mb-3">This Week</div>
          <div className="text-3xl font-bold text-gray-900">35/35</div>
          <div className="text-sm text-gray-500 mt-1">Perfect Week!</div>
        </div>
      </div>

      {/* Habits List */}
      <div className="space-y-4">
        {habits.map((habit) => (
          <div key={habit.id} className="bg-white rounded-2xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-4">
                <button
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${habit.color} flex items-center justify-center text-white hover:scale-105 transition-transform ${
                    habit.completedToday ? '' : 'opacity-50'
                  }`}
                >
                  {habit.completedToday && <Check size={24} />}
                </button>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{habit.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{habit.description}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Flame className="text-orange-500" size={16} />
                    <span className="text-sm font-semibold text-gray-900">{habit.streak} day streak</span>
                    <span className="text-xs text-gray-500 capitalize">• {habit.frequency}</span>
                  </div>
                </div>
              </div>

              {habit.completedToday && (
                <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                  Completed
                </div>
              )}
            </div>

            {/* Weekly Progress */}
            <div className="mt-6 pt-4 border-t border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-gray-600">This Week</span>
                <span className="text-sm text-gray-500">
                  {habit.weekProgress.filter(Boolean).length}/{habit.weekProgress.length} days
                </span>
              </div>
              <div className="grid grid-cols-7 gap-2">
                {weekDays.map((day, index) => (
                  <div key={index} className="text-center">
                    <div className="text-xs text-gray-500 mb-1">{day}</div>
                    <div
                      className={`w-full h-10 rounded-lg flex items-center justify-center ${
                        habit.weekProgress[index]
                          ? `bg-gradient-to-br ${habit.color} text-white`
                          : 'bg-gray-100 text-gray-400'
                      }`}
                    >
                      {habit.weekProgress[index] && <Check size={16} />}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
