'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp, CheckCircle2, Circle } from 'lucide-react'

interface Topic {
  id: string
  name: string
  completed: boolean
}

interface Course {
  id: string
  code: string
  name: string
  topics: Topic[]
}

interface CourseCardProps {
  course: Course
  index: number
  onToggleTopic: (courseId: string, topicId: string) => void
}

export default function CourseCard({ course, index, onToggleTopic }: CourseCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const completedCount = course.topics.filter(t => t.completed).length
  const totalCount = course.topics.length
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0

  const circumference = 2 * Math.PI * 40

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="bg-gradient-to-br from-[#1a1f3a] to-[#0f1220] rounded-xl border border-monarch-pink/20 overflow-hidden shadow-lg hover:shadow-monarch transition-all duration-300"
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-bold text-monarch-pink-light mb-1">
              {course.code}
            </h3>
            <p className="text-sm text-gray-400">{course.name}</p>
          </div>

          <div className="relative w-20 h-20">
            <svg className="transform -rotate-90 w-20 h-20">
              <circle
                cx="40"
                cy="40"
                r="36"
                stroke="rgba(30, 58, 138, 0.3)"
                strokeWidth="6"
                fill="none"
              />
              <motion.circle
                cx="40"
                cy="40"
                r="36"
                stroke="url(#gradient)"
                strokeWidth="6"
                fill="none"
                strokeLinecap="round"
                initial={{ strokeDashoffset: circumference }}
                animate={{
                  strokeDashoffset: circumference - (progress / 100) * circumference
                }}
                transition={{ duration: 1, ease: "easeInOut" }}
                style={{
                  strokeDasharray: circumference
                }}
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2563eb" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-bold text-glow">
                {Math.round(progress)}%
              </span>
            </div>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex justify-between text-xs text-gray-400 mb-2">
            <span>Mastery</span>
            <span>{completedCount}/{totalCount} Topics</span>
          </div>
          <div className="h-2 bg-monarch-dark rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-monarch-blue to-monarch-pink"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, ease: "easeInOut" }}
            />
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full py-2 px-4 bg-gradient-to-r from-monarch-blue to-monarch-purple rounded-lg text-sm font-semibold flex items-center justify-center space-x-2 hover:shadow-monarch transition-all"
        >
          <span>{isExpanded ? 'Hide Topics' : 'View Topics'}</span>
          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </motion.button>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-monarch-pink/20 overflow-hidden"
          >
            <div className="p-4 space-y-2 bg-monarch-dark/40">
              {course.topics.map((topic, idx) => (
                <motion.button
                  key={topic.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  whileHover={{ x: 5 }}
                  onClick={() => onToggleTopic(course.id, topic.id)}
                  className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-all ${
                    topic.completed
                      ? 'bg-gradient-to-r from-monarch-blue/30 to-monarch-purple/30 border border-monarch-pink/30'
                      : 'bg-[#1a1f3a]/50 border border-transparent hover:border-monarch-pink/20'
                  }`}
                >
                  {topic.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-monarch-pink flex-shrink-0" />
                  ) : (
                    <Circle className="w-5 h-5 text-gray-500 flex-shrink-0" />
                  )}
                  <span
                    className={`text-sm text-left ${
                      topic.completed ? 'text-white font-medium' : 'text-gray-400'
                    }`}
                  >
                    {topic.name}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
