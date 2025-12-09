'use client'

import { Home, BarChart3, List, Activity, Settings, Scale, BookOpen, Trophy, Calendar, Apple, Target, Menu, X } from 'lucide-react'
import { useState } from 'react'

interface NavItem {
  icon: React.ReactNode
  label: string
  href: string
  active?: boolean
}

export default function Sidebar() {
  const [activeItem, setActiveItem] = useState('dashboard')
  const [isOpen, setIsOpen] = useState(false)

  const navItems: NavItem[] = [
    { icon: <Home size={20} />, label: 'Dashboard', href: 'dashboard' },
    { icon: <Scale size={20} />, label: 'Weight Tracking', href: 'weight' },
    { icon: <Apple size={20} />, label: 'Nutrition', href: 'nutrition' },
    { icon: <Target size={20} />, label: 'Habits', href: 'habits' },
    { icon: <Activity size={20} />, label: 'Class Pathways', href: 'pathways' },
    { icon: <BookOpen size={20} />, label: 'Journal', href: 'journal' },
    { icon: <Trophy size={20} />, label: 'Achievements', href: 'achievements' },
    { icon: <Calendar size={20} />, label: 'Calendar', href: 'calendar' },
    { icon: <BarChart3 size={20} />, label: 'Analytics', href: 'analytics' },
    { icon: <Settings size={20} />, label: 'Settings', href: 'settings' },
  ]

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-3 bg-white rounded-xl shadow-lg"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
        />
      )}

      {/* Sidebar */}
      <aside className={`w-64 bg-white h-screen fixed left-0 top-0 border-r border-gray-200 flex flex-col z-40 transition-transform lg:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
            <BarChart3 size={18} className="text-white" />
          </div>
          <h1 className="text-xl font-bold text-gray-900">HealthTrack</h1>
        </div>
      </div>

      {/* User Profile */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 mb-3 flex items-center justify-center text-white text-2xl font-semibold">
            SC
          </div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-gray-900">Sarah Connor</h3>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-orange-500"></div>
              <span className="text-xs text-gray-500">28h</span>
            </div>
          </div>
          <p className="text-sm text-gray-500">sarah@example.com</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.href}>
              <button
                onClick={() => setActiveItem(item.href)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeItem === item.href
                    ? 'bg-gray-900 text-white'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
    </>
  )
}
