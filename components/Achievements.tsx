'use client'

import { Trophy, Award, Star, Target, Zap, Crown, Lock } from 'lucide-react'
import { useState } from 'react'

interface Badge {
  id: string
  name: string
  description: string
  icon: React.ReactNode
  category: string
  unlocked: boolean
  unlockedAt?: Date
  progress?: number
  target?: number
  color: string
}

export default function Achievements() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const badges: Badge[] = [
    {
      id: '1',
      name: 'First Steps',
      description: 'Complete your first workout',
      icon: <Star size={32} />,
      category: 'classes',
      unlocked: true,
      unlockedAt: new Date('2024-10-01'),
      color: 'from-yellow-400 to-yellow-500'
    },
    {
      id: '2',
      name: 'Weight Warrior',
      description: 'Log your weight for 7 consecutive days',
      icon: <Trophy size={32} />,
      category: 'weight',
      unlocked: true,
      unlockedAt: new Date('2024-10-15'),
      color: 'from-purple-400 to-purple-500'
    },
    {
      id: '3',
      name: 'Nutrition Master',
      description: 'Track all meals for 30 days',
      icon: <Award size={32} />,
      category: 'nutrition',
      unlocked: false,
      progress: 18,
      target: 30,
      color: 'from-green-400 to-green-500'
    },
    {
      id: '4',
      name: 'Habit Hero',
      description: 'Complete all daily habits for 21 days',
      icon: <Target size={32} />,
      category: 'habits',
      unlocked: false,
      progress: 14,
      target: 21,
      color: 'from-blue-400 to-blue-500'
    },
    {
      id: '5',
      name: 'Journal Journey',
      description: 'Write 100 journal entries',
      icon: <Zap size={32} />,
      category: 'journal',
      unlocked: true,
      unlockedAt: new Date('2024-11-20'),
      color: 'from-orange-400 to-orange-500'
    },
    {
      id: '6',
      name: 'Class Champion',
      description: 'Complete 50 fitness classes',
      icon: <Crown size={32} />,
      category: 'classes',
      unlocked: false,
      progress: 32,
      target: 50,
      color: 'from-pink-400 to-pink-500'
    },
  ]

  const categories = [
    { id: 'all', name: 'All Badges', count: badges.length },
    { id: 'weight', name: 'Weight', count: badges.filter(b => b.category === 'weight').length },
    { id: 'nutrition', name: 'Nutrition', count: badges.filter(b => b.category === 'nutrition').length },
    { id: 'habits', name: 'Habits', count: badges.filter(b => b.category === 'habits').length },
    { id: 'classes', name: 'Classes', count: badges.filter(b => b.category === 'classes').length },
    { id: 'journal', name: 'Journal', count: badges.filter(b => b.category === 'journal').length },
  ]

  const filteredBadges = selectedCategory === 'all'
    ? badges
    : badges.filter(b => b.category === selectedCategory)

  const unlockedCount = badges.filter(b => b.unlocked).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Achievements</h1>
          <p className="text-gray-500 mt-1">Track your progress and earn badges</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white">
          <Trophy size={32} className="mb-3" />
          <div className="text-3xl font-bold">{unlockedCount}/{badges.length}</div>
          <div className="text-sm text-white/80 mt-1">Badges Earned</div>
        </div>

        <div className="bg-white rounded-2xl p-6">
          <Award className="text-yellow-500 mb-3" size={32} />
          <div className="text-3xl font-bold text-gray-900">Gold</div>
          <div className="text-sm text-gray-500 mt-1">Current Rank</div>
        </div>

        <div className="bg-white rounded-2xl p-6">
          <Star className="text-orange-500 mb-3" size={32} />
          <div className="text-3xl font-bold text-gray-900">1,247</div>
          <div className="text-sm text-gray-500 mt-1">Total Points</div>
        </div>

        <div className="bg-white rounded-2xl p-6">
          <Zap className="text-blue-500 mb-3" size={32} />
          <div className="text-3xl font-bold text-gray-900">28</div>
          <div className="text-sm text-gray-500 mt-1">Day Streak</div>
        </div>
      </div>

      {/* Categories */}
      <div className="bg-white rounded-2xl p-4">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-xl font-medium whitespace-nowrap transition-colors ${
                selectedCategory === category.id
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {category.name} ({category.count})
            </button>
          ))}
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBadges.map((badge) => (
          <div
            key={badge.id}
            className={`bg-white rounded-2xl p-6 border-2 transition-all ${
              badge.unlocked
                ? 'border-gray-200 hover:shadow-lg'
                : 'border-gray-100 opacity-75'
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${badge.color} flex items-center justify-center text-white ${
                  !badge.unlocked && 'opacity-50 grayscale'
                }`}
              >
                {badge.unlocked ? badge.icon : <Lock size={32} />}
              </div>
              {badge.unlocked && (
                <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                  Unlocked
                </div>
              )}
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-2">{badge.name}</h3>
            <p className="text-sm text-gray-600 mb-4">{badge.description}</p>

            {badge.unlocked ? (
              <div className="text-xs text-gray-500">
                Unlocked on {badge.unlockedAt?.toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </div>
            ) : (
              badge.progress !== undefined && badge.target && (
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-semibold text-gray-900">
                      {badge.progress}/{badge.target}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`bg-gradient-to-r ${badge.color} rounded-full h-2 transition-all`}
                      style={{ width: `${(badge.progress / badge.target) * 100}%` }}
                    />
                  </div>
                </div>
              )
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
