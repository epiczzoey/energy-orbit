"use client"

import { motion } from 'motion/react'
import type { Point } from '@/lib/types'

interface OrbitPathProps {
  sourcePos: Point
  targetPos: Point
  progress: number
  isActive: boolean
}

export function OrbitPath({ sourcePos, targetPos, progress, isActive }: OrbitPathProps) {
  // 베지어 곡선 계산
  const controlPoint1 = {
    x: sourcePos.x + (targetPos.x - sourcePos.x) * 0.3,
    y: sourcePos.y - 150, // 위쪽으로 곡선
  }

  const controlPoint2 = {
    x: sourcePos.x + (targetPos.x - sourcePos.x) * 0.7,
    y: targetPos.y - 150, // 위쪽으로 곡선
  }

  const pathD = `M ${sourcePos.x} ${sourcePos.y} C ${controlPoint1.x} ${controlPoint1.y}, ${controlPoint2.x} ${controlPoint2.y}, ${targetPos.x} ${targetPos.y}`

  return (
    <svg
      className="absolute inset-0 pointer-events-none"
      style={{ width: '100%', height: '100%' }}
    >
      <defs>
        <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(99, 179, 237, 0.8)" />
          <stop offset="100%" stopColor="rgba(167, 139, 250, 0.8)" />
        </linearGradient>

        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Inactive path (전체 궤도) */}
      <motion.path
        d={pathD}
        fill="none"
        stroke="rgba(148, 163, 184, 0.15)"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Active path (지나간 궤도) */}
      <motion.path
        d={pathD}
        fill="none"
        stroke="url(#pathGradient)"
        strokeWidth="3"
        strokeLinecap="round"
        filter="url(#glow)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: progress / 100 }}
        transition={{ duration: 0.1, ease: 'linear' }}
        style={{
          opacity: isActive ? 1 : 0,
        }}
      />
    </svg>
  )
}
