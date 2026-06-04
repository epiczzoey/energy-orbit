"use client"

import { motion } from 'motion/react'
import type { Point } from '@/lib/types'
import type { EnergyStatus } from '@/lib/types'

interface EnergyParticleProps {
  sourcePos: Point
  targetPos: Point
  progress: number
  status: EnergyStatus
}

export function EnergyParticle({ sourcePos, targetPos, progress, status }: EnergyParticleProps) {
  // 베지어 곡선 상의 위치 계산
  const t = progress / 100

  const controlPoint1 = {
    x: sourcePos.x + (targetPos.x - sourcePos.x) * 0.3,
    y: sourcePos.y - 150,
  }

  const controlPoint2 = {
    x: sourcePos.x + (targetPos.x - sourcePos.x) * 0.7,
    y: targetPos.y - 150,
  }

  // 3차 베지어 곡선 위치 계산
  const x =
    Math.pow(1 - t, 3) * sourcePos.x +
    3 * Math.pow(1 - t, 2) * t * controlPoint1.x +
    3 * (1 - t) * Math.pow(t, 2) * controlPoint2.x +
    Math.pow(t, 3) * targetPos.x

  const y =
    Math.pow(1 - t, 3) * sourcePos.y +
    3 * Math.pow(1 - t, 2) * t * controlPoint1.y +
    3 * (1 - t) * Math.pow(t, 2) * controlPoint2.y +
    Math.pow(t, 3) * targetPos.y

  const isMoving = status === 'running'
  const isPaused = status === 'paused'
  const isCompleted = status === 'completed'

  if (status === 'idle' || isCompleted) {
    return null
  }

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        left: x,
        top: y,
        transform: 'translate(-50%, -50%)',
      }}
    >
      {/* Particle glow */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: '30px',
          height: '30px',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(139, 207, 255, 0.4) 0%, transparent 70%)',
          filter: 'blur(8px)',
        }}
        animate={{
          scale: isPaused ? [1, 1.2, 1] : 1,
          opacity: isPaused ? [0.6, 1, 0.6] : 0.8,
        }}
        transition={{
          duration: 1.5,
          repeat: isPaused ? Infinity : 0,
          ease: 'easeInOut',
        }}
      />

      {/* Core particle */}
      <motion.div
        className="relative rounded-full"
        style={{
          width: '12px',
          height: '12px',
          background: 'radial-gradient(circle, rgba(139, 207, 255, 1) 0%, rgba(99, 179, 237, 0.8) 70%)',
          boxShadow: '0 0 15px rgba(139, 207, 255, 0.8), inset 0 0 5px rgba(255, 255, 255, 0.5)',
        }}
        animate={{
          scale: isPaused ? [1, 0.9, 1] : 1,
        }}
        transition={{
          duration: 0.8,
          repeat: isPaused ? Infinity : 0,
          ease: 'easeInOut',
        }}
      />

      {/* Trailing particles */}
      {isMoving && (
        <>
          <motion.div
            className="absolute rounded-full"
            style={{
              width: '6px',
              height: '6px',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              background: 'rgba(139, 207, 255, 0.6)',
              filter: 'blur(1px)',
            }}
            animate={{
              x: [-10, 0],
              opacity: [0.6, 0],
            }}
            transition={{
              duration: 0.5,
              repeat: Infinity,
              ease: 'easeOut',
            }}
          />
          <motion.div
            className="absolute rounded-full"
            style={{
              width: '4px',
              height: '4px',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              background: 'rgba(139, 207, 255, 0.4)',
              filter: 'blur(2px)',
            }}
            animate={{
              x: [-20, 0],
              opacity: [0.4, 0],
            }}
            transition={{
              duration: 0.7,
              repeat: Infinity,
              ease: 'easeOut',
            }}
          />
        </>
      )}
    </motion.div>
  )
}
