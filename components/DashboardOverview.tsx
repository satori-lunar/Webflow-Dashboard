'use client'

import { Scale, BookOpen, Trophy, Apple, Target, Activity, TrendingUp, TrendingDown } from 'lucide-react'
import { MoreVertical, Users } from 'lucide-react'

export default function DashboardOverview() {
  const statCards = [
    {
      title: 'Weight Progress',
      value: '165 lbs',
      change: -5,
      target: '160 lbs',
      progress: 75,
      color: 'from-purple-500 to-purple-600',
      icon: <Scale className="text-white" size={20} />,
      members: 3
    },
    {
      title: 'Nutrition Tracking',
      value: '1,850 cal',
      change: 0,
      target: '2,000 cal',
      progress: 92,
      color: 'from-teal-400 to-teal-500',
      icon: <Apple className="text-white" size={20} />,
      members: 1
    },
    {
      title: 'Habit Streak',
      value: '28 days',
      change: 7,
      target: '30 days',
      progress: 93,
      color: 'from-orange-400 to-orange-500',
      icon: <Target className="text-white" size={20} />,
      members: 5
    }
  ]

  const todayTasks = [
    {
      title: 'Morning Workout',
      subtitle: '30 min cardio session',
      color: 'border-l-orange-500',
      completed: false
    },
    {
      title: 'Log Breakfast',
      subtitle: 'Track morning nutrition',
      color: 'border-l-purple-500',
      completed: false
    },
    {
      title: 'Evening Walk',
      subtitle: '10,000 steps goal',
      color: 'border-l-teal-500',
      completed: true
    }
  ]

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((card, index) => (
          <div
            key={index}
            className={`rounded-2xl bg-gradient-to-br ${card.color} p-6 text-white relative overflow-hidden`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[...Array(card.members)].map((_, i) => (
                    <div
                      key={i}
                      className="w-6 h-6 rounded-full bg-white/30 border-2 border-white flex items-center justify-center text-xs"
                    >
                      {i + 1}
                    </div>
                  ))}
                </div>
                <span className="text-sm font-medium">+{card.members}</span>
              </div>
              <button className="p-1 hover:bg-white/10 rounded-lg transition-colors">
                <MoreVertical size={18} />
              </button>
            </div>

            <div className="mb-4">
              <h3 className="text-xl font-bold mb-1">{card.title}</h3>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold">{card.value}</span>
                {card.change !== 0 && (
                  <span className="flex items-center text-sm bg-white/20 px-2 py-0.5 rounded-full">
                    {card.change > 0 ? (
                      <TrendingUp size={14} className="mr-1" />
                    ) : (
                      <TrendingDown size={14} className="mr-1" />
                    )}
                    {Math.abs(card.change)} lbs
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="opacity-90">Goal: {card.target}</span>
                <span className="font-semibold">{card.progress}%</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div
                  className="bg-white rounded-full h-2 transition-all"
                  style={{ width: `${card.progress}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tasks and Statistics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Tasks */}
        <div className="bg-white rounded-2xl p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Tasks for today</h2>
          <div className="space-y-4">
            {todayTasks.map((task, index) => (
              <div
                key={index}
                className={`flex items-center gap-4 p-4 border-l-4 ${task.color} bg-gray-50 rounded-lg`}
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  className="w-5 h-5 rounded border-2 border-gray-300"
                  readOnly
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{task.title}</h3>
                  <p className="text-sm text-gray-500">{task.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Statistics */}
        <div className="bg-white rounded-2xl p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Statistics</h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-xl">
              <div className="text-3xl font-bold text-gray-900">28 h</div>
              <div className="text-sm text-gray-500 mt-1">Active time</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-xl">
              <div className="text-3xl font-bold text-gray-900">18</div>
              <div className="text-sm text-gray-500 mt-1">Completed</div>
            </div>
            <div className="text-center p-4 bg-purple-100 rounded-xl">
              <div className="w-8 h-8 rounded-full bg-purple-600 mx-auto mb-2 flex items-center justify-center">
                <Trophy size={16} className="text-white" />
              </div>
              <div className="text-sm text-gray-600">New badge!</div>
            </div>
          </div>

          <div className="mt-6 p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-3xl font-bold text-gray-900">$9.99 <span className="text-lg font-normal text-gray-500">p/m</span></div>
                <h3 className="font-semibold text-gray-900 mt-2">Pro Plan</h3>
                <p className="text-sm text-gray-600">More productivity with premium!</p>
              </div>
              <div className="w-20 h-20">
                <Activity className="text-purple-600" size={80} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
