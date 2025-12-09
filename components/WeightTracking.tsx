'use client'

import { Scale, TrendingDown, TrendingUp, Plus } from 'lucide-react'
import { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface WeightEntry {
  date: string
  weight: number
  displayDate: string
}

export default function WeightTracking() {
  const [unit, setUnit] = useState<'kg' | 'lbs'>('lbs')

  const weightData: WeightEntry[] = [
    { date: '2024-10-01', weight: 175, displayDate: 'Oct 1' },
    { date: '2024-10-08', weight: 173, displayDate: 'Oct 8' },
    { date: '2024-10-15', weight: 170, displayDate: 'Oct 15' },
    { date: '2024-10-22', weight: 168, displayDate: 'Oct 22' },
    { date: '2024-10-29', weight: 167, displayDate: 'Oct 29' },
    { date: '2024-11-05', weight: 165, displayDate: 'Nov 5' },
    { date: '2024-11-12', weight: 165, displayDate: 'Nov 12' },
  ]

  const currentWeight = weightData[weightData.length - 1].weight
  const previousWeight = weightData[weightData.length - 2].weight
  const startWeight = weightData[0].weight
  const goalWeight = 160
  const weightLost = startWeight - currentWeight
  const weightChange = currentWeight - previousWeight
  const progressPercentage = ((startWeight - currentWeight) / (startWeight - goalWeight)) * 100

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Weight Tracking</h1>
          <p className="text-gray-500 mt-1">Monitor your weight progress</p>
        </div>
        <button className="px-6 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-colors flex items-center gap-2">
          <Plus size={20} />
          Add Entry
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500 text-sm">Current Weight</span>
            <Scale size={20} className="text-purple-600" />
          </div>
          <div className="text-3xl font-bold text-gray-900">{currentWeight} {unit}</div>
          <div className={`flex items-center gap-1 mt-2 text-sm ${weightChange < 0 ? 'text-green-600' : 'text-red-600'}`}>
            {weightChange < 0 ? <TrendingDown size={16} /> : <TrendingUp size={16} />}
            <span>{Math.abs(weightChange)} {unit} this week</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500 text-sm">Starting Weight</span>
          </div>
          <div className="text-3xl font-bold text-gray-900">{startWeight} {unit}</div>
          <div className="text-sm text-gray-500 mt-2">
            {new Date(weightData[0].date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500 text-sm">Goal Weight</span>
          </div>
          <div className="text-3xl font-bold text-gray-900">{goalWeight} {unit}</div>
          <div className="text-sm text-gray-500 mt-2">
            {currentWeight - goalWeight} {unit} to go
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white/80 text-sm">Total Lost</span>
            <TrendingDown size={20} />
          </div>
          <div className="text-3xl font-bold">{weightLost} {unit}</div>
          <div className="text-sm text-white/80 mt-2">
            {progressPercentage.toFixed(0)}% to goal
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Weight Progress</h2>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setUnit('lbs')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                unit === 'lbs' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600'
              }`}
            >
              lbs
            </button>
            <button
              onClick={() => setUnit('kg')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                unit === 'kg' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600'
              }`}
            >
              kg
            </button>
          </div>
        </div>

        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={weightData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="displayDate" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" domain={[155, 180]} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="weight"
                stroke="#8b5cf6"
                strokeWidth={3}
                dot={{ fill: '#8b5cf6', r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Entries */}
      <div className="bg-white rounded-2xl p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Entries</h2>
        <div className="space-y-3">
          {[...weightData].reverse().slice(0, 5).map((entry, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div>
                <div className="font-semibold text-gray-900">{entry.weight} {unit}</div>
                <div className="text-sm text-gray-500">
                  {new Date(entry.date).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </div>
              </div>
              {index < weightData.length - 1 && (
                <div className={`flex items-center gap-1 ${
                  entry.weight < weightData[weightData.length - index - 2].weight
                    ? 'text-green-600'
                    : 'text-red-600'
                }`}>
                  {entry.weight < weightData[weightData.length - index - 2].weight ? (
                    <TrendingDown size={16} />
                  ) : (
                    <TrendingUp size={16} />
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
