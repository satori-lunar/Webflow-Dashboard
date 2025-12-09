'use client'

import { BookOpen, Plus, Search, Smile, Meh, Frown } from 'lucide-react'
import { useState } from 'react'

interface JournalEntry {
  id: string
  title: string
  content: string
  date: Date
  mood: 'great' | 'good' | 'okay' | 'bad' | 'terrible'
  tags: string[]
}

export default function Journal() {
  const [entries] = useState<JournalEntry[]>([
    {
      id: '1',
      title: 'Great Workout Day!',
      content: 'Had an amazing HIIT session today. Felt energized throughout and managed to complete all sets. Also stayed within my calorie goal!',
      date: new Date('2024-12-08'),
      mood: 'great',
      tags: ['workout', 'energy', 'goals']
    },
    {
      id: '2',
      title: 'Challenging Day',
      content: 'Struggled with cravings today but managed to stay on track. Did some meditation which helped.',
      date: new Date('2024-12-07'),
      mood: 'okay',
      tags: ['challenges', 'mindfulness']
    },
    {
      id: '3',
      title: 'New PR!',
      content: 'Set a new personal record in my strength training. Feeling proud and motivated to keep going!',
      date: new Date('2024-12-06'),
      mood: 'great',
      tags: ['achievement', 'strength', 'motivation']
    },
  ])

  const getMoodIcon = (mood: string) => {
    switch (mood) {
      case 'great':
        return <Smile className="text-green-500" size={24} />
      case 'good':
        return <Smile className="text-blue-500" size={24} />
      case 'okay':
        return <Meh className="text-yellow-500" size={24} />
      case 'bad':
        return <Frown className="text-orange-500" size={24} />
      case 'terrible':
        return <Frown className="text-red-500" size={24} />
      default:
        return <Meh className="text-gray-500" size={24} />
    }
  }

  const getMoodColor = (mood: string) => {
    switch (mood) {
      case 'great':
        return 'bg-green-100 text-green-700 border-green-200'
      case 'good':
        return 'bg-blue-100 text-blue-700 border-blue-200'
      case 'okay':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200'
      case 'bad':
        return 'bg-orange-100 text-orange-700 border-orange-200'
      case 'terrible':
        return 'bg-red-100 text-red-700 border-red-200'
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Journal</h1>
          <p className="text-gray-500 mt-1">Document your health journey</p>
        </div>
        <button className="px-6 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-colors flex items-center gap-2">
          <Plus size={20} />
          New Entry
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6">
          <BookOpen className="text-purple-600 mb-3" size={24} />
          <div className="text-3xl font-bold text-gray-900">127</div>
          <div className="text-sm text-gray-500 mt-1">Total Entries</div>
        </div>

        <div className="bg-white rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <Smile className="text-green-500" size={24} />
          </div>
          <div className="text-3xl font-bold text-gray-900">28</div>
          <div className="text-sm text-gray-500 mt-1">Current Streak</div>
        </div>

        <div className="bg-white rounded-2xl p-6">
          <div className="text-sm text-gray-500 mb-3">This Month</div>
          <div className="text-3xl font-bold text-gray-900">23</div>
          <div className="text-sm text-gray-500 mt-1">Entries</div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white">
          <div className="text-sm text-white/80 mb-3">Mood Average</div>
          <div className="flex items-center gap-2">
            <Smile size={32} />
            <span className="text-3xl font-bold">Good</span>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl p-4">
        <div className="flex items-center gap-4">
          <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl">
            <Search size={20} className="text-gray-400" />
            <input
              type="text"
              placeholder="Search entries..."
              className="flex-1 bg-transparent border-none outline-none text-gray-900"
            />
          </div>
          <button className="px-6 py-3 bg-gray-100 text-gray-900 rounded-xl font-medium hover:bg-gray-200 transition-colors">
            Filter
          </button>
        </div>
      </div>

      {/* Journal Entries */}
      <div className="space-y-4">
        {entries.map((entry) => (
          <div key={entry.id} className="bg-white rounded-2xl p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                {getMoodIcon(entry.mood)}
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{entry.title}</h3>
                  <p className="text-sm text-gray-500">
                    {entry.date.toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </p>
                </div>
              </div>
              <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getMoodColor(entry.mood)}`}>
                {entry.mood}
              </div>
            </div>

            <p className="text-gray-700 mb-4">{entry.content}</p>

            <div className="flex items-center gap-2">
              {entry.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
