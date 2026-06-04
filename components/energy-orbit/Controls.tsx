"use client"

import { motion } from 'motion/react'
import type { EnergyStatus } from '@/lib/types'

interface ControlsProps {
  status: EnergyStatus
  progress: number
  onStart: () => void
  onPause: () => void
  onResume: () => void
  onReset: () => void
}

export function Controls({ status, progress, onStart, onPause, onResume, onReset }: ControlsProps) {
  return (
    <div className="flex flex-col items-center gap-6">
      {/* Progress indicator */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="text-5xl font-light tracking-tight text-slate-100">
          {Math.round(progress)}%
        </div>
        <div className="mt-2 text-sm font-medium tracking-wider text-slate-500 uppercase">
          {status === 'idle' && 'Ready'}
          {status === 'running' && 'In Transit'}
          {status === 'paused' && 'Paused'}
          {status === 'completed' && 'Completed'}
        </div>
      </motion.div>

      {/* Control buttons */}
      <motion.div
        className="flex gap-3"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        {status === 'idle' && (
          <Button onClick={onStart} variant="primary">
            Start
          </Button>
        )}

        {status === 'running' && (
          <Button onClick={onPause} variant="secondary">
            Pause
          </Button>
        )}

        {status === 'paused' && (
          <>
            <Button onClick={onResume} variant="primary">
              Resume
            </Button>
            <Button onClick={onReset} variant="secondary">
              Reset
            </Button>
          </>
        )}

        {status === 'completed' && (
          <Button onClick={onReset} variant="primary">
            Restart
          </Button>
        )}
      </motion.div>
    </div>
  )
}

interface ButtonProps {
  onClick: () => void
  variant: 'primary' | 'secondary'
  children: React.ReactNode
}

function Button({ onClick, variant, children }: ButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      className="relative px-6 py-2.5 rounded-lg font-medium text-sm tracking-wide transition-all overflow-hidden"
      style={{
        background:
          variant === 'primary'
            ? 'linear-gradient(135deg, rgba(99, 179, 237, 0.15) 0%, rgba(167, 139, 250, 0.15) 100%)'
            : 'rgba(30, 41, 59, 0.5)',
        border:
          variant === 'primary'
            ? '1px solid rgba(99, 179, 237, 0.3)'
            : '1px solid rgba(148, 163, 184, 0.2)',
        color: variant === 'primary' ? 'rgba(139, 207, 255, 1)' : 'rgba(203, 213, 225, 1)',
      }}
      whileHover={{
        scale: 1.02,
        boxShadow:
          variant === 'primary'
            ? '0 0 20px rgba(99, 179, 237, 0.3)'
            : '0 0 10px rgba(148, 163, 184, 0.2)',
      }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Shimmer effect */}
      {variant === 'primary' && (
        <motion.div
          className="absolute inset-0 opacity-0"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent)',
          }}
          whileHover={{ opacity: 1, x: ['0%', '200%'] }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        />
      )}
      <span className="relative z-10">{children}</span>
    </motion.button>
  )
}
