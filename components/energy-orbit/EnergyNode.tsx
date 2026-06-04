"use client"

import { motion } from 'motion/react'
import type { Point } from '@/lib/types'

interface EnergyNodeProps {
  position: Point
  type: 'source' | 'target'
  isActive: boolean
  isCompleted?: boolean
}

export function EnergyNode({ position, type, isActive, isCompleted }: EnergyNodeProps) {
  return (
    <motion.div
      className="absolute"
      style={{
        left: position.x,
        top: position.y,
        transform: 'translate(-50%, -50%)',
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Outer glow ring */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          width: '80px',
          height: '80px',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          background: type === 'source'
            ? 'radial-gradient(circle, rgba(99, 179, 237, 0.15) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(167, 139, 250, 0.15) 0%, transparent 70%)',
        }}
        animate={{
          scale: isActive ? [1, 1.2, 1] : 1,
          opacity: isActive ? [0.5, 0.8, 0.5] : 0.3,
        }}
        transition={{
          duration: 2,
          repeat: isActive ? Infinity : 0,
          ease: 'easeInOut',
        }}
      />

      {/* Core node */}
      <motion.div
        className="relative rounded-full border"
        style={{
          width: '40px',
          height: '40px',
          borderColor: type === 'source' ? 'rgba(99, 179, 237, 0.5)' : 'rgba(167, 139, 250, 0.5)',
          background: type === 'source'
            ? 'radial-gradient(circle, rgba(99, 179, 237, 0.2) 0%, rgba(30, 41, 59, 0.8) 70%)'
            : 'radial-gradient(circle, rgba(167, 139, 250, 0.2) 0%, rgba(30, 41, 59, 0.8) 70%)',
          boxShadow: isActive
            ? type === 'source'
              ? '0 0 20px rgba(99, 179, 237, 0.4), inset 0 0 10px rgba(99, 179, 237, 0.2)'
              : '0 0 20px rgba(167, 139, 250, 0.4), inset 0 0 10px rgba(167, 139, 250, 0.2)'
            : 'none',
        }}
        animate={{
          scale: isCompleted && type === 'target' ? [1, 1.1, 1] : 1,
        }}
        transition={{ duration: 0.5 }}
      >
        {/* Label */}
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs font-medium tracking-wider text-slate-400">
          {type === 'source' ? 'A' : 'B'}
        </div>
      </motion.div>

      {/* Completion burst */}
      {isCompleted && type === 'target' && (
        <motion.div
          className="absolute inset-0 rounded-full border-2"
          style={{
            width: '40px',
            height: '40px',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            borderColor: 'rgba(167, 139, 250, 0.6)',
          }}
          initial={{ scale: 1, opacity: 1 }}
          animate={{ scale: 3, opacity: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      )}
    </motion.div>
  )
}
