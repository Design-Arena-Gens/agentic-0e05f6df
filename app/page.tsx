'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BookOpen, Trophy, Target, Zap, Crown, TrendingUp } from 'lucide-react'
import CourseCard from './components/CourseCard'
import StatsPanel from './components/StatsPanel'
import LevelUpModal from './components/LevelUpModal'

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

const initialCourses: Course[] = [
  {
    id: '1',
    code: 'MATHS 101',
    name: 'Mathematics',
    topics: [
      { id: 't1', name: 'Algebra Basics', completed: false },
      { id: 't2', name: 'Trigonometry', completed: false },
      { id: 't3', name: 'Calculus Introduction', completed: false },
      { id: 't4', name: 'Linear Equations', completed: false },
      { id: 't5', name: 'Matrices', completed: false },
    ]
  },
  {
    id: '2',
    code: 'PHYSICS 101',
    name: 'Physics Theory',
    topics: [
      { id: 't6', name: 'Mechanics', completed: false },
      { id: 't7', name: 'Thermodynamics', completed: false },
      { id: 't8', name: 'Optics', completed: false },
      { id: 't9', name: 'Electromagnetism', completed: false },
      { id: 't10', name: 'Waves', completed: false },
    ]
  },
  {
    id: '3',
    code: 'PHYSICS 107',
    name: 'Physics Practical',
    topics: [
      { id: 't11', name: 'Lab Safety', completed: false },
      { id: 't12', name: 'Measurement & Error', completed: false },
      { id: 't13', name: 'Motion Experiments', completed: false },
      { id: 't14', name: 'Electricity Practicals', completed: false },
    ]
  },
  {
    id: '4',
    code: 'GST 101',
    name: 'Use of English',
    topics: [
      { id: 't15', name: 'Grammar Essentials', completed: false },
      { id: 't16', name: 'Essay Writing', completed: false },
      { id: 't17', name: 'Comprehension', completed: false },
      { id: 't18', name: 'Phonetics', completed: false },
    ]
  },
  {
    id: '5',
    code: 'GST 111',
    name: 'Use of Library',
    topics: [
      { id: 't19', name: 'Library Organization', completed: false },
      { id: 't20', name: 'Research Methods', completed: false },
      { id: 't21', name: 'Citation Styles', completed: false },
      { id: 't22', name: 'Digital Resources', completed: false },
    ]
  },
  {
    id: '6',
    code: 'COS 103',
    name: 'Computer Hardware',
    topics: [
      { id: 't23', name: 'CPU Architecture', completed: false },
      { id: 't24', name: 'Memory Systems', completed: false },
      { id: 't25', name: 'Storage Devices', completed: false },
      { id: 't26', name: 'Input/Output Devices', completed: false },
      { id: 't27', name: 'Motherboard Components', completed: false },
    ]
  },
  {
    id: '7',
    code: 'COS 101',
    name: 'General Computer',
    topics: [
      { id: 't28', name: 'Computer Fundamentals', completed: false },
      { id: 't29', name: 'Operating Systems', completed: false },
      { id: 't30', name: 'Software Applications', completed: false },
      { id: 't31', name: 'Internet & Networking', completed: false },
    ]
  },
  {
    id: '8',
    code: 'STAT 101',
    name: 'Statistics',
    topics: [
      { id: 't32', name: 'Descriptive Statistics', completed: false },
      { id: 't33', name: 'Probability Theory', completed: false },
      { id: 't34', name: 'Data Visualization', completed: false },
      { id: 't35', name: 'Statistical Inference', completed: false },
      { id: 't36', name: 'Hypothesis Testing', completed: false },
    ]
  },
]

export default function Home() {
  const [courses, setCourses] = useState<Course[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('soloLearningCourses')
      return saved ? JSON.parse(saved) : initialCourses
    }
    return initialCourses
  })

  const [showLevelUp, setShowLevelUp] = useState(false)
  const [previousLevel, setPreviousLevel] = useState(1)

  useEffect(() => {
    localStorage.setItem('soloLearningCourses', JSON.stringify(courses))
  }, [courses])

  const calculateOverallProgress = () => {
    const totalTopics = courses.reduce((acc, course) => acc + course.topics.length, 0)
    const completedTopics = courses.reduce(
      (acc, course) => acc + course.topics.filter(t => t.completed).length,
      0
    )
    return totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0
  }

  const calculateLevel = () => {
    const progress = calculateOverallProgress()
    return Math.floor(progress / 10) + 1
  }

  const toggleTopic = (courseId: string, topicId: string) => {
    const currentLevel = calculateLevel()

    setCourses(prevCourses =>
      prevCourses.map(course =>
        course.id === courseId
          ? {
              ...course,
              topics: course.topics.map(topic =>
                topic.id === topicId
                  ? { ...topic, completed: !topic.completed }
                  : topic
              )
            }
          : course
      )
    )

    setTimeout(() => {
      const newLevel = calculateLevel()
      if (newLevel > currentLevel) {
        setPreviousLevel(currentLevel)
        setShowLevelUp(true)
      }
    }, 100)
  }

  const overallProgress = calculateOverallProgress()
  const currentLevel = calculateLevel()
  const totalTopics = courses.reduce((acc, course) => acc + course.topics.length, 0)
  const completedTopics = courses.reduce(
    (acc, course) => acc + course.topics.filter(t => t.completed).length,
    0
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-monarch-dark via-[#0f1629] to-monarch-dark">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-monarch-blue/20 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10">
        <motion.header
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="border-b border-monarch-pink/20 backdrop-blur-sm bg-monarch-dark/50"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <motion.div
                  animate={{
                    boxShadow: [
                      '0 0 20px rgba(236, 72, 153, 0.3)',
                      '0 0 40px rgba(236, 72, 153, 0.6)',
                      '0 0 20px rgba(236, 72, 153, 0.3)'
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="p-3 bg-gradient-to-br from-monarch-blue to-monarch-purple rounded-xl"
                >
                  <Crown className="w-8 h-8 text-monarch-pink" />
                </motion.div>
                <div>
                  <h1 className="text-3xl font-bold text-glow bg-gradient-to-r from-white via-monarch-pink-light to-monarch-pink bg-clip-text text-transparent">
                    Solo Learning
                  </h1>
                  <p className="text-monarch-pink/70 text-sm">Shadow Monarch Study System</p>
                </div>
              </div>

              <div className="flex items-center space-x-6">
                <div className="text-right">
                  <p className="text-sm text-gray-400">Student</p>
                  <p className="font-semibold text-monarch-pink-light">Cornelius</p>
                </div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-br from-monarch-blue to-monarch-purple p-4 rounded-xl shadow-monarch"
                >
                  <div className="flex items-center space-x-2">
                    <Zap className="w-5 h-5 text-yellow-400" />
                    <div>
                      <p className="text-xs text-gray-300">Level</p>
                      <p className="text-2xl font-bold text-glow">{currentLevel}</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <StatsPanel
            overallProgress={overallProgress}
            completedTopics={completedTopics}
            totalTopics={totalTopics}
            currentLevel={currentLevel}
            coursesCount={courses.length}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <h2 className="text-2xl font-bold mb-2 flex items-center space-x-2">
              <BookOpen className="w-6 h-6 text-monarch-pink" />
              <span className="text-glow">Course Arsenal</span>
            </h2>
            <p className="text-gray-400 text-sm">
              100-Level Cyber Security • {courses.length} Courses Loaded
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {courses.map((course, index) => (
              <CourseCard
                key={course.id}
                course={course}
                index={index}
                onToggleTopic={toggleTopic}
              />
            ))}
          </div>
        </main>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="border-t border-monarch-pink/20 mt-16 backdrop-blur-sm bg-monarch-dark/50"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-gray-500 text-sm">
            <p>Shadow Monarch Study System • Designed for Cornelius</p>
          </div>
        </motion.footer>
      </div>

      <AnimatePresence>
        {showLevelUp && (
          <LevelUpModal
            newLevel={currentLevel}
            onClose={() => setShowLevelUp(false)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
