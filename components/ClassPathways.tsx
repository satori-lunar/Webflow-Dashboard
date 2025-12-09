'use client'

import { Activity, Clock, TrendingUp, CheckCircle, PlayCircle, Lock } from 'lucide-react'
import { useState } from 'react'

interface ClassType {
  id: string
  name: string
  description: string
  duration: number
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  category: string
  caloriesBurned: number
  completed: boolean
}

interface Pathway {
  id: string
  name: string
  description: string
  goal: string
  totalClasses: number
  completedClasses: number
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  duration: number
  classes: ClassType[]
  color: string
}

export default function ClassPathways() {
  const [selectedPathway, setSelectedPathway] = useState<string>('1')

  const pathways: Pathway[] = [
    {
      id: '1',
      name: 'Weight Loss Journey',
      description: 'A comprehensive 12-week program designed to help you lose weight sustainably',
      goal: 'Lose 15-20 lbs in 12 weeks',
      totalClasses: 36,
      completedClasses: 12,
      difficulty: 'intermediate',
      duration: 12,
      color: 'from-purple-500 to-purple-600',
      classes: [
        {
          id: '1',
          name: 'HIIT Fundamentals',
          description: 'Learn the basics of high-intensity interval training',
          duration: 30,
          difficulty: 'beginner',
          category: 'Cardio',
          caloriesBurned: 350,
          completed: true
        },
        {
          id: '2',
          name: 'Full Body Strength',
          description: 'Build muscle and boost metabolism',
          duration: 45,
          difficulty: 'intermediate',
          category: 'Strength',
          caloriesBurned: 280,
          completed: true
        },
        {
          id: '3',
          name: 'Cardio Blast',
          description: 'High-energy cardio to maximize calorie burn',
          duration: 40,
          difficulty: 'intermediate',
          category: 'Cardio',
          caloriesBurned: 420,
          completed: false
        },
      ]
    },
    {
      id: '2',
      name: 'Strength Builder',
      description: 'Build lean muscle and increase overall strength',
      goal: 'Increase strength by 40%',
      totalClasses: 24,
      completedClasses: 8,
      difficulty: 'advanced',
      duration: 8,
      color: 'from-orange-500 to-orange-600',
      classes: []
    },
    {
      id: '3',
      name: 'Flexibility & Mobility',
      description: 'Improve flexibility, balance, and prevent injuries',
      goal: 'Master 20 yoga poses',
      totalClasses: 20,
      completedClasses: 5,
      difficulty: 'beginner',
      duration: 6,
      color: 'from-teal-500 to-teal-600',
      classes: []
    }
  ]

  const currentPathway = pathways.find(p => p.id === selectedPathway) || pathways[0]
  const progress = (currentPathway.completedClasses / currentPathway.totalClasses) * 100

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-green-100 text-green-700'
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-700'
      case 'advanced':
        return 'bg-red-100 text-red-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Class Pathways</h1>
          <p className="text-gray-500 mt-1">Structured programs to reach your fitness goals</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white">
          <Activity size={32} className="mb-3" />
          <div className="text-3xl font-bold">3</div>
          <div className="text-sm text-white/80 mt-1">Active Pathways</div>
        </div>

        <div className="bg-white rounded-2xl p-6">
          <CheckCircle className="text-green-500 mb-3" size={32} />
          <div className="text-3xl font-bold text-gray-900">25</div>
          <div className="text-sm text-gray-500 mt-1">Classes Completed</div>
        </div>

        <div className="bg-white rounded-2xl p-6">
          <Clock className="text-blue-500 mb-3" size={32} />
          <div className="text-3xl font-bold text-gray-900">18.5</div>
          <div className="text-sm text-gray-500 mt-1">Hours Trained</div>
        </div>

        <div className="bg-white rounded-2xl p-6">
          <TrendingUp className="text-orange-500 mb-3" size={32} />
          <div className="text-3xl font-bold text-gray-900">6,840</div>
          <div className="text-sm text-gray-500 mt-1">Calories Burned</div>
        </div>
      </div>

      {/* Pathway Selection */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {pathways.map((pathway) => (
          <button
            key={pathway.id}
            onClick={() => setSelectedPathway(pathway.id)}
            className={`bg-white rounded-2xl p-6 text-left transition-all ${
              selectedPathway === pathway.id
                ? 'ring-2 ring-purple-500 shadow-lg'
                : 'hover:shadow-md'
            }`}
          >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${pathway.color} mb-4 flex items-center justify-center text-white`}>
              <Activity size={24} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">{pathway.name}</h3>
            <p className="text-sm text-gray-600 mb-4">{pathway.description}</p>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Progress</span>
                <span className="font-semibold text-gray-900">
                  {pathway.completedClasses}/{pathway.totalClasses}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`bg-gradient-to-r ${pathway.color} rounded-full h-2`}
                  style={{ width: `${(pathway.completedClasses / pathway.totalClasses) * 100}%` }}
                />
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <span className={`px-2 py-1 rounded-lg text-xs font-semibold ${getDifficultyColor(pathway.difficulty)}`}>
                {pathway.difficulty}
              </span>
              <span className="text-xs text-gray-500">{pathway.duration} weeks</span>
            </div>
          </button>
        ))}
      </div>

      {/* Current Pathway Details */}
      <div className="bg-white rounded-2xl p-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{currentPathway.name}</h2>
            <p className="text-gray-600 mt-2">{currentPathway.description}</p>
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="text-purple-600" size={20} />
                <span className="text-sm font-medium text-gray-900">{currentPathway.goal}</span>
              </div>
              <span className={`px-3 py-1 rounded-lg text-sm font-semibold ${getDifficultyColor(currentPathway.difficulty)}`}>
                {currentPathway.difficulty}
              </span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold text-gray-900">{progress.toFixed(0)}%</div>
            <div className="text-sm text-gray-500 mt-1">Complete</div>
          </div>
        </div>

        {/* Classes List */}
        <div className="space-y-3">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Upcoming Classes</h3>
          {currentPathway.classes.map((classItem, index) => (
            <div
              key={classItem.id}
              className={`p-4 rounded-xl border-2 transition-all ${
                classItem.completed
                  ? 'bg-green-50 border-green-200'
                  : 'bg-gray-50 border-gray-200 hover:border-purple-300'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    classItem.completed
                      ? 'bg-green-500 text-white'
                      : 'bg-purple-500 text-white'
                  }`}>
                    {classItem.completed ? <CheckCircle size={20} /> : <PlayCircle size={20} />}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{classItem.name}</h4>
                    <p className="text-sm text-gray-600 mt-1">{classItem.description}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {classItem.duration} min
                      </span>
                      <span>• {classItem.category}</span>
                      <span>• {classItem.caloriesBurned} cal</span>
                    </div>
                  </div>
                </div>
                {!classItem.completed && (
                  <button className="px-4 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors">
                    Start Class
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
