'use client'

import { motion } from 'framer-motion'
import { Crown, Sparkles, X } from 'lucide-react'
import { useEffect } from 'react'

interface LevelUpModalProps {
  newLevel: number
  onClose: () => void
}

export default function LevelUpModal({ newLevel, onClose }: LevelUpModalProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose()
    }, 5000)

    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0, y: 100 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.5, opacity: 0, y: -100 }}
        transition={{ type: "spring", damping: 15 }}
        className="relative max-w-md w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-monarch-blue via-monarch-purple to-monarch-pink rounded-2xl blur-xl opacity-50 animate-pulse" />

        <div className="relative bg-gradient-to-br from-[#1a1f3a] to-[#0f1220] rounded-2xl border-2 border-monarch-pink p-8 shadow-monarch-lg">
          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </motion.button>

          <div className="text-center">
            <motion.div
              animate={{
                rotate: [0, 360],
                scale: [1, 1.2, 1]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="inline-block mb-6"
            >
              <div className="relative">
                <Crown className="w-24 h-24 text-monarch-pink" />
                <motion.div
                  animate={{
                    opacity: [0.5, 1, 0.5],
                    scale: [1, 1.5, 1]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity
                  }}
                  className="absolute inset-0"
                >
                  <Crown className="w-24 h-24 text-monarch-pink-light blur-lg" />
                </motion.div>
              </div>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl font-bold mb-2 text-glow bg-gradient-to-r from-monarch-pink-light via-white to-monarch-pink bg-clip-text text-transparent"
            >
              LEVEL UP!
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, type: "spring" }}
              className="mb-6"
            >
              <div className="text-7xl font-bold text-glow text-monarch-pink mb-2">
                {newLevel}
              </div>
              <p className="text-gray-300 text-lg">Shadow Monarch Rank Increased</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="space-y-3"
            >
              <div className="flex items-center justify-center space-x-2 text-monarch-pink-light">
                <Sparkles className="w-5 h-5" />
                <span className="text-sm">New achievements unlocked</span>
              </div>

              <p className="text-gray-400 text-sm">
                Your dedication grows stronger. Continue your journey to master all subjects.
              </p>
            </motion.div>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onClose}
              className="mt-6 px-8 py-3 bg-gradient-to-r from-monarch-blue to-monarch-pink rounded-lg font-semibold shadow-monarch hover:shadow-monarch-lg transition-all"
            >
              Continue Learning
            </motion.button>
          </div>

          <div className="absolute inset-0 pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  opacity: 1,
                  x: '50%',
                  y: '50%',
                }}
                animate={{
                  opacity: 0,
                  x: `${50 + (Math.random() - 0.5) * 200}%`,
                  y: `${50 + (Math.random() - 0.5) * 200}%`,
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.1,
                  ease: "easeOut"
                }}
                className="absolute w-2 h-2 bg-monarch-pink rounded-full"
              />
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
