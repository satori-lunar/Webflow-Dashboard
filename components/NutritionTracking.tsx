'use client'

import { Apple, Plus, Coffee, Sun, Moon, Pizza } from 'lucide-react'
import { useState } from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'

interface Meal {
  id: string
  name: string
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack'
  calories: number
  protein: number
  carbs: number
  fats: number
  time: string
}

export default function NutritionTracking() {
  const [selectedDate] = useState(new Date())

  const meals: Meal[] = [
    {
      id: '1',
      name: 'Oatmeal with Berries',
      type: 'breakfast',
      calories: 320,
      protein: 12,
      carbs: 54,
      fats: 8,
      time: '08:00 AM'
    },
    {
      id: '2',
      name: 'Grilled Chicken Salad',
      type: 'lunch',
      calories: 450,
      protein: 38,
      carbs: 32,
      fats: 18,
      time: '12:30 PM'
    },
    {
      id: '3',
      name: 'Greek Yogurt & Almonds',
      type: 'snack',
      calories: 220,
      protein: 15,
      carbs: 18,
      fats: 10,
      time: '03:00 PM'
    },
    {
      id: '4',
      name: 'Salmon with Quinoa',
      type: 'dinner',
      calories: 560,
      protein: 42,
      carbs: 48,
      fats: 22,
      time: '07:00 PM'
    },
  ]

  const dailyGoals = {
    calories: 2000,
    protein: 150,
    carbs: 200,
    fats: 65
  }

  const totals = meals.reduce(
    (acc, meal) => ({
      calories: acc.calories + meal.calories,
      protein: acc.protein + meal.protein,
      carbs: acc.carbs + meal.carbs,
      fats: acc.fats + meal.fats
    }),
    { calories: 0, protein: 0, carbs: 0, fats: 0 }
  )

  const macroData = [
    { name: 'Protein', value: totals.protein, color: '#8b5cf6' },
    { name: 'Carbs', value: totals.carbs, color: '#14b8a6' },
    { name: 'Fats', value: totals.fats, color: '#f97316' },
  ]

  const getMealIcon = (type: string) => {
    switch (type) {
      case 'breakfast':
        return <Coffee className="text-orange-500" size={24} />
      case 'lunch':
        return <Sun className="text-yellow-500" size={24} />
      case 'dinner':
        return <Moon className="text-purple-500" size={24} />
      case 'snack':
        return <Pizza className="text-teal-500" size={24} />
      default:
        return <Apple className="text-gray-500" size={24} />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Nutrition Tracking</h1>
          <p className="text-gray-500 mt-1">Monitor your daily nutrition intake</p>
        </div>
        <button className="px-6 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-colors flex items-center gap-2">
          <Plus size={20} />
          Log Meal
        </button>
      </div>

      {/* Daily Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white">
          <Apple size={32} className="mb-3" />
          <div className="text-3xl font-bold">{totals.calories}</div>
          <div className="text-sm text-white/80 mt-1">of {dailyGoals.calories} cal</div>
          <div className="mt-3 w-full bg-white/20 rounded-full h-2">
            <div
              className="bg-white rounded-full h-2"
              style={{ width: `${(totals.calories / dailyGoals.calories) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6">
          <div className="text-sm text-gray-500 mb-2">Protein</div>
          <div className="text-3xl font-bold text-gray-900">{totals.protein}g</div>
          <div className="text-sm text-gray-500 mt-1">of {dailyGoals.protein}g</div>
          <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-purple-500 rounded-full h-2"
              style={{ width: `${(totals.protein / dailyGoals.protein) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6">
          <div className="text-sm text-gray-500 mb-2">Carbs</div>
          <div className="text-3xl font-bold text-gray-900">{totals.carbs}g</div>
          <div className="text-sm text-gray-500 mt-1">of {dailyGoals.carbs}g</div>
          <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-teal-500 rounded-full h-2"
              style={{ width: `${(totals.carbs / dailyGoals.carbs) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6">
          <div className="text-sm text-gray-500 mb-2">Fats</div>
          <div className="text-3xl font-bold text-gray-900">{totals.fats}g</div>
          <div className="text-sm text-gray-500 mt-1">of {dailyGoals.fats}g</div>
          <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-orange-500 rounded-full h-2"
              style={{ width: `${(totals.fats / dailyGoals.fats) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Macro Distribution */}
      <div className="bg-white rounded-2xl p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Macro Distribution</h2>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={macroData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
              >
                {macroData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Today's Meals */}
      <div className="bg-white rounded-2xl p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Today's Meals</h2>
        <div className="space-y-4">
          {meals.map((meal) => (
            <div key={meal.id} className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  {getMealIcon(meal.type)}
                  <div>
                    <h3 className="font-semibold text-gray-900">{meal.name}</h3>
                    <p className="text-sm text-gray-500 capitalize">{meal.type} • {meal.time}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-gray-900">{meal.calories} cal</div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-2 bg-purple-50 rounded-lg">
                  <div className="text-sm text-gray-500">Protein</div>
                  <div className="font-semibold text-purple-700">{meal.protein}g</div>
                </div>
                <div className="text-center p-2 bg-teal-50 rounded-lg">
                  <div className="text-sm text-gray-500">Carbs</div>
                  <div className="font-semibold text-teal-700">{meal.carbs}g</div>
                </div>
                <div className="text-center p-2 bg-orange-50 rounded-lg">
                  <div className="text-sm text-gray-500">Fats</div>
                  <div className="font-semibold text-orange-700">{meal.fats}g</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
