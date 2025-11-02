'use client'

import { motion } from 'framer-motion'
import { Trophy, Target, TrendingUp, BookOpen } from 'lucide-react'

interface StatsPanelProps {
  overallProgress: number
  completedTopics: number
  totalTopics: number
  currentLevel: number
  coursesCount: number
}

export default function StatsPanel({
  overallProgress,
  completedTopics,
  totalTopics,
  currentLevel,
  coursesCount
}: StatsPanelProps) {
  const stats = [
    {
      icon: Trophy,
      label: 'Overall Progress',
      value: `${overallProgress}%`,
      color: 'from-yellow-500 to-orange-500',
      delay: 0.1
    },
    {
      icon: Target,
      label: 'Topics Mastered',
      value: `${completedTopics}/${totalTopics}`,
      color: 'from-monarch-blue to-monarch-blue-light',
      delay: 0.2
    },
    {
      icon: TrendingUp,
      label: 'Current Level',
      value: currentLevel,
      color: 'from-monarch-pink to-monarch-pink-light',
      delay: 0.3
    },
    {
      icon: BookOpen,
      label: 'Active Courses',
      value: coursesCount,
      color: 'from-purple-500 to-pink-500',
      delay: 0.4
    }
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: stat.delay }}
          whileHover={{ scale: 1.05, y: -5 }}
          className="relative overflow-hidden"
        >
          <div className="bg-gradient-to-br from-[#1a1f3a] to-[#0f1220] rounded-xl border border-monarch-pink/20 p-6 shadow-lg hover:shadow-monarch transition-all duration-300">
            <motion.div
              className="absolute inset-0 opacity-0 hover:opacity-10 transition-opacity duration-300"
              style={{
                background: `linear-gradient(135deg, var(--tw-gradient-stops))`,
              }}
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg bg-gradient-to-br ${stat.color}`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: stat.delay + 0.3, type: "spring" }}
                  className="text-3xl font-bold text-glow"
                >
                  {stat.value}
                </motion.div>
              </div>

              <p className="text-sm text-gray-400">{stat.label}</p>

              <motion.div
                className="mt-4 h-1 bg-monarch-dark rounded-full overflow-hidden"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: stat.delay + 0.5, duration: 0.8 }}
              >
                <motion.div
                  className={`h-full bg-gradient-to-r ${stat.color}`}
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ delay: stat.delay + 0.7, duration: 1 }}
                />
              </motion.div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
